export const siteConfig = {
  name: "Tcherno",
  title: "Junior Data & AI Engineer",
  description: "Portfolio of Thierno Daouda LY",
  accentColor: "#1d4ed8",

  social: {
    email: "tchernodawda@gmail.com",
    linkedin: "https://linkedin.com/in/tchernodawda",
    github: "https://github.com/tchernodawda",
  },

  aboutMe: [
    "Always curious and eager to learn, i'm a final-year Computer Science Engineering student with a strong interest in Artificial Intelligence, Data Science, Mathematics, and Innovation. I constantly seek to challenge myself through complex technical projects and research-oriented work.",
  ],

  skills: ["Programming", "Machine Learning", "Deep Learning", "Data Engineering", "Cloud Computing", "Mathematics"],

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
      skills: ["FastAPI", "Django", "Angular", "Streamlit", "Spark", "LangChain", "PyTorch", "TensorFlow"],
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
      skills: ["PostgreSQL", "MongoDB", "Neo4j", "ChromaDB", "Trino"],
    },
  ],
  
  projects: [
     {
      name: "Ilam: End-to-end Data Lakehouse platform with agentic intelligence",
      description:
        "Fully open-source, end-to-end Data Lakehouse platform designed to unify high-performance storage, real-time stream processing, semantic transformation, and intelligent orchestration",
      link: "https://github.com/tchernodawda/ilam.git",
      skills: ["MinIO", "Trino", "dbt", "Iceberg", "Airflow", "Flink", "Kafka", "Ranger", "Keycloak", "Prometheus", "Grafana", "LangGraph"],
    },
    {
      name: "Seet: Multimodal Financial Document Intelligence System",
      description:
        "Multimodal Retrieval-Augmented Generation (RAG) system for complex financial report analysis",
      link: "https://github.com/tchernodawda/seet.git",
      skills: ["Python", "LLMs", "ChromaDB", "Claude Vision", "BGE-M3", "OpenSearch", "RAGAS"],
    },
    {
      name: "Graphlens: Data Lineage & Metadata Management Web Application",
      description:
        "Web application for managing and visualizing data table metadata and lineage relationships, backed by a Neo4j graph database",
      link: "https://github.com/tchernodawda/graphlens.git",
      skills: ["Django", "Neo4j", "Neomodel","Cypher"],
    },
    {
      name: "Segmentation of the customers of an e-commerce platform",
      description:
        "Complete machine learning pipeline for customer segmentation using enriched RFM features and KMeans clustering on 93K clients, with MLflow tracking and FastAPI deployment",
      link: "https://github.com/tchernodawda/olist-customer-segmentation.git",
      skills: ["Python", "KMeans", "RFM features","MLflow", "fastAPI"],
    },
  ],

   experience: [
    {
      company: "Orange Senegal",
      title: "Data & AI Engineering Intern",
      dateRange: "01/2026 - Present",
      bullets: [
      "Designed and implemented a modern end-to-end Data Lakehouse architecture integrating storage, distributed querying, semantic transformation, and orchestration layers.",
      "Built an open-source stack combining MinIO (immutable object storage), Trino (distributed query engine), dbt (semantic transformation), and Apache Airflow (workflow orchestration).",
      "Introduced an agentic intelligence layer to move beyond static orchestration, enabling dynamic, adaptive, and resilient data pipeline management.",
      "Led the development of a custom agentic orchestration framework that monitors pipeline health, detects anomalies, and autonomously adapts execution strategies to ensure reliability and performance.",
      ],
    },
    {
      company: "Orange Senegal",
      title: "AI Engineering Intern",
      dateRange: "07/2025 - 12/2025",
      bullets: [
        "Designed and implemented a RAG engine to enable augmented semantic search within the MAXIN mobile application.",
        "Developed a document ingestion and indexing pipeline integrating storage, parsing, embedding, retrieval, and evaluation components.",
        "Worked on optimizing retrieval accuracy, document chunking strategies, and evaluation metrics to improve answer relevance and reliability.",
      ],
    },
    {
      company: "Orange Senegal",
      title: "Data Engineering Intern",
      dateRange: "07/2024 - 11/2024",
      bullets: [
        "Designed and implemented a data lineage web application to manage and visualize database dependencies and metadata across the organization.",
        "Modeled complex data relationships using a graph database architecture (Neo4j) to ensure data traceability and governance.",
        "Developed backend logic and graph queries to track data flows, transformations, and interdependencies across systems.",
        "Built an interactive web interface to enable visualization and exploration of data lineage paths.",
      ],
    },
  ],

  education: [
    {
      school: "Ecole Polytechnique de Thiès (EPT)",
      degree: "Engineering Degree in Computer Science",
      dateRange: "Jan 2022 - Jul 2026",
      achievements: [
        "Strong emphasis on practical projects and internships",
        "High-level coursework in algorithms, data science, machine learning, and distributed systems",
        "Activities: academic quiz competitions, fablab manager, student journalism",
      ],
    },
    {
      school: "Lycée Scientifique d’Excellence (LSED)",
      degree: "Scientific Baccalaureate",
      dateRange: "Jan 2019 - Jul 2021",
      achievements: [
        "Strong foundation in mathematics and physics",
        "Selective excellence program",
        "Activities: academic quiz competitions, athletics",
      ],
    },
  ],

  otherThings: {
    intro: "Beyond coding, I enjoy reading books, exploring new ideas, and capturing meaningful moments through photography. Whether it's getting lost in a thought-provoking book or preserving memories through my camera lens, these activities inspire my creativity, broaden my perspective, and help me see the world in new ways. Here are a few things that are close to my heart.",
    books: [
      {
        title: "L'Étranger",
        author: "Albert Camus",
        cover: "/books/etranger.jpg",
        note: "Un classique de la littérature française qui explore l'absurdité de la condition humaine à travers les yeux d'un homme indifférent au monde qui l'entoure.",
      },
      {
        title: "Des souris et des hommes",
        author: "John Steinbeck",
        cover: "/books/dessourisetdeshommes.jpg",
        note: "Une histoire poignante d'amitié et de rêves brisés pendant la Grande Dépression, mettant en lumière les luttes des travailleurs migrants et la nature humaine.",
      },
      {
        title: "La vague",
        author: "Todd Strasser",
        cover: "/books/lavague.jpg",
        note: "Un récit captivant basé sur une expérience réelle, où un enseignant crée un mouvement autoritaire dans sa classe pour démontrer comment les régimes totalitaires peuvent émerger et manipuler les masses.",
      },
      {
        title: "La vie devant soi",
        author: "Romain Gary",
        cover: "/books/laviedevantsoi.jfif",
        note: "Une histoire émouvante d'un jeune garçon arabe élevé par une vieille femme juive dans un quartier populaire de Paris, explorant les thèmes de l'amour, de la tolérance et de la résilience face à l'adversité.",
      },
      {
        title: "Les bouts de bois de Dieu",
        author: "Sembène Ousmane",
        cover: "/books/lesboutsdebisdeDieu.jpg",
        note: "Un roman puissant qui raconte la lutte des cheminots sénégalais pour leurs droits pendant la colonisation, mettant en lumière les thèmes de la solidarité, de la résistance et de l'injustice sociale.",
      },
      {
        title: "Soufi mon amour",
        author: "Elif Shafak",
        cover: "/books/soufi.jpg",
        note: ".",
      },

    ],
    photos: [
      {
        src: "/photos/photo1.jpg", 
        caption: "Dakar, Sénégal",
      },
      {
        src: "/photos/photo2.jpg",
        caption: "Un moment capturé",
      },
    ],
  },
};
