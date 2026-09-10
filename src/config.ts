export const siteConfig = {
  name: "Tcherno",
  title: "Computer Science Engineer",
  description: "Portfolio of Thierno Daouda LY",
  accentColor: "#1d4ed8",

  social: {
    email: "tchernodawda@gmail.com",
    linkedin: "https://linkedin.com/in/tchernodawda",
    twitter: "https://twitter.com/tchernodawda",
    github: "https://github.com/tchernodawda",
  },

  aboutMe: [
  "Always curious and eager to learn, I’m a Computer Science Engineer with a strong passion for Artificial Intelligence, mathematics, and intelligent systems. My interests span Machine Learning, Deep Learning, Generative AI, Natural Language Processing, Retrieval-Augmented Generation (RAG), and AI research. I enjoy combining theoretical foundations with hands-on experimentation to understand how modern AI systems learn, reason, and process information, and to turn research ideas into practical and scalable solutions. I’m particularly interested in challenging technical and research-oriented projects that bridge the gap between AI research and real-world applications."
  ],

  skills: ["Programming", "Mathematics", "Machine Learning", "Deep Learning", "NLP", "Data Engineering", "Cloud Computing", "Research",],

  skillsIntro: "My expertise is built through hands-on academic projects, professional internships, and certifications. Every technology presented here has been used in real-world environments, enabling me to design solutions and strengthen my practical knowledge.",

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
      name: "Ilam: AI-Augmented Data Lakehouse Platform",
      description:
        "Open source Data Lakehouse platform built at Sonatel to replace a Cloudera-based infrastructure, unifying high-performance storage, real-time stream processing, semantic transformation, and intelligent orchestration through a Medallion architecture, a LangGraph-powered multi-agent layer, and a full-stack observability-driven portal",
      link: "https://github.com/tchernodawda/ilam.git",
      skills: ["Docker", "Kubernetes", "MinIO", "Trino", "dbt", "Iceberg", "Airflow", "Flink", "Kafka", "Ranger", "Keycloak", "Prometheus", "Grafana", "LangGraph", "FastAPI", "React"],
    },
   {
      name: "Séet: Semantic Enterprise Search Engine",
      description:
        "Multimodal Retrieval-Augmented Generation (RAG) system for complex financial report analysis and question answering, combining dense semantic retrieval with vision-language understanding to extract insights from text, tables, and charts embedded in enterprise documents, indexed through ChromaDB and OpenSearch and evaluated end-to-end with the RAGAS framework",
      link: "https://github.com/tchernodawda/seet.git",
      skills: ["Docker", "Python", "LLMs", "ChromaDB", "Claude Vision", "BGE-M3", "OpenSearch", "RAGAS"],
    },
    {
    name: "Graphlens: Data Lineage Visualization Platform",
    description:
      "Web application for managing and visualizing data table metadata and lineage relationships, modeling entities and dependencies as a property graph in Neo4j and traversing them with Cypher queries to surface upstream and downstream impact across complex data pipelines through an interactive Django-based interface",
    link: "https://github.com/tchernodawda/graphlens.git",
    skills: ["Django", "Neo4j", "Neomodel", "Cypher"],
    },
    {
    name: "Artify: Neural Style Transfer Implementation",
    description:
      "PyTorch implementation of Neural Style Transfer (Gatys et al. 2016), extracting hierarchical content and style representations from a pretrained VGG19 network, computing style loss via Gram matrices, and iteratively optimizing the generated image with L-BFGS, wrapped in a Streamlit interface for interactive experimentation",
    link: "https://github.com/tchernodawda/artify.git",
    skills: ["Docker", "PyTorch", "Neural Networks", "VGG19", "Gram Matrix", "L-BFGS", "Streamlit"],
    },
    {
    name: "Tontuma: Visual Question Answering Platform",
    description:
      "Streamlit Visual Question Answering (VQA) app powered by the Visual-and-Language Transformer (ViLT), jointly encoding image patches and natural language questions through a unified transformer architecture to deliver instant answers grounded in visual content, with no separate object-detection pipeline required",
    link: "https://github.com/tchernodawda/tontuma.git",
    skills: ["Python", "ViLT", "Streamlit", "VQA"],
    },
  ],

  experience: [
    {
    company: "Sonatel ~ Orange",
    title: "Junior Data & AI Engineer",
    dateRange: "01/2026 - 06/2026",
    bullets: [
      "Designed and implemented an end-to-end Data Lakehouse architecture built on a Medallion pattern (Bronze/Silver/Gold), integrating scalable object storage, distributed query engines, streaming ingestion, semantic transformations, and workflow orchestration to replace a legacy Cloudera-based infrastructure.",
      "Built an open-source data platform based on MinIO, Trino, Apache Iceberg, dbt, Apache Airflow, Kafka, and Flink, spanning 18 containerized services and covering ingestion, storage, transformation, and observability layers.",
      "Integrated an agentic AI layer using LangGraph to enable adaptive pipeline monitoring, autonomous orchestration, and intelligent decision-making across the data platform.",
      "Developed a custom multi-agent orchestration framework, based on a four-agent ReAct paradigm, for pipeline supervision, anomaly detection, and autonomous workflow optimization.",
    ],
    },
    {
      company: "Sonatel ~ Orange",
      title: "AI Engineering Intern",
      dateRange: "07/2025 - 12/2025",
      bullets: [
        "Designed and implemented a Retrieval-Augmented Generation (RAG) engine for semantic search within the MAXIN mobile application, enabling natural-language querying over enterprise content.",
        "Developed an end-to-end document ingestion and indexing pipeline covering parsing, chunking, embedding, vector storage, retrieval, and automated evaluation.",
        "Improved retrieval performance through optimized chunking strategies, hybrid retrieval techniques, and systematic LLM-based evaluation of answer relevance and faithfulness.",
      ],
    },
    {
      company: "Sonatel ~ Orange",
      title: "Data Engineering Intern",
      dateRange: "07/2024 - 11/2024",
      bullets: [
        "Designed and developed a data lineage web application for visualizing database dependencies and metadata across enterprise systems.",
        "Modeled enterprise data relationships as a property graph in Neo4j, strengthening data traceability and governance capabilities.",
        "Implemented Django backend services and Cypher graph queries to track data flows and transformations across systems.",
        "Built an interactive interface for exploring lineage graphs and navigating data dependencies visually.",
      ],
    },
  ],

 education: [
  {
    school: "École Polytechnique de Thiès (EPT)",
    degree: "Engineering Degree in Computer Science",
    dateRange: "2024 - 2026",
    achievements: [
      "Comprehensive engineering curriculum specializing in Computer Science, with a strong emphasis on software engineering, artificial intelligence, and data engineering",
      "Completed industry internships and hands-on engineering projects in Data & AI at Sonatel/Orange Sénégal, culminating in a final-year Data Lakehouse platform project",
      "Activities: Junior Polytech Competition, student journalism, Student Union",
    ],
  },
  {
    school: "École Polytechnique de Thiès (EPT)",
    degree: "Preparatory Classes for Engineering Studies",
    dateRange: "2022 - 2023",
    achievements: [
      "Intensive foundation in mathematics, physics, statistics, and engineering sciences to prepare for the engineering cycle",
      "Completed advanced coursework in computer science and programming, building the groundwork for later specialization in Data & AI",
      "Activities: Fablab Manager, academic quiz competitions, athletics",
    ],
  },
  {
    school: "Lycée Scientifique d'Excellence de Diourbel",
    degree: "High School Diploma Mathematics & Physics",
    dateRange: "2019 - 2021",
    achievements: [
      "Selective national excellence program focused on advanced mathematics and physics for top-performing students",
      "Recipient of the National History Prize at the Concours Général Sénégalais",
      "Activities: Mathematics & Physics Club, academic quiz competitions",
    ],
  },
  ],

  certifications: [
    {
      name: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
      issuer: "Oracle",
      date: "Jul 2025",
      link: "https://catalog-education.oracle.com/pls/certview/sharebadge?id=023E3EE68B468B87CCA83772020C229C400B9042D2B4070D2073DADA9243FB2E",
      skills: ["AI Foundations", "Oracle Cloud", "Machine Learning", "Data Science"],
    },
    {
      name: "Information Representation and Data Organization",
      issuer: "Huawei",
      date: "Feb 2025",
      link: "https://www.credly.com/badges/a4e6f10f-de13-4d7f-94e6-2e1d30f519c7/public_url",
      skills: ["Data Modeling", "Data Compression", "Data Structures", "Huawei ICT Academy"],
    },
    {
      name: "Overview of AI",
      issuer: "Huawei",
      date: "Feb 2025",
      link: "https://www.credly.com/badges/ef802982-f231-465f-a45a-09227ff87208/public_url",
      skills: ["Search Algorithms", "Information Retrieval", "AI Search", "Huawei ICT Academy"],
    },
    {
      name: "Search and AI",
      issuer: "Huawei",
      date: "Feb 2025",
      link: "https://www.credly.com/badges/b19d12f7-70bf-4bb3-9e5d-fe63df620f88/public_url",
      skills: ["Search Algorithms", "Information Retrieval", "AI Search", "Huawei ICT Academy"],
    },
],

  otherThings: {
    intro: "Outside of technology, you'll often find me reading, watching films, taking photographs, or exploring history and science. Driven by curiosity, I enjoy discovering new ideas and perspectives that broaden my understanding, challenge my thinking, and inspire creativity.",

    books: [
      {
        title: "L'Étranger",
        author: "Albert Camus",
        cover: "https://upload.wikimedia.org/wikipedia/commons/9/97/L%27%C3%89tranger_-_Albert_Camus.jpg?utm_source=fr.wikipedia.org&utm_campaign=index&utm_content=original",
        note: "A classic novel about absurdity and alienation.",
      },
      {
        title: "La vague",
        author: "Todd Strasser",
        cover: "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcTNqULV1IBUSWU6e0wIY3GDrc8z_nFct8wMsQmihuUUaeO_b-7H",
        note: "A powerful lesson on group influence.",
      },
      {
        title: "La vie devant soi",
        author: "Romain Gary",
        cover: "https://m.media-amazon.com/images/I/81ZcBwoEwoL.jpg",
        note: "A moving story of love, identity, and belonging.",
      },
      {
        title: "La guérison des âmes",
        author: "Ibn Jawzi",
        cover: "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcQaCa3cAxzx90cPkr-oGSJz1hBLke1MdwG2NHCYuvI2uAL5Y-hF",
        note: "A guide to spiritual growth and self-reflection.",
      },
      {
        title: "Amkoullel, l'enfant peul",
        author: "Amadou Hampâté Bâ",
        cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdcnEtOaqjpvuABF5p3F8pD6zujZqOkdUFmNqX6Ml0NK4uK_7XJL5QIFg&s=10",
        note: "A gripping tale of childhood and cultural identity.",
      },
      {
        title: "Les bouts de bois de Dieu",
        author: "Ousmane Sembène",
        cover: "https://images.epagine.fr/814/9782266245814_1_75.jpg",
        note: "A powerful novel about solidarity and resistance.",
      },
    ],

    movies: [
      {
        title: "Interstellar",
        director: "Christopher Nolan",
        poster: "https://m.media-amazon.com/images/M/MV5BYzdjMDAxZGItMjI2My00ODA1LTlkNzItOWFjMDU5ZDJlYWY3XkEyXkFqcGc@._V1_.jpg",
        note: "A stunning journey through space and time.",
      },
      {
        title: "Guelwaar",
        director: "Ousmane Sembène",
        poster: "https://m.media-amazon.com/images/M/MV5BNDFlMzQwNzItZjM3Ni00NmZkLTliZTQtNjVhYzBiMTIwZjllXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
        note: "A bold reflection on identity and dignity.",
      },
      {
        title: "City of God",
        director: "Fernando Meirelles",
        poster: "https://upload.wikimedia.org/wikipedia/en/thumb/1/10/CidadedeDeus.jpg/250px-CidadedeDeus.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail",
        note: "A gripping tale of crime and survival in the favelas of Rio de Janeiro.",
      },
      {
        title: "Luca",
        director: "Enrico Casarosa",
        poster: "https://fr.web.img6.acsta.net/r_1280_720/pictures/21/06/03/10/09/5008452.jpg",
        note: "A charming story of friendship and freedom.",
      },
      {
        title: "Le Mandat",
        director: "Ousmane Sembène",
        poster: "https://www.splendor-films.com/images/stories/flexicontent/l_affiche_le-mandat.jpg",
        note: "A satirical look at bureaucracy and corruption in post-colonial Africa.",
      },
      {
        title: "Inside Out",
        director: "Pete Docter, Kemp Powers",
        poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREhw4XEJpuIFAWP0GvixNMzUbMDw0kzMFQi78EsPgxR81BG2AnRF0VMSY&s=10",
        note: "A creative exploration of emotions and personal growth.",
      },
    ],

    youtubeChannels: [
      {
        name: "3Blue1Brown",
        logo: "https://yt3.googleusercontent.com/ytc/AIdro_nFzZFPLxPZRHcE3SSwzdrbuWqfoWYwLAu0_2iO6blQYAU=s176-c-k-c0x00ffffff-no-rj-mo",
        description: "Mathematics explained with stunning visuals and intuitive storytelling.",
        url: "https://www.youtube.com/@3blue1brown",
      },
      {
        name: "Arte",
        logo: "https://yt3.googleusercontent.com/JvG9t1fNgirmoEWieadI9gz5wm0889z8ULzCF959u1FrDykh8LJUO9BjEGUg1k_xDOZWFNb3uQ=s176-c-k-c0x00ffffff-no-rj-mo",
        description: "High-quality documentaries on science, culture, and society.",
        url: "https://www.youtube.com/@Arte",
      },
      {
        name: "Ted-Ed",
        logo: "https://yt3.googleusercontent.com/PKUi-Lc3VFjUfsIhjK3n-FJDNBf-XQLdg4G4bv4fPFF96D3MVnkbub9ePpLoWdmdFgl5I1Zd=s176-c-k-c0x00ffffff-no-rj-mo",
        description: "High-quality educational content on a wide range of topics.",
        url: "https://www.youtube.com/@TedEd",
      },
      {
        name: "Coran de mon cœur",
        logo: "https://yt3.googleusercontent.com/7D_pNsikRRNWH10vUalpd-Awdn5v4d43PGfHH5cCE9D_-_BV6xb-7jojZwUXTGvLdjhlugAsvw=s176-c-k-c0x00ffffff-no-rj-mo",
        description: "Beautiful reflections on Quran and Prophet's teachings.",
        url: "https://www.youtube.com/@Corandemoncœur",
      },
      {
        name: "Rabbit Hole",
        logo: "https://yt3.googleusercontent.com/L3Twb25UBCaXaiI84eh_Jh2sjT_dmoYBN2XBTZ49GumTjQatJbbJJWxvuNdOzOcni8V5eeNr=s176-c-k-c0x00ffffff-no-rj-mo",
        description: "In-depth explorations of internet culture, technology, and society.",
        url: "https://www.youtube.com/@RabbitHole",
      },
      {
        name: "Mosquée Mirail-Toulouse",
        logo: "https://yt3.googleusercontent.com/9NbbAXZKMP4e2MyX7x028HP61dhJowxXVKYJ2vwvpSsJ_-9kGAspaWCTBirykzwhE6tMxcCE4w=s176-c-k-c0x00ffffff-no-rj-mo",
        description: "A vibrant community space for spiritual reflection and learning.",
        url: "https://www.youtube.com/@MosqueeMirailToulouse",
      },
    ],

    photos: [
      {
        src: "https://i.pinimg.com/736x/53/8d/93/538d9300516390ca63f4807ad11c1870.jpg",
        caption: "western corniche of Dakar",
      },
      {
        src: "https://i.pinimg.com/736x/5d/4a/4d/5d4a4d7d55b7fe3094a2271867341202.jpg",
        caption: "surroundings of the vdn",
      },
      {
        src: "https://i.pinimg.com/736x/8d/b3/cf/8db3cf0e63fee3d5169070bd873b96ff.jpg",
        caption: "southern island of Ndar",
      },
      {
        src: "https://i.pinimg.com/736x/d4/06/82/d40682953c7fb271db4feba97fd2ee9e.jpg",
        caption: "island of Ndar",
      },
      {
        src: "https://i.pinimg.com/736x/04/cf/4c/04cf4c36918660eb795e44113d05dba9.jpg",
        caption: "Bene tally, grand Dakar",
      },
      {
        src: "https://i.pinimg.com/736x/2d/fa/77/2dfa771bb04a1a8f2b947c7a4ce46f56.jpg",
        caption: "ucad, western corniche",
      },
      
    ],
  },
};
