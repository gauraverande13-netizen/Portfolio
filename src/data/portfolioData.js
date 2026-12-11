import gauravPortrait from "../assets/gaurav.png";

export const portfolioData = {
  personal: {
    brandLogo: "<Gaurav />",
    name: "Gaurav Erande",
    firstName: "Gaurav",
    greeting: "Hi, I'm",
    roles: [
      "AI Full-Stack Developer",
      "Software Engineer Intern",
      "Generative & Agentic AI Builder",
      "Mobile & Web Application Developer",
    ],
    roleHighlights: [
      "Software Engineer Intern",
      "GenAI & RAG Architect",
      "Mobile & Web Developer",
    ],
    availabilityBadge: "Available for Freelance & Collaborations",
    currentStatus:
      "Second-Year BCA (SYBCA) Student at University of Mysore & AI Full-Stack Developer / Software Engineer Intern at The Baap Company.",
    tagline:
      "Building intelligent full-stack web & mobile applications powered by Generative AI, RAG pipelines, and scalable backends.",
    location: "Maharashtra, India",
    vision:
      "Open to high-impact freelancing, paid tech collaborations, and building scalable AI-driven products.",
    profileImage: gauravPortrait,
    email: "gauraverande33@gmail.com",
    socials: {
      github: "https://github.com/gauraverande13-netizen",
      linkedin: "https://www.linkedin.com/in/gaurav-erande-5a2758378/",
      email: "mailto:gauraverande33@gmail.com",
    },
    hudBadges: {
      topRight: "The Baap Company",
      bottomLeft: "BCA • Univ. of Mysore",
    },
  },

  navLinks: [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "experience", label: "Experience" },
    { id: "contact", label: "Contact" },
  ],

  heroStats: [
    { value: "5+", label: "Full-Stack & AI Projects" },
    { value: "End-to-End", label: "Deployment" },
    { value: "GenAI & RAG", label: "Specialist" },
    { value: "FastAPI", label: "& React / Flutter" },
  ],

  heroTechStrip: [
    "React.js",
    "FastAPI",
    "Python",
    "Flutter",
    "ChromaDB",
    "LangChain",
  ],

  about: {
    heading: "Engineering Intelligent Systems from Vector Store to Pixel",
    paragraphs: [
      "I bridge the gap between production-grade backend AI engineering and crisp, high-converting user interfaces. Currently serving as an AI Full-Stack Developer and Software Engineer Intern at The Baap Company (BAAP Services Pvt. Ltd.) while pursuing my Second-Year BCA at the University of Mysore.",
      "From architecting Retrieval-Augmented Generation (RAG) pipelines with ChromaDB and Sentence Transformers to shipping cross-platform Flutter mobile assistants and responsive React web applications, I focus on end-to-end delivery—clean APIs, reliable relational schemas, and smooth user experiences.",
      "I am actively open to high-impact freelancing, paid tech collaborations, and building scalable AI-driven products.",
    ],
    pillars: [
      {
        title: "Generative & Agentic AI",
        description:
          "Designing semantic retrieval pipelines, multi-module voice intelligence (STT/TTS), and LLM-powered workflows with Gemini, OpenAI, and LangChain.",
        iconName: "BrainCircuit",
      },
      {
        title: "Scalable API Architecture",
        description:
          "Building fast, type-safe RESTful backends with Python, FastAPI, PostgreSQL, and MySQL—deployed reliably on cloud platforms like Render.",
        iconName: "Server",
      },
      {
        title: "Clean Web & Mobile Execution",
        description:
          "Crafting responsive React + Tailwind interfaces and cross-platform Flutter mobile apps that make complex AI capabilities effortless to use.",
        iconName: "Smartphone",
      },
    ],
  },

  skillCategories: [
    {
      id: "ai-genai",
      title: "AI & GenAI",
      subtitle: "LLM Orchestration, Vector Search & Voice Intelligence",
      accent: "cyan",
      iconName: "Sparkles",
      skills: [
        "Generative AI",
        "Agentic AI Architectures",
        "LangChain",
        "RAG (Retrieval-Augmented Generation)",
        "ChromaDB",
        "Sentence Transformers",
        "STT & TTS (Voice Intelligence)",
        "Gemini API",
        "OpenAI API",
      ],
    },
    {
      id: "backend-db",
      title: "Backend & Databases",
      subtitle: "High-Performance APIs, Relational Data & Cloud Hosting",
      accent: "violet",
      iconName: "Database",
      skills: [
        "Python",
        "FastAPI",
        "RESTful APIs",
        "PostgreSQL",
        "MySQL",
        "Render (Deployment)",
        "ngrok",
      ],
    },
    {
      id: "frontend-mobile",
      title: "Frontend & Mobile",
      subtitle: "Modern Web UI & Cross-Platform Mobile Engineering",
      accent: "sky",
      iconName: "LayoutGrid",
      skills: [
        "React.js",
        "JavaScript (ES6+)",
        "HTML5",
        "CSS3",
        "Bootstrap",
        "Tailwind CSS",
        "Flutter",
      ],
    },
    {
      id: "tools-security",
      title: "Tools, DevOps & Security",
      subtitle: "Version Control, Linux Tooling & Application Security",
      accent: "emerald",
      iconName: "ShieldCheck",
      skills: [
        "Git",
        "GitHub",
        "GitLab",
        "DevOps Fundamentals",
        "Linux/Termux",
        "OWASP Basics",
        "Network Reconnaissance (Nmap, Whois)",
      ],
    },
  ],

  projectCategories: ["All", "AI & GenAI", "Full-Stack", "Mobile"],

  projects: [
    {
      id: "meeting-transcript-rag",
      title: "AI Chat & Voice Intelligence",
      subtitle: "Meeting Transcript RAG System",
      description:
        "A multi-module meeting intelligence assistant capable of processing audio/transcripts, performing semantic search, and answering context-aware queries via voice and text.",
      techStack: [
        "Python",
        "FastAPI",
        "ChromaDB",
        "Sentence Transformers",
        "STT/TTS",
        "RAG",
      ],
      categories: ["AI & GenAI"],
      highlights: [
        "End-to-end audio transcription (STT) & spoken response synthesis (TTS)",
        "Chunked meeting transcripts indexed into ChromaDB using Sentence Transformers",
        "Context-aware conversational retrieval via modular FastAPI endpoints",
      ],
      architecture: {
        overview:
          "Ingests raw meeting audio or text transcripts, segments conversations into semantic chunks, generates dense vector embeddings locally, and serves low-latency voice/text Q&A through a FastAPI orchestration layer.",
        pipeline: [
          "Audio / Transcript Input",
          "STT Processing & Chunking",
          "Sentence Transformers Embeddings",
          "ChromaDB Vector Index",
          "RAG Context Prompting",
          "Text & TTS Voice Output",
        ],
        modules: [
          "Ingestion & Transcript Parser",
          "Vector Embedding & Semantic Retriever",
          "Voice Intelligence (STT/TTS) Engine",
          "FastAPI REST Interface",
        ],
      },
      liveDemoUrl: "#architecture",
      githubUrl: "https://github.com/gauraverande13-netizen",
    },
    {
      id: "ai-model-mobile",
      title: "AI_MODEL",
      subtitle: "Voice & Chat AI Assistant Mobile App",
      description:
        "A cross-platform mobile assistant supporting real-time voice and text interactions with dynamic user-provided Gemini and OpenAI API key integration, backed by a cloud-hosted Python server.",
      techStack: [
        "Flutter",
        "Python",
        "FastAPI",
        "Gemini API",
        "OpenAI API",
        "Render",
      ],
      categories: ["Mobile", "AI & GenAI"],
      highlights: [
        "Cross-platform Flutter UI supporting seamless voice & text conversations",
        "Dynamic multi-provider switching with user-supplied Gemini & OpenAI keys",
        "Cloud-hosted Python & FastAPI backend deployed on Render",
      ],
      architecture: {
        overview:
          "Decouples the Flutter mobile client from LLM provider SDKs via a stateless FastAPI gateway hosted on Render, routing real-time voice and chat payloads securely with user-configured API credentials.",
        pipeline: [
          "Flutter Mobile Client (Voice/Text)",
          "HTTPS Request + User Key Header",
          "Render-Hosted FastAPI Gateway",
          "Provider Router (Gemini / OpenAI)",
          "Streamed Response to Mobile UI",
        ],
        modules: [
          "Flutter Voice & Chat UI",
          "Dynamic API Key Configuration Manager",
          "FastAPI Multi-LLM Adapter",
          "Render Cloud Deployment",
        ],
      },
      liveDemoUrl: "#architecture",
      githubUrl: "https://github.com/gauraverande13-netizen/AI_MODEL",
    },
    {
      id: "studymate-ai",
      title: "StudyMate-AI",
      subtitle: "Smart Learning & Flashcard Backend",
      description:
        "An AI-powered study companion backend featuring secure user authentication, automated flashcard generation, and smart revision tracking endpoints.",
      techStack: [
        "Python",
        "FastAPI",
        "PostgreSQL",
        "Authentication",
        "Render",
      ],
      categories: ["Full-Stack", "AI & GenAI"],
      highlights: [
        "Secure user authentication & session management for personalized study decks",
        "Automated AI flashcard generation from study notes and topics",
        "PostgreSQL-backed smart revision tracking & spaced progress endpoints",
      ],
      architecture: {
        overview:
          "A structured FastAPI backend persisted with PostgreSQL that authenticates learners, transforms study material into structured question-answer flashcards, and logs revision mastery metrics.",
        pipeline: [
          "Auth & JWT Verification",
          "Topic / Notes Submission",
          "AI Flashcard Synthesis",
          "PostgreSQL Deck Storage",
          "Revision Tracking Endpoints",
        ],
        modules: [
          "User Auth & Security Layer",
          "Flashcard Generation Service",
          "PostgreSQL Relational Schema",
          "Revision Analytics API",
        ],
      },
      liveDemoUrl: "#architecture",
      githubUrl: "https://github.com/gauraverande13-netizen/StudyMate-AI",
    },
    {
      id: "local-rag-chatbot",
      title: "Local RAG Knowledge Chatbot",
      subtitle: "Privacy-Focused Document Q&A Engine",
      description:
        "A privacy-focused document question-answering engine utilizing local vector embeddings to retrieve accurate answers from custom datasets.",
      techStack: ["Python", "FastAPI", "ChromaDB", "LangChain"],
      categories: ["AI & GenAI"],
      highlights: [
        "100% local vector embedding and ChromaDB persistence for data privacy",
        "LangChain retrieval chains tuned for grounded, hallucination-resistant answers",
        "Clean FastAPI endpoints ready for web or internal tool integration",
      ],
      architecture: {
        overview:
          "Processes custom documents locally through LangChain splitters, stores embeddings inside an on-disk ChromaDB collection, and answers user queries strictly grounded in retrieved source chunks.",
        pipeline: [
          "Custom Document Loader",
          "LangChain Text Splitter",
          "Local Vector Embeddings",
          "ChromaDB Similarity Search",
          "Grounded Q&A Response",
        ],
        modules: [
          "Document Ingestion Pipeline",
          "Local ChromaDB Vector Store",
          "LangChain Retrieval Chain",
          "FastAPI Query Endpoint",
        ],
      },
      liveDemoUrl: "#architecture",
      githubUrl: "https://github.com/gauraverande13-netizen/RAGchatbot",
    },
    {
      id: "fullstack-task-manager",
      title: "Full-Stack Task & Productivity Manager",
      subtitle: "Relational CRUD Web Application",
      description:
        "A responsive CRUD web application with persistent relational database storage, clean state management, and fast API response times.",
      techStack: ["React.js", "FastAPI", "PostgreSQL", "CSS3"],
      categories: ["Full-Stack"],
      highlights: [
        "Responsive React.js interface with predictable, snappy state updates",
        "FastAPI REST endpoints delivering low-latency CRUD operations",
        "Normalized PostgreSQL storage ensuring reliable data persistence",
      ],
      architecture: {
        overview:
          "Classic decoupled client-server web architecture pairing a responsive React.js frontend with a typed FastAPI REST backend and PostgreSQL database.",
        pipeline: [
          "React.js UI & State Layer",
          "RESTful JSON API Calls",
          "FastAPI Validation & Routing",
          "PostgreSQL Persistent Storage",
        ],
        modules: [
          "Responsive React Component Tree",
          "FastAPI CRUD Router",
          "PostgreSQL Schema & Queries",
          "Custom CSS3 Responsive Layout",
        ],
      },
      liveDemoUrl: "#architecture",
      githubUrl: "https://github.com/gauraverande13-netizen",
    },
  ],

  timeline: [
    {
      id: "baap-company",
      type: "Experience",
      role: "Software Engineer Intern / AI Full-Stack Developer",
      organization: "The Baap Company (BAAP Services Pvt. Ltd.)",
      period: "Current",
      location: "Maharashtra, India",
      description:
        "Developing production AI modules, RAG pipelines, and full-stack web/mobile solutions.",
      highlights: [
        "Architecting RAG pipelines with ChromaDB, LangChain, and Sentence Transformers",
        "Building scalable FastAPI microservices, RESTful APIs, and PostgreSQL schemas",
        "Shipping end-to-end React.js web apps and Flutter mobile AI assistants",
      ],
    },
    {
      id: "university-of-mysore",
      type: "Education",
      role: "Bachelor of Computer Applications (BCA - 2nd Year)",
      organization: "University of Mysore",
      period: "SYBCA • Ongoing",
      location: "India",
      description:
        "Focusing on Computer Science fundamentals, Operating Systems, Databases, and Software Engineering.",
      highlights: [
        "Core coursework in Operating Systems, Database Management Systems & Software Engineering",
        "Applying academic CS foundations directly into real-world AI and full-stack products",
      ],
    },
  ],

  contact: {
    heading: "Let's Build Something Intelligent Together",
    subheading:
      "Have a product idea, freelance project, or paid tech collaboration in mind? Send a message or reach out directly.",
    formEndpoint: "https://formsubmit.co/ajax/gauraverande33@gmail.com",
    inquiryTypes: [
      "Freelance AI / Full-Stack Project",
      "Paid Tech Collaboration",
      "Software Engineering / AI Role",
      "RAG & Voice AI Consulting",
      "General Inquiry",
    ],
  },
};
