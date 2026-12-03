# Uzair Khatri

**AI Solutions Architect & Technology Advisor**

Before choosing a model, a cloud service, or an automation tool, I ask: what business problem needs solving, and how will we know the solution works?

I help teams make that decision, design the architecture and turn it into reliable software.

[Business problem library](https://uzairkhatri.com/library/?utm_source=github&utm_medium=profile&utm_campaign=problem_library) · [Architecture services](https://uzairkhatri.com/services/ai-systems/?utm_source=github&utm_medium=profile&utm_campaign=profile_hero) · [Case studies](https://uzairkhatri.com/case-studies/?utm_source=github&utm_medium=profile&utm_campaign=profile_hero) · [CV](https://uzairkhatri.com/Uzair-Iqbal-AI-Architect-CV.pdf) · [Book a call](https://uzairkhatri.com/book?utm_source=github&utm_medium=profile&utm_campaign=profile_hero)

I have spent **14+ years** designing backend platforms, enterprise workflows, distributed services, and production AI systems. My current work sits at the intersection of **RAG quality**, **agent orchestration**, **event-driven architecture**, and **operational reliability**.

- Building production AI architectures with explicit evaluation, security, and observability boundaries
- Designing Python/FastAPI services, event streams, idempotent workers, and reliable data workflows
- Turning system-design decisions into runnable reference implementations, tests, and operational documentation
- Contributing fixes upstream when the problem belongs in the ecosystem rather than a local workaround

## Decisions I help teams make

| Business problem | Architecture question |
| :--- | :--- |
| An AI prototype works in demos but is unreliable in production | [What evidence is needed before release?](https://uzairkhatri.com/library/evaluating-ai-prototype-production-readiness/?utm_source=github&utm_medium=profile&utm_campaign=problem_library) |
| Repetitive operations consume staff time | [Does the workflow need AI or conventional automation?](https://uzairkhatri.com/library/ai-or-conventional-automation/?utm_source=github&utm_medium=profile&utm_campaign=problem_library) |
| Existing software cannot keep up with demand | [Which system constraint should be removed first?](https://uzairkhatri.com/library/growth-outpaces-software/?utm_source=github&utm_medium=profile&utm_campaign=problem_library) |

## Featured Projects

### [Production RAG Reference](https://github.com/uzairkhatri/production-rag-reference)

Runnable FastAPI reference for inspecting retrieval and generation boundaries. The default local generator copies retrieved excerpts; it is not an LLM or a production deployment.

- Two lexical retrieval scoring signals (token overlap and token-frequency cosine similarity) with explicit reranking
- Source citations and limited deterministic value-presence checks
- Reproducible evaluation with Recall@5 and MRR quality gates in CI
- Local adapters for offline development and provider interfaces for production integration

[Repository](https://github.com/uzairkhatri/production-rag-reference) | [Architecture case study](https://uzairkhatri.com/work/production-rag/?utm_source=github&utm_medium=profile&utm_campaign=rag_reference)

---

### [High-Throughput Event Platform](https://github.com/uzairkhatri/high-throughput-event-platform)

Runnable reference architecture for durable API ingestion and event processing.

- Kafka-compatible streaming with documented partition-key strategy
- Idempotent producers and consumers, bounded retries, and dead-letter handling
- PostgreSQL projections, Redis coordination, and OpenTelemetry instrumentation
- Docker Compose, Kubernetes manifests, CI, and a reproducible k6 load-test harness

```text
API clients -> FastAPI ingestion -> Event stream -> Partitioned workers
                    |                                    |
             Redis idempotency               PostgreSQL + DLQ + telemetry
```

[Repository](https://github.com/uzairkhatri/high-throughput-event-platform) | [Architecture decisions](https://github.com/uzairkhatri/high-throughput-event-platform/tree/main/docs/adrs)

---

### [Production AI Readiness](https://github.com/uzairkhatri/production-ai-readiness)

Deterministic CLI for auditing AI and LLM repositories before deployment.

- Checks evaluation, observability, guardrails, security, reliability, RAG quality, and cost controls
- Produces JSON, Markdown, and SARIF output for local use and CI workflows
- Converts production-readiness requirements into reviewable repository evidence

[Repository](https://github.com/uzairkhatri/production-ai-readiness) | [Architecture audit practice](https://uzairkhatri.com/audit/?utm_source=github&utm_medium=profile&utm_campaign=ai_readiness)

---

### [FastAPI AI Engineering Team](https://github.com/uzairkhatri/fastapi-ai-team)

Multi-agent engineering workflow with specialized roles and explicit verification stages.

- Separate planning, backend, database, security, testing, and review responsibilities
- Structured handoffs instead of an unbounded prompt loop
- Reusable FastAPI architecture and delivery skills

[Repository](https://github.com/uzairkhatri/fastapi-ai-team) | [AI systems architecture](https://uzairkhatri.com/services/ai-systems/?utm_source=github&utm_medium=profile&utm_campaign=fastapi_team)

## Open Source

### OpenTelemetry Python Contrib

I submitted [open-telemetry/opentelemetry-python-contrib#5111](https://github.com/open-telemetry/opentelemetry-python-contrib/pull/5111) to ensure Psycopg2 tracing remains active when applications pass a custom `cursor_factory` per cursor.

The contribution includes focused regression coverage, package-level validation, a changelog entry, and Linux Foundation CLA completion. See the linked upstream PR for its current review status.

> I list upstream work by its real status: submitted while under review, merged only after maintainers merge it.

## Production Experience

| Product | System | Engineering focus |
| :--- | :--- | :--- |
| AI search visibility platform | Multi-agent research and retrieval | Citation scoring, orchestration and observability |
| [Savyour](https://uzairkhatri.com/work/savyour/?utm_source=github&utm_medium=profile&utm_campaign=experience_table) | Fintech and merchant platform | Distributed services, ledger workflows, partner APIs, and settlement processing |

Architecture context is available in the [case studies](https://uzairkhatri.com/case-studies/?utm_source=github&utm_medium=profile&utm_campaign=experience_table).

## Engineering Toolkit

| Area | Tools and practices |
| :--- | :--- |
| **AI systems** | LangGraph, LangChain, OpenAI, Anthropic, Gemini, Qdrant, hybrid search, evaluation, guardrails |
| **Backend** | Python, FastAPI, Java, Spring Boot, TypeScript, PostgreSQL, Redis |
| **Distributed systems** | Kafka-compatible streams, SQS, RabbitMQ, idempotency, retries, DLQs, partitioning |
| **Operations** | AWS, Docker, Kubernetes, Terraform, GitHub Actions, OpenTelemetry, CloudWatch |
| **Architecture** | ADRs, API contracts, threat modeling, load testing, SLOs, failure-mode analysis |

## How I Build

1. Make system boundaries and failure modes explicit.
2. Measure retrieval and model behavior instead of relying on demos.
3. Keep nondeterministic AI behind deterministic controls.
4. Design retries, idempotency, and observability before incidents require them.
5. Publish claims only when the repository, test, or case study can support them.

## Now

- Improving the production RAG and event-platform reference architectures
- Contributing a Psycopg2 instrumentation fix to OpenTelemetry Python Contrib
- Researching a second upstream contribution without duplicating active work
- Writing about production AI architecture, evaluation, and reliability

## Connect

I work with teams moving AI prototypes into production and with engineering organizations that need stronger architecture, reliability, or delivery controls.

**Engagements:** AI architecture advisory, production readiness reviews and senior technical leadership.

[Portfolio](https://uzairkhatri.com/?utm_source=github&utm_medium=profile&utm_campaign=profile_connect) | [AI Systems Architecture](https://uzairkhatri.com/services/ai-systems/?utm_source=github&utm_medium=profile&utm_campaign=profile_connect) | [Case Studies](https://uzairkhatri.com/case-studies/?utm_source=github&utm_medium=profile&utm_campaign=profile_connect) | [Architecture Audit](https://uzairkhatri.com/audit/?utm_source=github&utm_medium=profile&utm_campaign=profile_connect) | [Insights](https://uzairkhatri.com/insights/?utm_source=github&utm_medium=profile&utm_campaign=profile_connect) | [LinkedIn](https://www.linkedin.com/in/uzair-khatri/) | [Book a Call](https://uzairkhatri.com/book?utm_source=github&utm_medium=profile&utm_campaign=profile_connect) | [Email](mailto:hello@uzairkhatri.com)

<p align="center">
  <strong>Production AI | Grounded RAG | Distributed Systems | Reliable Delivery</strong>
</p>
