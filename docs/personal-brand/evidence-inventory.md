# Evidence Inventory & Technical Proof Register

**Document ID**: PB-EVID-01 (v2.0 — Post-Audit Correction)  
**Target Entity**: Uzair Khatri (AI Solutions Architect & Technology Advisor)  
**Verification Date**: 2026-11-29  
**Status**: Gate G1 Baseline  

---

## 1. Case Study Deliverables & Verification Status

> [!IMPORTANT]
> **Deliverable Accounting Standard**: Existing technical write-ups in the repository (`/work/wellows/`, `/work/savyour/`, etc.) serve as architectural evidence, but they do **NOT** count as completed deliverables for this 30-day initiative. The approved master plan commits to **two new or substantially improved, business-outcome-focused case studies** (Current Progress: **0 / 2** completed deliverables).

### Technical Case 1: AI Search Visibility Platform (Anonymized) — Multi-Agent AI Workflow Architecture
- **Current Route**: `https://uzairkhatri.com/work/wellows/`
- **Current Status**: Technical architecture documented. **Scheduled for substantial business-outcome improvement in Days 4–7.**
- **Verified Technical Proof**:
  - LangGraph 3-agent orchestration (citation monitoring, technical audit, content remediation).
  - Qdrant vector retrieval spine with chunked ingestion pipelines.
  - Typed FastAPI serialization layer.
  - AWS-native SQS/ECS/CloudWatch infrastructure with Bedrock LLM failover.
- **Required Improvement for Deliverable Acceptance**:
  - Elevate from code-level documentation to a **business problem-and-outcome case study**: What commercial risk did citation blindness pose to brand valuation? How does automated remediation protect customer acquisition costs?

### Technical Case 2: Savyour — High-Throughput Fintech SaaS Ledger
- **Current Route**: `https://uzairkhatri.com/work/savyour/`
- **Current Status**: Technical architecture documented. **Scheduled for substantial business-outcome improvement in Days 11–14.**
- **Verified Technical Proof**:
  - HMAC-SHA256 partner signature verification with sliding TTL Redis `SETNX` idempotency keys across 100+ affiliate networks.
  - Immutable double-entry bookkeeping ledger on PostgreSQL with row-level advisory locks.
  - Two-tier hierarchical Redis caching with probabilistic early expiration (XFetch).
  - Transactional outbox engine with Celery/RabbitMQ for banking gateway dispatch.
- **Required Improvement for Deliverable Acceptance**:
  - Frame the commercial problem: Mitigating reconciliation discrepancies, preventing duplicate cash-back drain during high-velocity shopping festival campaigns, and ensuring financial audit compliance.

### Secondary Reference Case: ClassFlow — Live Tutoring Marketplace
- **Current Route**: `https://uzairkhatri.com/work/classflow/`
- **Verified Technical Proof**: Redis Redlock distributed mutex pattern for booking concurrency safety; FastAPI WebSockets with Redis Pub/Sub; Stripe Connect Custom automated split payouts.

### Secondary Reference Case: Enterprise Insurer — Enterprise Document Modernization
- **Current Route**: `https://uzairkhatri.com/work/efu-life/`
- **Verified Technical Proof**: Automated OCR ingestion, structured content indexing, digital underwriting routing, Active Directory / LDAP governance. Cleaned of unverified percentage claims.

---

## 2. Claims Accuracy & Corrective Actions

| Target URL / Item | Current Claim / Title | Independent Audit Finding | Approved Corrective Action | Target Implementation Phase |
| :--- | :--- | :--- | :--- | :---: |
| `/insights/production-ai-architecture/` | *"Why 80% of AI Demos Never Survive Production"* | **Misleading Attribution**: The 80% failure rate is an informal industry trope. RAND Corporation (2024) examines general AI project failures, and Gartner (July 2024) predicts 30% of GenAI projects will be abandoned post-PoC by end of 2025. Neither supports "80% of demos fail". | **Replace Headline with Approved Title**: *"Why AI Projects Work in Demos but Fail in Production"*. Preserve existing URL to retain search equity. Ground text in accurately cited research. | Days 4–7 (`feat/problem-library-foundation` branch) |
| Problem Library Article #3 | *"Why AI projects work in demos but fail in production"* | **Potential Cannibalization Risk**: Proposed Problem Library title matches existing insights URL theme. | **Intent Separation**: The existing article serves as an engineering diagnostic on runtime failure modes (rate limits, context bloat). The new Problem Library article #3 will serve as an executive decision framework focusing on the business economics of PoCs vs production infrastructure. | Days 4–7 Scaffolding |
| Professional Experience | *"14+ Years Distributed Systems Experience"* | **Verified Fact**: Accurately reflects continuous software architecture, core banking, and fintech engineering roles from 2012 to 2026. | None required; maintain consistent public phrasing across LinkedIn and website. | Ongoing |

---

## 3. Public GitHub Proof Repositories

| Repository | Public Technical Evidence | Alignment with Positioning |
| :--- | :--- | :--- |
| `production-rag-reference` | Local reference: token overlap and token-frequency cosine similarity, lexical reranking, citations and synthetic Recall@5/MRR CI gates; no dense embeddings or hosted deployment. | Runnable demonstration of retrieval evaluation patterns, not customer production evidence. |
| `high-throughput-event-platform` | Kafka streaming, Redis Redlock idempotency, bounded retries, DLQs, PostgreSQL projections, OpenTelemetry tracing. | Concrete proof of high-concurrency SaaS architecture. |
| `production-ai-readiness` | Deterministic CLI auditing AI repositories for evals, cost leaks, and guardrails. | Runnable proof for the Production AI Pre-Mortem Audit ($250 service). |
| `fastapi-ai-team` | Multi-agent engineering team with structured state transitions. | Concrete proof of LangGraph / agentic orchestration capabilities. |
