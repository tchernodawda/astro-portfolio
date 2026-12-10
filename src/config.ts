export const siteConfig = {
  name: "Prénom Nom",
  title: "Computer Science Engineer • Data & AI",
  description: "Portfolio of Prénom Nom",
  accentColor: "#1d4ed8",

  social: {
    email: "email@example.com",
    linkedin: "https://linkedin.com/in/username",
    // x: "https://x.com/username",
    github: "https://github.com/username",
  },

  aboutMe: [
  "Computer Science Engineer focused on Artificial Intelligence and Data Engineering, with hands-on experience building scalable systems, modern data platforms, and AI-driven applications.",

  "I enjoy combining theoretical foundations with hands-on experimentation to understand how modern AI systems learn, reason, and process information. I’m particularly interested in challenging technical and research-oriented projects that turn ideas into practical solutions.",
  ],

  skillsIntro: "Here are some of the technologies and tools I've worked with:",

  skills: ["Data Science", "Data Engineering", "Machine Learning", "Artificial Intelligence", "Research",],

  skillCategories: [
    {
      name: "Soft Skills",
      icon: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
      skills: ["Teamwork", "Continuous Learning", "Autonomy", "Problem-solving", "Communication", "Time Management"],
    },
    {
      name: "Artificial Intelligence",
      icon: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 2a2.5 2.5 0 1 1 5 0v.5a.5.5 0 0 0 .5.5h.5a2.5 2.5 0 0 1 0 5h-.5a.5.5 0 0 0-.5.5v5a.5.5 0 0 0 .5.5h.5a2.5 2.5 0 0 1 0 5h-.5a.5.5 0 0 0-.5.5v.5a2.5 2.5 0 0 1-5 0v-.5a.5.5 0 0 0-.5-.5h-.5a2.5 2.5 0 0 1 0-5h.5a.5.5 0 0 0 .5-.5v-5a.5.5 0 0 0-.5-.5h-.5a2.5 2.5 0 0 1 0-5h.5a.5.5 0 0 0 .5-.5z"/></svg>`,
      skills: ["NLP","RAG", "Machine Learning", "LLMs",  "Deep Learning", "Computer Vision", "Multimodal AI"],
    },
    {
      name: "Technologies & Frameworks",
      icon: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/></svg>`,
      skills: ["FastAPI", "Django", "Angular", "Streamlit", "React", "LangChain", "PyTorch", "TensorFlow"],
    },
    {
      name: "Programming Languages",
      icon: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
      skills: ["Python", "Java", "JavaScript", "SQL"],
    },
    {
      name: "Cloud & DevOps",
      icon: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9z"/></svg>`,
      skills: ["AWS", "GCP", "Kubernetes", "CI/CD", "MLOps", "MLflow"],
    },
    {
      name: "Databases",
      icon: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>`,
      skills: ["PostgreSQL", "MongoDB", "Neo4j", "ChromaDB", "OpenSearch","MinIO"],
    },
    {
      name: "Big Data & Analytics",
      icon: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/><line x1="22" y1="10" x2="16" y2="10"/><line x1="22" y1="14" x2="16" y2="14"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="10" y1="6" x2="10.01" y2="6"/><line x1="14" y1="6" x2="14.01" y2="6"/></svg>`,
      skills: ["Apache Spark", "Apache Hadoop", "Nifi", "ClickHouse", "Trino", "dbt", "Airflow", "Flink", "Kafka", "Prometheus", "Grafana"],
    },
  ],
  
  projects: [
    {
      name: "Project One: AI-Augmented Data Lakehouse Platform",
      description:
        "Open source Data Lakehouse platform unifying high-performance storage, real-time stream processing, semantic transformation, and intelligent orchestration through a Medallion architecture, a LangGraph-powered multi-agent layer, and a full-stack observability-driven portal",
      link: "https://github.com/username/project-one.git",
      skills: ["Docker", "Kubernetes", "MinIO", "Trino", "dbt", "Iceberg", "Airflow", "Flink", "Kafka", "Great Expectations", "Prometheus", "Grafana", "LangGraph", "FastAPI", "React"],
    },
   {
      name: "Project Two: Semantic Enterprise Search Engine",
      description:
        "Multimodal RAG system for complex financial report analysis and question answering, combining dense semantic retrieval with vision-language understanding to extract insights from text, tables, and charts embedded in enterprise documents, indexed through ChromaDB and OpenSearch and evaluated with RAGAS",
      link: "https://github.com/username/project-two.git",
      skills: ["Docker", "Python", "LLMs", "ChromaDB", "Claude Vision", "BGE-M3", "OpenSearch", "RAGAS"],
    },
    {
    name: "Project Three: Data Lineage Visualization App",
    description:
      "Django Web application for managing and visualizing data, table metadata and lineage relationships, modeling entities and dependencies as a property graph in Neo4j and traversing them with Cypher queries to surface upstream and downstream impact across complex data pipelines",
    link: "https://github.com/username/project-three.git",
    skills: ["Django", "Neo4j", "Neomodel", "Cypher"],
    },
    {
    name: "Project Four: Voice-Enabled AI Assistant",
    description:
      "A desktop AI assistant that combines voice recognition, Google PaLM-powered conversational AI, and text-to-speech to deliver interactive, voice-enabled conversations with structured Markdown responses",
    link: "https://github.com/username/project-four.git",
    skills: ["Tkinter", "Google PaLM API", "SpeechRecognition", "pyttsx3", "markdown2", "tkhtmlview", "BeautifulSoup4", "Multithreading"],
    },
    {
    name: "Project Five: Neural Style Transfer Implementation",
    description:
      "PyTorch implementation of Neural Style Transfer (Gatys et al. 2016), extracting hierarchical content and style representations from a pretrained VGG19 network, computing style loss via Gram matrices, and iteratively optimizing the generated image with L-BFGS, wrapped in a Streamlit interface for interactive experimentation",
    link: "https://github.com/username/project-five.git",
    skills: ["Docker", "PyTorch", "VGG19", "Gram Matrix", "L-BFGS", "Streamlit"],
    },
    {
    name: "Project Six: Visual Question Answering Platform",
    description:
      "VQA app powered by the Visual-and-Language Transformer (ViLT), jointly encoding image patches and natural language questions through a unified transformer architecture to deliver instant answers grounded in visual content, with no separate object-detection pipeline required",
    link: "https://github.com/username/project-six.git",
    skills: ["Python", "ViLT", "Streamlit", "VQA"],
    },
  ],

  experience: [
    {
    company: "Company Name",
    title: "Junior Data & AI Engineer",
    dateRange: "Month YYYY - Month YYYY",
    bullets: [
      "Designed and implemented an end-to-end Data Lakehouse architecture built on a Medallion pattern, integrating scalable object storage, distributed query engines, streaming ingestion, semantic transformations, and workflow orchestration.",
      "Built an open-source data platform based on MinIO, Trino, Iceberg, dbt, Airflow, Kafka, and Flink, covering ingestion, storage, transformation, and observability layers.",
      "Developed a custom multi-agent orchestration framework, based on a four-agent ReAct paradigm, for pipeline supervision, anomaly detection, and autonomous workflow optimization.",
    ],
    },
    {
      company: "Company Name",
      title: "AI Engineering Intern",
      dateRange: "Month YYYY - Month YYYY",
      bullets: [
        "Designed and deployed a Retrieval-Augmented Generation (RAG) engine for semantic search enabling natural-language querying over enterprise content.",
        "Developed an end-to-end document ingestion and indexing pipeline covering parsing, chunking, embedding, vector storage, retrieval, and automated evaluation.",
        "Improved retrieval performance through optimized chunking strategies, hybrid retrieval techniques, and systematic LLM-based evaluation of answer relevance and faithfulness.",
      ],
    },
    {
      company: "Company Name",
      title: "Software Engineering Intern",
      dateRange: "Month YYYY - Month YYYY",
      bullets: [
        "Designed and developed a data lineage web application for visualizing database dependencies and metadata across enterprise systems.",
        "Modeled enterprise data relationships as a property graph in Neo4j, strengthening data traceability and governance capabilities.",
        "Implemented Django backend services and Cypher graph queries to track data flows and transformations across systems.",
      ],
    },
  ],

 education: [
  {
    school: "University Name",
    degree: "Engineering Degree in Computer Science",
    dateRange: "YYYY - YYYY",
    achievements: [
      "Intensive foundation in mathematics, probability, statistics, and engineering sciences to prepare for the engineering cycle",
      "Completed advanced coursework in computer science and programming, building the groundwork for later specialization in Data & AI",
      "Activities: Activity 1, Activity 2, Activity 3",
    ],
  },

  {
    school: "High School Name",
    degree: "High School Diploma",
    dateRange: "YYYY - YYYY",
    achievements: [
      "Selective national excellence program focused on advanced mathematics and physics for top-performing students",
      "Academic prize or distinction",
      "Activities: Activity 1, Activity 2",
    ],
  },
  ],

  certifications: [
    {
      name: "Certification Name",
      issuer: "Issuer",
      date: "Month YYYY",
      link: "https://example.com/certification-badge",
      skills: ["Skill 1", "Skill 2", "Skill 3", "Skill 4"],
    },
],

  otherThings: {
    intro: "Outside of coding, I enjoy reading, watching films, and learning about history & science. I always enjoy discovering new ideas, exploring different perspectives, and learning things that challenge the way I think.",

    books: [
      {
        title: "Book Title 1",
        author: "Author Name",
        cover: "https://example.com/cover1.jpg",
        note: "Short note about the book.",
      },
      {
        title: "Book Title 2",
        author: "Author Name",
        cover: "https://example.com/cover2.jpg",
        note: "Short note about the book.",
      },
      {
        title: "Book Title 3",
        author: "Author Name",
        cover: "https://example.com/cover3.jpg",
        note: "Short note about the book.",
      },
      {
        title: "Book Title 4",
        author: "Author Name",
        cover: "https://example.com/cover4.jpg",
        note: "Short note about the book.",
      },
    ],

    movies: [
      {
        title: "Movie Title 1",
        director: "Director Name",
        poster: "https://example.com/poster1.jpg",
        note: "Short note about the movie.",
      },
      {
        title: "Movie Title 2",
        director: "Director Name",
        poster: "https://example.com/poster2.jpg",
        note: "Short note about the movie.",
      },
      {
        title: "Movie Title 3",
        director: "Director Name",
        poster: "https://example.com/poster3.jpg",
        note: "Short note about the movie.",
      },
      {
        title: "Movie Title 4",
        director: "Director Name",
        poster: "https://example.com/poster4.jpg",
        note: "Short note about the movie.",
      },
    ],

    youtubeChannels: [
      {
        name: "Channel Name 1",
        logo: "https://example.com/logo1.jpg",
        description: "Short description of the channel.",
        url: "https://www.youtube.com/@channel1",
      },
      {
        name: "Channel Name 2",
        logo: "https://example.com/logo2.jpg",
        description: "Short description of the channel.",
        url: "https://www.youtube.com/@channel2",
      },
      {
        name: "Channel Name 3",
        logo: "https://example.com/logo3.jpg",
        description: "Short description of the channel.",
        url: "https://www.youtube.com/@channel3",
      },
      {
        name: "Channel Name 4",
        logo: "https://example.com/logo4.jpg",
        description: "Short description of the channel.",
        url: "https://www.youtube.com/@channel4",
      },
    ],

    photos: [
      {
        src: "https://example.com/photo1.jpg",
        caption: "Photo caption 1",
      },
      {
        src: "https://example.com/photo2.jpg",
        caption: "Photo caption 2",
      },
      {
        src: "https://example.com/photo3.jpg",
        caption: "Photo caption 3",
      },
      {
        src: "https://example.com/photo4.jpg",
        caption: "Photo caption 4",
      },
    ],
  },
};