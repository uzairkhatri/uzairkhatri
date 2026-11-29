# Evidence Inventory & Technical Proof Register

**Document ID**: PB-EVID-01  
**Target Entity**: Uzair Khatri (AI Solutions Architect & Technology Advisor)  
**Verification Date**: 2026-11-29  

---

## 1. Primary Production Architecture Evidence

### Case Study 1: Wellows — Multi-Agent AI Workflow Architecture
- **Route**: `https://uzairkhatri.com/work/wellows/`
- **Domain**: AI Content Intelligence, LLM Brand Visibility & Automated Remediation.
- **Architectural Proof Points**:
  - **Multi-Agent Runtime**: Implemented 3 specialized agents using LangGraph for citation monitoring, technical auditing, and content remediation. Isolated failure modes prevent single-agent crashes from cascading.
  - **Vector Retrieval Spine**: Qdrant vector store with chunked ingestion pipelines; unified corpus used for both audit and remediation.
  - **API Surface**: Typed FastAPI serialization layer isolating internal graph state from external frontend consumers.
  - **Infrastructure**: AWS-native execution using SQS async job queues, ECS containerized agent tasks, and CloudWatch distributed metrics.
- **Permissible Public Claims**: Real-time LLM citation tracking across ChatGPT, Gemini, Perplexity, and Google AI; multi-agent isolation; vector-grounded content drafting.

### Case Study 2: Savyour — High-Throughput Fintech SaaS Ledger
- **Route**: `https://uzairkhatri.com/work/savyour/`
- **Domain**: High-Concurrency Fintech Cash-Back & Affiliate Wallet Platform.
- **Architectural Proof Points**:
  - **Webhook Ingestion Barrier**: HMAC-SHA256 partner signature verification with sliding TTL Redis `SETNX` idempotency keys absorbing erratic merchant retry bursts across 100+ partner networks.
  - **Financial Ledger**: Strict double-entry accounting ledger with immutable credit/debit audit logs, atomic PostgreSQL transactions, and advisory row-level locking preventing race condition balance drift.
  - **Caching Architecture**: Hierarchical Redis caching with namespace-level invalidation and probabilistic early expiration (XFetch) preventing cache stampedes during shopping campaign surges.
  - **Async Payout Outbox**: Transactional outbox pattern using Celery/RabbitMQ with exponential jitter retries and dead-letter queue escalation for 1-Link banking gateway integration.
- **Permissible Public Claims**: Double-entry ledger reconciliation, distributed webhook idempotency, and high-concurrency wallet balance protection.

### Case Study 3: ClassFlow — Live Tutoring Marketplace
- **Route**: `https://uzairkhatri.com/work/classflow/`
- **Domain**: EdTech Workflow & Automated Instructor Dispatch.
- **Architectural Proof Points**:
  - **Concurrency Safety**: Redis Redlock distributed mutex pattern (45-second lease time with atomic checkout release) preventing double-booking during peak enrollment spikes.
  - **Real-Time State Machine**: FastAPI WebSockets with Redis Pub/Sub streaming session lifecycle events (check-in, late grace periods, automated handoffs) with low latency.
  - **Financial Infrastructure**: Stripe Connect Custom automated split payouts with deferred escrow release.

### Case Study 4: EFU Life — Enterprise Document Workflow Architecture
- **Route**: `https://uzairkhatri.com/work/efu-life/`
- **Domain**: Enterprise Life Insurance Workflow & Core Document Modernization.
- **Architectural Proof Points**:
  - **Document Capture & Ingestion**: Automated OCR ingestion with structured metadata indexing.
  - **Case Routing & Multi-Tier Approvals**: Digital workflow queues replacing paper handoffs.
  - **Enterprise Security**: Active Directory / LDAP access integration with document audit trails.
- **Strict Compliance Rule**: Do NOT make exaggerated percentage claims (e.g. "80% reduction"). Frame strictly as automated document capture, multi-tier digital routing, and auditable enterprise compliance.

---

## 2. Open-Source Contributions & Runnable Code Evidence

1. **OpenTelemetry Python Contrib Contribution**:
   - **PR Link**: [open-telemetry/opentelemetry-python-contrib#5111](https://github.com/open-telemetry/opentelemetry-python-contrib/pull/5111)
   - **Scope**: Fixes Psycopg2 database instrumentation to maintain active traces when custom `cursor_factory` instances are passed per cursor. Includes unit tests, CLA signing, and documentation.
   - **Status**: Under maintainer review.

2. **Public GitHub Reference Repositories**:
   - `production-rag-reference`: Provider-independent FastAPI reference architecture for measurable RAG (BM25 + Cohere rerank + eval gates).
   - `high-throughput-event-platform`: Event streaming architecture with Kafka, Redis Redlock, and OpenTelemetry.
   - `production-ai-readiness`: Deterministic CLI auditing AI repositories for evals, cost leaks, and guardrails.
   - `fastapi-ai-team`: Multi-agent engineering team with structured state transitions.

---

## 3. Claims Verification Ledger

| Claim / Headline | Current Status | Verification Source / Action Required |
| :--- | :---: | :--- |
| "Why 80% of AI Demos Never Survive Production" (`/insights/production-ai-architecture/`) | Flagged for attribution | Cite RAND Corporation 2024 ("Why AI Projects Fail") and Gartner ("30% GenAI abandoned after PoC") in the article body to ground the 80% industry benchmark in verified research. |
| "14+ Years Distributed Systems Experience" | Verified | Matches professional timeline across enterprise core banking/insurance, fintech, and AI systems. |
| "Double-Entry Ledger Architecture" | Verified | Savyour implementation code verified with PostgreSQL transaction isolation and Redis locks. |
| "Multi-Agent LangGraph Systems" | Verified | Wellows architecture verified with isolated agent responsibilities and shared Qdrant retrieval. |
