export const portfolio = {
  owner: "Jaswanth Mithireddy",
  location: "United States",
  headline: "I ship data systems that answer back.",
  // Rendered in the accent colour at the end of the headline.
  headlineAccent: "answer back.",
  heroEyebrow: "Data Scientist · 3+ yrs · Databricks & AWS",
  roles: ["Data Scientist", "Data Engineer", "AI Engineer"],
  // Résumé summary — rendered as the About lead.
  summary:
    "Data Scientist with 3+ years of experience delivering production machine learning, LLM-powered, and agentic AI solutions across Databricks and AWS. I led a Context Engineering initiative that built a cross-functional ontology layer, alongside RAG-based agent systems and executive-facing agents — cutting manual research by 60%, lifting forecast accuracy by 40%, and opening self-service enterprise data access to 500+ users.",
  // Shorter hero-only line specified by the design.
  heroSub:
    "Production LLM agents, RAG retrieval, and Databricks analytics — built so a business question gets a governed, cited answer in under ten seconds.",
  heroHighlights: [
    "Production LLM agents and RAG systems",
    "Databricks Genie Text-to-SQL workflows",
    "AWS, Spark, Python, SQL, and Tableau",
  ],
  // Hero tiles are a tighter, punchier set than the About rail's `metrics`.
  heroMetrics: [
    { value: "8+", label: "Sources unified" },
    { value: "<10s", label: "RAG latency" },
    { value: "60%", label: "Research cut" },
  ],
  metrics: [
    {
      value: "3+",
      label: "Years building data, ML, and LLM solutions",
    },
    {
      value: "8+",
      label: "Data sources unified in a Databricks Customer 360",
    },
    {
      value: "500+",
      label: "Users given governed self-service access to enterprise data",
    },
  ],
  /*
   * Scripted console. Answers are hand-written but every number in them is
   * checked against the data below; `ref` on each citation must match a real
   * project title, employer, or certification name (see assertConsoleCitations
   * in lib/consoleIndex.js, which warns in dev when one stops resolving).
   */
  consoleMeta: {
    title: "genie-supervisor · portfolio.warehouse",
    stages: [
      { label: "plan → route", tone: "moss" },
      { label: "genie.text_to_sql", tone: "moss" },
      { label: "rag.retrieve · k=8", tone: "moss" },
      { label: "rerank", tone: "clay" },
    ],
    suggestionsLabel: "Try one",
  },
  console: [
    {
      q: "which projects cut latency, and by how much?",
      a: "Three, across projects and engagements. The production RAG chatbot went from about 30s to under 10s end-to-end. Retrieval tuning with chunking and re-ranking cut runtime 30% while lifting query and compliance accuracy 45%. Vox Terminal runs fully on-device at about 400ms warm.",
      ms: 412,
      cites: [
        { label: "Production RAG Chatbot", ref: "Production RAG Chatbot", href: "#projects" },
        { label: "Palni Inc · 2025–now", ref: "Palni Inc", href: "#experience" },
        { label: "Vox Terminal", ref: "Vox Terminal", href: "#projects" },
      ],
    },
    {
      q: "show only the agentic / llm work.",
      a: "Four systems: a Databricks Genie multi-agent Text-to-SQL supervisor, a session-aware permit-query agent that cut manual research 60%, a production RAG chatbot with LLM evaluation and observability, and DocRAG — hybrid BGE + BM25 retrieval with reranking and RAGAS.",
      ms: 288,
      cites: [
        {
          label: "Genie multi-agent router",
          ref: "Databricks Genie Multi-Agent Text-to-SQL",
          href: "#projects",
        },
        { label: "DocRAG Platform", ref: "DocRAG Retrieval Platform", href: "#projects" },
        {
          label: "Permit Query Agent",
          ref: "Session-Aware Permit Query Agent",
          href: "#projects",
        },
      ],
    },
    {
      q: "is he certified on databricks? at what level?",
      a: "Yes — four Databricks certifications: Machine Learning Professional and Data Engineer Professional, plus both Associate tiers, all issued Jan 2026 and valid through Jan 2028. Also AWS Certified AI Practitioner.",
      ms: 196,
      cites: [
        {
          label: "DBX ML Professional",
          ref: "Databricks Certified Machine Learning Professional",
          href: "#certifications",
        },
        {
          label: "DBX DE Professional",
          ref: "Databricks Certified Data Engineer Professional",
          href: "#certifications",
        },
        {
          label: "AWS AI Practitioner",
          ref: "AWS Certified AI Practitioner",
          href: "#certifications",
        },
      ],
    },
    {
      q: "what has he built on databricks specifically?",
      a: "Mostly a context ontology layer across supply chain and finance — a timeline, an entity resolver, and MCP tools that opened governed Power BI access to 500+ users. On top of it: a Customer 360 unifying 8+ sources for 7+ stakeholders, and a multi-agent supervisor over Genie Text-to-SQL that cut manual SQL writing 20%. All on the Marvell Technology engagement.",
      ms: 341,
      cites: [
        { label: "Context Ontology Layer", ref: "Context Ontology Layer", href: "#projects" },
        { label: "Databricks Customer 360", ref: "Databricks Customer 360", href: "#projects" },
        {
          label: "Genie Multi-Agent",
          ref: "Databricks Genie Multi-Agent Text-to-SQL",
          href: "#projects",
        },
        { label: "Palni Inc · Santa Clara", ref: "Palni Inc", href: "#experience" },
      ],
    },
  ],
  about: [
    "Most teams have data, dashboards, and models, but still struggle to get fast, reliable answers they can trust. I help turn complex data environments into production ML, RAG, agentic analytics, and BI systems that teams can actually use.",
    "My recent work includes a context ontology layer spanning supply chain and finance — a timeline, an entity resolver, and MCP tools that opened governed data access to 500+ users — plus a Databricks Customer 360 integrating 8+ data sources, multi-agent workflows with Databricks Genie Text-to-SQL, demand forecasting models, RAG retrieval and validation pipelines, AWS Spark ETL processing 3M+ rows, Tableau KPI dashboards, and A/B testing frameworks.",
  ],
  techStack: [
    "Python",
    "SQL",
    "Databricks",
    "AWS",
    "Spark",
    "LangChain",
    "MCP",
    "PyTorch",
    "TensorFlow",
    "scikit-learn",
    "XGBoost",
    "Tableau",
    "Power BI",
    "Redshift",
  ],
  skills: [
    {
      title: "Machine Learning and AI",
      items: [
        "Regression",
        "Clustering",
        "Time series forecasting",
        "Predictive modeling",
        "A/B testing",
        "Deep learning",
        "Fine-tuning",
        "MLOps",
        "scikit-learn",
        "XGBoost",
        "TensorFlow",
        "PyTorch",
      ],
    },
    {
      title: "LLM, RAG, and Agents",
      items: [
        "Transformer models",
        "LangChain",
        "NLP and chatbot development",
        "Embeddings",
        "Vector search",
        "Chunking",
        "Re-ranking",
        "LLM evaluation",
        "AI agents",
        "Context engineering",
        "MCP tools",
        "Entity resolution",
      ],
    },
    {
      title: "Data Engineering",
      items: [
        "Python",
        "SQL",
        "R",
        "Java",
        "Spark ETL",
        "Hadoop",
        "Databricks",
        "AWS",
        "Redshift",
        "Indexing",
        "Caching",
        "Pipeline optimization",
        "Git",
      ],
    },
    {
      title: "Analytics and BI",
      items: [
        "Tableau dashboards",
        "Power BI",
        "KPI design",
        "SQL optimization",
        "Experiment analysis",
        "Statistical analysis",
        "Compliance reporting",
        "Excel",
      ],
    },
  ],
  certifications: [
    {
      name: "Databricks Certified Machine Learning Professional",
      tier: "Professional",
      issuer: "Databricks",
      issued: "Jan 2026",
      expires: "Jan 2028",
      credentialId: "172457788",
      credentialUrl:
        "https://credentials.databricks.com/bc104038-72dd-44d4-b1f2-2249bd68faff#acc.4l6hpxSt",
      skills: ["Machine Learning"],
      focus: "Production machine learning workflows on the Databricks Lakehouse.",
    },
    {
      name: "Databricks Certified Data Engineer Professional",
      tier: "Professional",
      issuer: "Databricks",
      issued: "Jan 2026",
      expires: "Jan 2028",
      credentialId: "172457799",
      credentialUrl:
        "https://credentials.databricks.com/53529f61-4c38-462c-831e-eacf657353b9#acc.HB70pUIe",
      skills: ["Data Pipelines", "Extract, Transform, Load (ETL)"],
      focus: "Professional-level data engineering, ETL, and production pipeline work on Databricks.",
    },
    {
      name: "Databricks Certified Machine Learning Associate",
      tier: "Associate",
      issuer: "Databricks",
      issued: "Jan 2026",
      expires: "Jan 2028",
      credentialId: "172249728",
      credentialUrl:
        "https://credentials.databricks.com/696b7951-cb07-4900-96fb-944fc5779a9a#acc.okbqitOK",
      skills: ["Machine Learning"],
      focus: "Core machine learning development, experimentation, and model workflows.",
    },
    {
      name: "Databricks Certified Data Engineer Associate",
      tier: "Associate",
      issuer: "Databricks",
      issued: "Jan 2026",
      expires: "Jan 2028",
      credentialId: "172249706",
      credentialUrl:
        "https://credentials.databricks.com/40af7843-1af0-41f0-bccf-89cd5453c183#acc.6uOsrpd2",
      skills: ["Data Pipelines", "Extract, Transform, Load (ETL)"],
      focus: "Spark, Lakehouse data engineering, and production data pipelines.",
    },
    {
      name: "AWS Certified AI Practitioner",
      tier: "Foundational",
      issuer: "Amazon Web Services (AWS)",
      issued: "Aug 2025",
      expires: "Aug 2028",
      credentialUrl:
        "https://www.credly.com/badges/8ab1e91b-8afe-4f45-a3a1-90af0fbc0217/linked_in_profile",
      skills: ["Artificial Intelligence (AI)", "Generative AI"],
      focus: "AI, ML, generative AI fundamentals, and AWS AI services.",
    },
    {
      name: "Machine Learning Specialization",
      tier: "Specialization",
      issuer: "Coursera",
      issued: "Jun 2018",
      credentialUrl:
        "https://www.coursera.org/account/accomplishments/specialization/M5ZNV6WBBP39",
      skills: ["Information Retrieval", "Statistical Data Analysis"],
      focus: "Machine learning foundations, applied modeling, and statistical data analysis.",
    },
    {
      name: "Google Data Analytics",
      tier: "Professional Cert",
      issuer: "Coursera",
      issued: "May 2023",
      credentialUrl:
        "https://www.coursera.org/account/accomplishments/professional-cert/3398PXWPBYBM",
      skills: ["Google Sheets", "Tableau Online"],
      focus: "Analytics foundations, data preparation, analysis, and communication.",
    },
  ],
  experience: [
    {
      company: "Palni Inc",
      role: "Associate Data Scientist",
      period: "October 2025 - Present",
      location: "Santa Clara, California, United States",
      description:
        "Leading a Context Engineering initiative for the Marvell Technology engagement, turning multi-source semiconductor business data into a governed context ontology that ML models, AI agents, and executive reporting all read from.",
      bullets: [
        "Spearheaded a Context Engineering initiative, architecting a context ontology layer across supply chain, finance, and other business units that powers a timeline, an entity resolver, and MCP tools giving 500+ users access to Power BI dashboards.",
        "Built a demand forecasting model on compute resource allocation data, improving forecast accuracy by 40% and enabling capacity and inventory planning ahead of demand shifts.",
        "Designed executive-facing agentic AI agents on Databricks Metric Views with supply chain and finance partners, streamlining reporting around agreed key performance metrics.",
        "Delivered a Databricks Customer 360 on that ontology layer, unifying 8+ data sources into secure self-service insights for 7+ stakeholders org-wide.",
        "Shipped a multi-agent supervisor orchestrating Databricks Genie Text-to-SQL and domain tools, routing queries to the right data source and reducing manual SQL writing by 20%.",
        "Tuned end-to-end RAG retrieval and validation with chunking and re-ranking, boosting query and compliance accuracy by 45% while cutting runtime by 30%.",
      ],
    },
    {
      company: "Palni Inc",
      role: "Associate Data Scientist",
      period: "June 2025 - September 2025",
      location: "McKinney, Texas, United States",
      description:
        "Built production LLM/RAG agents and platform integrations for support and customer workflows.",
      bullets: [
        "Delivered an embeddings and vector-search RAG chatbot with tool use, LLM evaluation, and observability, reducing response time from about 30 seconds to under 10 seconds.",
        "Built a session-aware permit-query agent with memory and retrieval that cut manual research by 60% and improved resolution speed.",
        "Launched a ServiceNow Spokes integration and an ML agent for ICP identification, improving support efficiency by 25% and increasing lead conversion by 20%.",
      ],
    },
    {
      company: "SmartBots AI",
      role: "Data Analyst",
      period: "April 2023 - June 2025",
      location: "United States",
      description:
        "Owned AWS-based data pipelines, experimentation, and executive dashboards for marketing performance.",
      bullets: [
        "Built AWS Spark ETL processing 3M+ rows and improved access through SQL tuning and query optimization.",
        "Implemented an A/B testing framework with rigorous experiment design, improving marketing campaign ROI by 15%.",
        "Modeled 100k+ transactions with regression and time series methods, then shipped Tableau KPIs on Redshift showing premium users buy 1.75x more often.",
      ],
    },
    {
      company: "Deloitte",
      role: "DAS Analyst",
      period: "January 2023 - March 2023",
      location: "Hyderabad, Telangana, India",
      description:
        "Delivered tax and finance analytics products and automation to improve speed, accuracy, and reporting quality.",
      bullets: [
        "Partnered with PMs, analysts, and 5+ engineers to improve pipelines and architecture, reducing app page load time by 2.5 seconds while maintaining data quality.",
        "Built interactive tax dashboards using statistical analysis under SDLC practices, improving budgeting accuracy by 30%.",
        "Won a SPOT Award, ranking 1st among 150+ participants, for a predictive pricing model that improved accuracy by 20% and cut manual verification by 40%.",
      ],
    },
    {
      company: "ADEPT CHIP SERVICES PRIVATE LIMITED",
      role: "NLP Intern",
      period: "May 2022 - June 2022",
      location: "India",
      description:
        "Worked on LLM-powered chatbot development, Python optimization, and statistical methods for NLP systems.",
      bullets: [
        "Deployed an LLM-powered chatbot using BERT, GPT, and LangChain, reducing response time from 30 seconds to under 10 seconds in production.",
        "Optimized 15+ Python UDFs, reducing processing latency by 30% and improving real-time model throughput.",
        "Applied ANOVA, clustering, and regression methods to improve chatbot accuracy and reduce error rates below 5%.",
      ],
    },
    {
      company: "Coding Ninjas",
      role: "Ninja Entrepreneur",
      period: "November 2021 - September 2022",
      location: "India",
      description:
        "Led coding education initiatives and curriculum development to grow enrollment and student engagement.",
      bullets: [
        "Attracted 500+ students within the first six months through coding education initiatives.",
        "Designed curriculum materials that increased student engagement by 40% and improved learning outcomes.",
      ],
    },
  ],
  projects: [
    {
      title: "Vox Terminal",
      category: "On-Device AI",
      description:
        "Local, offline speech-to-text dictation as a macOS menu-bar app for Apple Silicon — hold a hotkey, speak, and release to paste the transcript into any field, with no cloud transcription API.",
      outcomes: [
        "Runs fully on-device with MLX inference at ~400ms warm latency (500ms p50 target).",
        "Dual engines: fast English-first Parakeet or multilingual Whisper, with zero telemetry.",
      ],
      stack: ["Python", "MLX", "Whisper", "Speech-to-Text", "macOS"],
      links: { repo: "https://github.com/jaswanth1524/vox-terminal" },
    },
    {
      title: "DocRAG Retrieval Platform",
      category: "LLM Engineering",
      description:
        "Self-hostable document Q&A system: upload documents in the browser and get answers grounded strictly in that content with source citations, built on a hybrid dense/sparse retrieval pipeline.",
      outcomes: [
        "Hybrid retrieval (BGE embeddings + BM25 via Reciprocal Rank Fusion) with Jina reranking and RAGAS evaluation.",
        "Citation metadata preserved to filename, page, and chunk; single-command Docker Compose deploy.",
      ],
      stack: ["RAG", "FastAPI", "React", "Qdrant", "Vector search", "Reranking"],
      links: { repo: "https://github.com/jaswanth1524/retrieval-ai-platform" },
    },
    {
      title: "Context Ontology Layer",
      category: "Data and AI Platform",
      description:
        "Cross-functional context layer that gives models, agents, and dashboards one shared definition of the business — entities, relationships, and history resolved across supply chain, finance, and other units.",
      outcomes: [
        "Opened governed Power BI dashboard access to 500+ users through MCP tools.",
        "Powers a timeline and an entity resolver that downstream agents and executive reporting both read from.",
      ],
      stack: ["Databricks", "MCP", "Power BI", "Governance", "SQL"],
    },
    {
      title: "Demand Forecasting Model",
      category: "Data Science",
      description:
        "Machine learning forecast over compute resource allocation data, built so capacity and inventory planning can move ahead of demand shifts instead of reacting to them.",
      outcomes: [
        "Improved forecast accuracy by 40%.",
        "Fed capacity and inventory planning decisions directly.",
      ],
      stack: ["Python", "Forecasting", "Predictive modeling", "Statistical analysis", "Databricks"],
    },
    {
      title: "Databricks Customer 360",
      category: "Data and AI Platform",
      description:
        "Customer 360 solution integrating 8+ sources into governed self-service insights for finance, sales, and product stakeholders.",
      outcomes: [
        "Enabled secure self-service access for 7+ business stakeholders.",
        "Unified semiconductor business data for analytics and AI-agent workflows.",
      ],
      stack: ["Databricks", "Spark", "SQL", "Customer 360", "Governance"],
    },
    {
      title: "Databricks Genie Multi-Agent Text-to-SQL",
      category: "Agentic Analytics",
      description:
        "Multi-agent supervisor that routes natural-language analytics questions across Databricks Genie Text-to-SQL and domain tools.",
      outcomes: [
        "Reduced manual SQL writing by 20%.",
        "Improved query routing for governed analytics workflows.",
      ],
      stack: ["Databricks Genie", "Text-to-SQL", "AI agents", "SQL"],
    },
    {
      title: "Production RAG Chatbot",
      category: "LLM Engineering",
      description:
        "Embeddings and vector-search RAG chatbot with tool use, LLM evaluation, and observability for faster support workflows.",
      outcomes: [
        "Reduced response time from about 30 seconds to under 10 seconds.",
        "Improved retrieval quality through chunking, re-ranking, validation, and monitoring.",
      ],
      stack: ["RAG", "Vector search", "LangChain", "LLM evaluation", "Python"],
    },
    {
      title: "Session-Aware Permit Query Agent",
      category: "AI Agent",
      description:
        "Memory and retrieval-based permit-query agent built to accelerate research and resolution workflows.",
      outcomes: [
        "Cut manual research by 60%.",
        "Improved resolution speed through session-aware retrieval.",
      ],
      stack: ["AI agents", "Memory", "Retrieval", "LLMs"],
    },
    {
      title: "AWS Spark Marketing Analytics Pipeline",
      category: "Data Engineering",
      description:
        "AWS Spark ETL and analytics workflow for marketing performance, transaction modeling, and executive Tableau reporting.",
      outcomes: [
        "Processed 3M+ rows and modeled 100k+ transactions.",
        "Improved campaign ROI by 15% through A/B testing and KPI design.",
      ],
      stack: ["AWS", "Spark", "Redshift", "Tableau", "A/B testing"],
    },
    {
      title: "Predictive Pricing Model",
      category: "Data Science",
      description:
        "Award-winning predictive pricing model for tax slab assignment and finance workflow automation.",
      outcomes: [
        "Won Deloitte SPOT Award, ranking 1st among 150+ participants.",
        "Improved pricing accuracy by 20% and cut manual verification by 40%.",
      ],
      stack: ["Predictive modeling", "Python", "Statistical analysis", "Automation"],
    },
  ],
  education: [
    {
      title: "Master of Science, Data Science",
      institution: "University at Albany, SUNY",
      details: [
        "Graduate study in data science, machine learning, analytics, and applied data systems.",
        "Foundation for production ML, LLM/RAG systems, cloud analytics, and data engineering work.",
      ],
    },
  ],
  honors: [
    {
      title: "SPOT Award",
      issuer: "Deloitte",
      detail:
        "Won for a predictive pricing model that automated tax slab assignment and improved accuracy by 20%.",
    },
  ],
  resume: {
    fileName: "Jaswanth_Mithireddy.pdf",
    label: "Download Resume",
    description:
      "Download the current resume PDF with experience, skills, certifications, education, and selected quantified project outcomes.",
  },
  contact: {
    heading: "Build useful data and AI systems together.",
    body:
      "Open to Data Scientist, Data Engineer, and AI Engineer opportunities focused on production ML, Databricks/AWS delivery, RAG systems, and LLM-powered applications.",
    availability: {
      status: "Open to opportunities",
      available: true,
    },
    links: [
      {
        label: "Email",
        value: "mjaswanth2002@gmail.com",
        href: "mailto:mjaswanth2002@gmail.com",
        type: "mail",
      },
      {
        label: "LinkedIn",
        value: "linkedin.com/in/jaswanth15",
        href: "https://www.linkedin.com/in/jaswanth15/",
        type: "linkedin",
      },
      {
        label: "GitHub",
        value: "github.com/jaswanth1524",
        href: "https://github.com/jaswanth1524",
        type: "github",
      },
    ],
  },
};
