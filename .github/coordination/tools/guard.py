#!/usr/bin/env python3
"""Coordination guard: checks the handoff log on every push to `coordination`.

Read-only. Exits non-zero (failing the check) when a protocol rule is broken.
Usage: guard.py [BASE_SHA HEAD_SHA]
"""
import pathlib
import re
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parents[3]
COORD = ROOT / ".github" / "coordination"
ALLOWED_PREFIXES = (".github/coordination/", ".github/workflows/coordination-guard.yml")
SECRET_PATTERNS = [
    r"sk-ant-[A-Za-z0-9_-]{8,}", r"ghp_[A-Za-z0-9]{20,}", r"github_pat_[A-Za-z0-9_]{20,}",
    r"gho_[A-Za-z0-9]{20,}", r"AKIA[0-9A-Z]{16}", r"-----BEGIN [A-Z ]*PRIVATE KEY-----",
    r"(?i)\b(password|passwd|secret|api[_-]?key|token)\s*[:=]\s*['\"]?[A-Za-z0-9/+_-]{12,}",
]
HEADING = re.compile(r"^#{2,3} (\d{4}-\d{2}-\d{2}[^\n]*?)\s+—\s+(.+?)\s*$")
FIELD = lambda name: re.compile(r"^\**" + name + r":?\**:?\s*(.+)$", re.I)
MAX_CLAUDE_MESSAGES_PER_CYCLE = 3  # initial proposal + 2 substantive revisions

errors = []


def messages(text):
    out, cur = [], None
    for line in text.splitlines():
        m = HEADING.match(line)
        if m:
            cur = {"when": m.group(1), "author": m.group(2), "lines": []}
            out.append(cur)
        elif cur is not None:
            cur["lines"].append(line)
    for msg in out:
        for key in ("Status", "Next"):
            msg[key.lower()] = next(
                (FIELD(key).match(l.strip()).group(1) for l in msg["lines"] if FIELD(key).match(l.strip())), "")
    return out


def who(author):
    a = author.lower()
    return "claude" if "claude" in a else "khatri" if "khatri" in a else "owner" if "uzair" in a else "other"


def check_task(path):
    msgs = messages(path.read_text(encoding="utf-8"))
    if not msgs:
        return
    rel = path.relative_to(ROOT)
    last = msgs[-1]
    if not last["next"]:
        errors.append(f"{rel}: latest message ({last['author']}) has no Next field")
    claude_in_cycle = 0
    prev = None
    for m in msgs:
        role, status = who(m["author"]), m["status"].upper()
        if role == "owner" or any(s in status for s in ("COMPLETE", "AWAITING_OWNER", "PASS")) and role != "claude":
            claude_in_cycle = 0
        if role == "claude":
            claude_in_cycle += 1
            if prev == "claude":
                errors.append(f"{rel}: consecutive Claude messages at {m['when']} (duplicate response)")
            if claude_in_cycle > MAX_CLAUDE_MESSAGES_PER_CYCLE and "AWAITING_OWNER" not in status:
                errors.append(f"{rel}: Claude message {claude_in_cycle} in one cycle at {m['when']} "
                              f"without escalating (AWAITING_OWNER)")
            if "AWAITING_OWNER" in status:
                claude_in_cycle = 0
        prev = role


def check_paths(base, head):
    if not base or set(base) == {"0"}:
        return
    changed = subprocess.run(["git", "diff", "--name-only", base, head], cwd=ROOT,
                             capture_output=True, text=True, check=True).stdout.split()
    for f in changed:
        if not f.startswith(ALLOWED_PREFIXES):
            errors.append(f"non-coordination file changed on coordination branch: {f}")


def check_secrets():
    for f in COORD.rglob("*"):
        if f.is_file() and f.suffix in {".md", ".txt", ".json", ".yml", ".yaml"}:
            text = f.read_text(encoding="utf-8", errors="ignore")
            for pat in SECRET_PATTERNS:
                if re.search(pat, text):
                    errors.append(f"{f.relative_to(ROOT)}: possible credential matching /{pat[:24]}.../")


if __name__ == "__main__":
    if len(sys.argv) == 3:
        check_paths(sys.argv[1], sys.argv[2])
    for task in sorted(COORD.glob("*.md")):
        if task.name.lower() != "readme.md":
            check_task(task)
    check_secrets()
    if errors:
        print("Coordination guard FAILED:")
        print("\n".join(f"- {e}" for e in errors))
        sys.exit(1)
    print("Coordination guard passed.")
