# AI engineer roadmap — 6-month hard mode

Starting point: CSE graduate with some prior exposure to ML and data science, restarting from fundamentals on purpose. Pace: 5 hours/day, 5 days/week (~25 hrs/week). Total: 26 weeks, ~650 hours, 8 phases.

This file is the source of truth for the curriculum. The website tracker (`data.js`) mirrors it exactly — if you change your plan, edit both, or just edit `data.js` and treat this file as the readable version.

## Overview

| # | Phase | Weeks | Hours | Focus |
|---|-------|-------|-------|-------|
| 1 | Foundations | 1–3 | 75 | Python, tooling, math refresh |
| 2 | ML & deep learning | 4–7 | 100 | Classical ML, neural nets, transformers |
| 3 | LLM engineering core | 8–11 | 100 | APIs, prompting, structured output |
| 4 | RAG & vector systems | 12–14 | 75 | Retrieval, embeddings, evaluation |
| 5 | Agents & orchestration | 15–18 | 100 | Tool use, multi-agent, MCP |
| 6 | Fine-tuning & customization | 19–20 | 50 | LoRA/QLoRA, dataset prep |
| 7 | Production, MLOps & safety | 21–23 | 75 | Deployment, observability, guardrails |
| 8 | Portfolio & job prep | 24–26 | 75 | Capstone, resume, interviews |

Since you already know Python and have ML exposure, the actual time pressure is in phases 3–7 (the genuinely new 2025–2026 stack). Don't let phases 1–2 eat your hour budget out of comfort — move at refresher speed, not first-time-learner speed, and bank the slack for later.

---

## Phase 1 — Foundations (weeks 1–3, 75 hrs)

Even with a CSE background, this phase exists because production AI engineering leans harder on async code, tooling discipline, and applied math intuition than most university courses do.

**Topics**
- Python: decorators, generators, context managers
- Async/await and concurrency with `asyncio` — most LLM workloads are I/O-bound, so this matters more here than in typical backend work
- Git & GitHub workflow: branching, pull requests, resolving conflicts
- Virtual environments & dependency management (`venv`, `poetry`, or `uv`)
- Linux CLI & bash scripting basics
- SQL: joins, aggregations, window functions
- REST APIs & HTTP fundamentals (status codes, headers, auth)
- Linear algebra refresher: vectors, matrices, dot products, eigenvalues
- Probability & statistics refresher: distributions, Bayes' theorem, expectation
- Calculus refresher: derivatives, gradients, the chain rule (this is what backprop actually is)

**Project**: an async CLI tool that calls a public API concurrently, stores results in SQLite, and is properly version-controlled with a clean commit history on GitHub.

**Resources to pull from**: official Python docs (`asyncio`), Git's own documentation, 3Blue1Brown's linear algebra and calculus video series for visual intuition, any standard SQL practice site.

---

## Phase 2 — ML & deep learning (weeks 4–7, 100 hrs)

This is the phase your prior coursework should compress the most. Move quickly through what's review; spend the saved time on the transformer section, since it underlies everything from phase 3 onward.

**Topics**
- Classical ML: linear/logistic regression, classification
- Decision trees, random forests, gradient boosting (XGBoost)
- Model evaluation: precision, recall, F1, ROC-AUC, confusion matrices
- Cross-validation and recognizing overfitting/underfitting
- Feature engineering with pandas and scikit-learn
- Neural network fundamentals: forward pass, backward pass, weight updates
- Activation functions and loss functions
- PyTorch: tensors, autograd, `nn.Module`, writing a training loop
- CNN basics (enough to understand vision-adjacent AI work)
- RNN/LSTM basics (enough to understand why transformers replaced them)
- Transformer architecture: self-attention, multi-head attention, positional encoding, encoder/decoder structure
- Tokenization (BPE/WordPiece) and how embeddings represent meaning

**Project**: train and properly evaluate a classical ML classifier end-to-end, then implement self-attention from scratch in plain PyTorch (no libraries) so the mechanism is never a black box to you.

**Resources to pull from**: Andrej Karpathy's neural networks series for backprop and transformer intuition, the official PyTorch tutorials, the Hugging Face NLP course for tokenization and embeddings.

---

## Phase 3 — LLM engineering core (weeks 8–11, 100 hrs)

This is where the actual 2026 job market lives. Production AI engineering is closer to software engineering with a probabilistic component than it is to ML research — this phase is the pivot point.

**Topics**
- LLM APIs: OpenAI and Anthropic fundamentals — know more than one provider
- Open-weight models via Hugging Face and local serving with Ollama
- Prompt engineering: zero-shot, few-shot, chain-of-thought
- System prompts as software contracts, not casual instructions
- Structured outputs and function/tool calling
- Context window management and long-context strategies
- Streaming responses
- Token counting and cost modeling — estimate cost per conversation, not just per call
- Caching strategies (prompt caching, response caching)
- Comparing providers and choosing the right model for a given task and budget

**Project**: a multi-provider LLM wrapper with streaming, retry/backoff logic, and a live running cost tracker — this becomes infrastructure you reuse in every later phase.

**Resources to pull from**: official Anthropic and OpenAI API documentation (the most reliable source since this space moves fast), Hugging Face's `transformers` and `ollama` docs.

---

## Phase 4 — RAG & vector systems (weeks 12–14, 75 hrs)

