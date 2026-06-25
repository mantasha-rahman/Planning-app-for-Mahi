const ROADMAP = [
  {
    id: "p1",
    number: 1,
    title: "Foundations",
    weeks: "1–3",
    hours: 75,
    blurb: "Python depth, tooling discipline, and the math you'll actually use.",
    project: "An async CLI tool that calls a public API concurrently, stores results in SQLite, and has a clean Git history on GitHub.",
    topics: [
      { id: "p1-01", label: "Python: decorators, generators, context managers" },
      { id: "p1-02", label: "Async/await and concurrency with asyncio" },
      { id: "p1-03", label: "Git & GitHub workflow: branching, pull requests" },
      { id: "p1-04", label: "Virtual environments & dependency management" },
      { id: "p1-05", label: "Linux CLI & bash scripting basics" },
      { id: "p1-06", label: "SQL: joins, aggregations, window functions" },
      { id: "p1-07", label: "REST APIs & HTTP fundamentals" },
      { id: "p1-08", label: "Linear algebra refresher: vectors, matrices, dot products" },
      { id: "p1-09", label: "Probability & statistics refresher" },
      { id: "p1-10", label: "Calculus refresher: derivatives, gradients, chain rule" }
    ]
  },
  {
    id: "p2",
    number: 2,
    title: "ML & deep learning",
    weeks: "4–7",
    hours: 100,
    blurb: "Classical ML, neural nets, and the transformer architecture underneath everything later.",
    project: "Train and evaluate a classical ML classifier end-to-end, then implement self-attention from scratch in plain PyTorch.",
    topics: [
      { id: "p2-01", label: "Classical ML: regression & classification" },
      { id: "p2-02", label: "Decision trees, random forests, XGBoost" },
      { id: "p2-03", label: "Model evaluation: precision, recall, F1, ROC-AUC" },
      { id: "p2-04", label: "Cross-validation & avoiding overfitting" },
      { id: "p2-05", label: "Feature engineering with pandas & scikit-learn" },
      { id: "p2-06", label: "Neural network fundamentals: forward/backward pass" },
      { id: "p2-07", label: "Activation functions & loss functions" },
      { id: "p2-08", label: "PyTorch: tensors, autograd, nn.Module" },
      { id: "p2-09", label: "CNN basics" },
      { id: "p2-10", label: "RNN/LSTM basics" },
      { id: "p2-11", label: "Transformers: self-attention & multi-head attention" },
      { id: "p2-12", label: "Tokenization & embeddings fundamentals" }
    ]
  },
  {
    id: "p3",
    number: 3,
    title: "LLM engineering core",
    weeks: "8–11",
    hours: 100,
    blurb: "APIs, prompting, and structured output — the 2026 job market's actual core.",
    project: "A multi-provider LLM wrapper with streaming, retry logic, and a live running cost tracker.",
    topics: [
      { id: "p3-01", label: "LLM APIs: OpenAI & Anthropic fundamentals" },
      { id: "p3-02", label: "Open-weight models via Hugging Face & Ollama" },
      { id: "p3-03", label: "Prompt engineering: zero-shot, few-shot, chain-of-thought" },
      { id: "p3-04", label: "System prompts as software contracts" },
      { id: "p3-05", label: "Structured outputs & function/tool calling" },
      { id: "p3-06", label: "Context window management & long-context strategies" },
      { id: "p3-07", label: "Streaming responses" },
      { id: "p3-08", label: "Token counting & cost modeling" },
      { id: "p3-09", label: "Caching strategies for LLM calls" },
      { id: "p3-10", label: "Comparing providers & choosing the right model" }
    ]
  },
  {
    id: "p4",
    number: 4,
    title: "RAG & vector systems",
    weeks: "12–14",
    hours: 75,
    blurb: "Retrieval that survives messy real data, not just clean demos.",
    project: "A production-style RAG pipeline over real, messy documents with an automated retrieval evaluation suite.",
    topics: [
      { id: "p4-01", label: "Embedding models & semantic search" },
      { id: "p4-02", label: "Vector databases: pgvector, Qdrant, Weaviate" },
      { id: "p4-03", label: "Chunking strategies: fixed-size vs semantic boundary" },
      { id: "p4-04", label: "Hybrid search: BM25 + dense vectors" },
      { id: "p4-05", label: "Reranking with cross-encoders" },
      { id: "p4-06", label: "ANN algorithms: HNSW & IVF intuition" },
      { id: "p4-07", label: "Retrieval evaluation: recall@k & NDCG" },
      { id: "p4-08", label: "Agentic RAG patterns: Self-RAG, Graph RAG" },
      { id: "p4-09", label: "Handling corpus drift & re-embedding strategy" }
    ]
  },
  {
    id: "p5",
    number: 5,
    title: "Agents & orchestration",
    weeks: "15–18",
    hours: 100,
    blurb: "Tool use, multi-agent systems, and the most differentiating skill on your resume.",
    project: "A multi-agent system automating a real multi-step task, with at least one external tool call and basic observability.",
    topics: [
      { id: "p5-01", label: "Agent patterns: ReAct, planning, reflection" },
      { id: "p5-02", label: "Tool/function calling design" },
      { id: "p5-03", label: "LangGraph fundamentals" },
      { id: "p5-04", label: "CrewAI & comparing multi-agent frameworks" },
      { id: "p5-05", label: "Model Context Protocol (MCP) basics" },
      { id: "p5-06", label: "Multi-agent communication patterns" },
      { id: "p5-07", label: "Memory strategies: short-term vs long-term" },
      { id: "p5-08", label: "Human-in-the-loop design" },
      { id: "p5-09", label: "Prompt injection defense & guardrails" },
      { id: "p5-10", label: "Agent observability & tracing" }
    ]
  },
  {
    id: "p6",
    number: 6,
    title: "Fine-tuning & customization",
    weeks: "19–20",
    hours: 50,
    blurb: "Know when fine-tuning is the right tool, and be able to do it.",
    project: "Fine-tune a small open-weight model with LoRA and benchmark it head-to-head against the base model.",
    topics: [
      { id: "p6-01", label: "Fine-tune vs RAG vs prompt: decision framework" },
      { id: "p6-02", label: "Parameter-efficient fine-tuning: LoRA & QLoRA" },
      { id: "p6-03", label: "Instruction tuning basics" },
      { id: "p6-04", label: "Preparing a fine-tuning dataset" },
      { id: "p6-05", label: "Evaluating fine-tuned vs base models" },
      { id: "p6-06", label: "Quantization basics: GPTQ, GGUF" }
    ]
  },
  {
    id: "p7",
    number: 7,
    title: "Production, MLOps & safety",
    weeks: "21–23",
    hours: 75,
    blurb: "What separates someone who ships demos from someone who ships systems.",
    project: "Deploy an earlier RAG or agent project to the cloud with monitoring, logging, and an automated eval pipeline.",
    topics: [
      { id: "p7-01", label: "Docker: containerizing an AI service" },
      { id: "p7-02", label: "FastAPI for serving ML/LLM endpoints" },
      { id: "p7-03", label: "Cloud deployment basics (pick one provider)" },
      { id: "p7-04", label: "Model serving with vLLM or TGI" },
      { id: "p7-05", label: "CI/CD fundamentals for ML projects" },
      { id: "p7-06", label: "Experiment tracking: MLflow or Weights & Biases" },
      { id: "p7-07", label: "Logging & tracing with OpenTelemetry" },
      { id: "p7-08", label: "Monitoring drift, latency & cost" },
      { id: "p7-09", label: "Evaluation pipelines & LLM-as-judge" },
      { id: "p7-10", label: "OWASP LLM Top 10 & safety guardrails" },
      { id: "p7-11", label: "Cost optimization & model routing" }
    ]
  },
  {
    id: "p8",
    number: 8,
    title: "Portfolio & job prep",
    weeks: "24–26",
    hours: 75,
    blurb: "Ship the capstone, then go loud about it.",
    project: "Capstone fully deployed with a live demo, plus 1–2 polished earlier projects, and your first wave of applications sent.",
    topics: [
      { id: "p8-01", label: "Capstone: combine RAG + agents + fine-tuning + deployment" },
      { id: "p8-02", label: "Project documentation & READMEs" },
      { id: "p8-03", label: "GitHub profile optimization" },
      { id: "p8-04", label: "Resume tailored for AI/LLM engineer roles" },
      { id: "p8-05", label: "LinkedIn optimization & networking" },
      { id: "p8-06", label: "Mock system design interviews" },
      { id: "p8-07", label: "Coding & ML fundamentals interview prep" },
      { id: "p8-08", label: "Behavioral interview prep" },
      { id: "p8-09", label: "Application tracking & outreach strategy" }
    ]
  }
];