Retrieval-augmented generation remains the most-deployed LLM pattern in production. The skill isn't "build a RAG demo" — it's building one that survives messy real-world data.

**Topics**
- Embedding models and semantic search fundamentals
- Vector databases: pgvector, Qdrant, Weaviate — when to use which
- Chunking strategies: fixed-size vs. semantic-boundary chunking
- Hybrid search: combining BM25 with dense vector search
- Reranking with cross-encoders
- Approximate nearest neighbor algorithms: HNSW and IVF, at an intuitive level
- Retrieval evaluation: recall@k, NDCG — evaluate retrieval separately from generation
- Agentic RAG patterns: Self-RAG, Graph RAG, adaptive retrieval
- Handling corpus drift and planning a re-embedding strategy

**Project**: a production-style RAG pipeline over a real, messy document set (not a clean tutorial dataset), with an automated retrieval evaluation suite you can rerun after any change.

**Resources to pull from**: pgvector and Qdrant official docs, any recent RAG architecture writeup from a vector DB vendor (Weaviate, Qdrant, and Pinecone all publish solid technical guides), the original Self-RAG paper if you want primary-source depth.

---

## Phase 5 — Agents & orchestration (weeks 15–18, 100 hrs)

Multi-agent systems are the fastest-growing pattern in 2026 production AI. This phase is dense — it's also the most differentiating skill set on your resume.

**Topics**
- Agent design patterns: ReAct, planning, reflection
- Tool/function calling design — the bridge between an LLM and the real world
- LangGraph fundamentals
- CrewAI and comparing multi-agent frameworks
- Model Context Protocol (MCP) basics
- Multi-agent communication patterns
- Memory strategies: short-term (conversation) vs. long-term (persistent) memory
- Human-in-the-loop design for high-stakes actions
- Prompt injection defense and basic guardrails
- Agent observability and tracing (so you can debug *why* an agent did something)

**Project**: a multi-agent system that automates a real multi-step task end-to-end, using at least one external tool call and basic observability/logging.

**Resources to pull from**: official LangGraph and CrewAI documentation, the Model Context Protocol spec, OWASP's "Top 10 for LLM Applications" for the injection-defense section.

---

## Phase 6 — Fine-tuning & customization (weeks 19–20, 50 hrs)

Shorter phase by design — most entry-level AI engineering work uses RAG and prompting far more often than fine-tuning, but you need to know when fine-tuning is actually the right tool and be able to do it.

**Topics**
- Decision framework: fine-tuning vs. RAG vs. prompt engineering
- Parameter-efficient fine-tuning: LoRA and QLoRA
- Instruction tuning basics
- Preparing and cleaning a fine-tuning dataset
- Evaluating a fine-tuned model against its base model
- Quantization basics (GPTQ, GGUF) for running models cheaply

**Project**: fine-tune a small open-weight model with LoRA on a custom dataset, and benchmark it head-to-head against the base model on the same eval set.

**Resources to pull from**: Hugging Face's PEFT library documentation, the original LoRA and QLoRA papers for the underlying mechanism.

---

## Phase 7 — Production, MLOps & safety (weeks 21–23, 75 hrs)

This phase is what separates someone who ships demos from someone who ships systems that survive real traffic.

**Topics**
- Docker: containerizing an AI service properly
- FastAPI for serving ML/LLM endpoints
- Cloud deployment basics — pick one provider (AWS is the safest default for job postings) and go deep rather than skimming three
- Model serving with vLLM or TGI
- CI/CD fundamentals for ML projects
- Experiment tracking with MLflow or Weights & Biases
- Logging and tracing with OpenTelemetry
- Monitoring for drift, latency, and runaway cost
- Evaluation pipelines and LLM-as-judge patterns
- OWASP LLM Top 10 in full, and practical guardrail implementation
- Cost optimization: model routing (cheap model → expensive model escalation) and prompt caching

**Project**: take your RAG or agent project from an earlier phase and deploy it properly — containerized, monitored, logged, with an automated eval pipeline that runs on every change.

**Resources to pull from**: Docker's official getting-started guide, FastAPI's documentation, your chosen cloud provider's official ML/compute docs, OpenTelemetry's documentation.

---

## Phase 8 — Portfolio, capstone & job prep (weeks 24–26, 75 hrs)

**Topics**
- Capstone project: combine RAG + agents + fine-tuning + deployment into one coherent system
- Writing real project documentation and READMEs (this is itself a hireable skill)
- GitHub profile optimization
- Resume tailored specifically for AI engineer / LLM engineer postings
- LinkedIn optimization and outbound networking
- Mock system-design interviews for AI applications
- Coding and ML-fundamentals interview prep
- Behavioral interview prep
- Application tracking and outreach strategy

**Project**: your capstone, fully deployed with a live demo link, plus 1–2 other polished portfolio pieces from earlier phases cleaned up for public viewing — then your first wave of applications goes out before this phase ends, not after.

---

## How to use this

1. Treat each phase's topic list as a checklist, not a syllabus to read passively — you should be able to point at code you wrote for every item.
2. Build something in every phase. Tutorials don't compress into interview answers; projects do.
3. If a topic is genuinely familiar from your CSE coursework, check it fast and move on — the hour budget is tight on purpose, and the new 2025–2026 material (phases 3–7) is where it needs to go.
4. Track progress in the companion website (`index.html`) — it mirrors this exact structure and saves your progress locally in your browser.
