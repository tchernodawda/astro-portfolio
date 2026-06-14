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

  skills: ["Programming", "Mathematics", "Machine Learning", "Deep Learning", "Data Engineering", "Cloud Computing", "Research",],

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
      name: "Artify: Neural Style Transfer Implementation",
      description:
        "PyTorch implementation of Neural Style Transfer (Gatys et al. 2016) · VGG19 feature extraction, Gram matrix style loss, L-BFGS optimisation, Streamlit web app.",
      link: "https://github.com/tchernodawda/artify.git",
      skills: ["PyTorch", "Neural Networks", "VGG19","Gram Matrix", "L-BFGS", "Streamlit"],
    },
    {
      name: "Tontuma: Visual Question Answering App",
      description:
        "Streamlit Visual Question Answering (VQA) app powered by ViLT (dandelin/vilt-b32-finetuned-vqa): upload an image, ask a question, get an instant answer.",
      link: "https://github.com/tchernodawda/tontuma.git",
      skills: ["Python", "ViLT", "Streamlit", "VQA"],
    },
    {
      name: "Olist Segmentation: Customer Segmentation for an E-commerce Platform",
      description:
        "Complete machine learning pipeline for customer segmentation using enriched RFM features and KMeans clustering on 93K clients, with MLflow tracking and FastAPI deployment",
      link: "https://github.com/tchernodawda/olist-customer-segmentation.git",
      skills: ["Python", "KMeans", "RFM features","MLflow", "fastAPI"],
    },
  ],

  experience: [
    {
      company: "Sonatel ~ Orange",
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
      company: "Sonatel ~ Orange",
      title: "AI Engineering Intern",
      dateRange: "07/2025 - 12/2025",
      bullets: [
        "Designed and implemented a RAG engine to enable augmented semantic search within the MAXIN mobile application.",
        "Developed a document ingestion and indexing pipeline integrating storage, parsing, embedding, retrieval, and evaluation components.",
        "Worked on optimizing retrieval accuracy, document chunking strategies, and evaluation metrics to improve answer relevance and reliability.",
      ],
    },
    {
      company: "Sonatel ~ Orange",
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
        "Strong emphasis on practical projects and internships in real-world settings",
        "High-level coursework in algorithms, data science, machine learning, and distributed systems",
        "Foundation in mathematics, statistics, and computer science principles",
        "Activities: academic quiz competitions, fablab manager, student journalism, and athletics",
      ],
    },
    {
      school: "Lycée Scientifique d’Excellence (LSED)",
      degree: "Scientific Baccalaureate",
      dateRange: "Jan 2019 - Jul 2021",
      achievements: [
        "Selective excellence program",
        "High-level coursework in advanced mathematics, physics, and computer science",
        "Graduated with honors and distinction",
        "Awarded a national distinction in History at the Concours Général Sénégalais, recognizing academic excellence among top students nationwide",
        "Activities: academic quiz competitions, athletics",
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
    intro: "Beyond coding, I enjoy reading books, exploring new ideas, and capturing meaningful moments through photography. Whether it's getting lost in a thought-provoking book or preserving memories through my camera lens, these activities inspire my creativity, broaden my perspective, and help me see the world in new ways. Here are a few things that are close to my heart.",
    books: [
      {
        title: "L'Étranger",
        author: "Albert Camus",
        cover: "https://cdn1.booknode.com/book_cover/603/letranger-603252-264-432.webp",
        note: "A classic novel that explores the absurdity of the human condition and the search for meaning in an indifferent world.",
      },
      {
        title: "Des souris et des hommes",
        author: "John Steinbeck",
        cover: "https://static.fnac-static.com/multimedia/PE/Images/FR/NR/b2/c8/03/247986/1507-1/tsp20260102084445/Des-souris-et-des-hommes.jpg",
        note: "A moving story of friendship and shattered dreams during the Great Depression.",
      },
      {
        title: "La vague",
        author: "Todd Strasser",
        cover: "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcTNqULV1IBUSWU6e0wIY3GDrc8z_nFct8wMsQmihuUUaeO_b-7H",
        note: "A compelling story that demonstrates how totalitarian regimes can emerge and manipulate the masses.",
      },
      {
        title: "La vie devant soi",
        author: "Romain Gary",
        cover: "https://m.media-amazon.com/images/I/81ZcBwoEwoL.jpg",
        note: "A beautiful and touching story of love between Momo and Madame Rosa, exploring themes of identity and belonging.",
      },
      {
        title: "Les bouts de bois de Dieu",
        author: "Sembène Ousmane",
        cover: "https://images.epagine.fr/814/9782266245814_1_75.jpg",
        note: "A powerful novel that highlights themes of solidarity, resistance, and social injustice.",
      },
      {
        title: "Soufi mon amour",
        author: "Elif Shafak",
        cover: "https://cdn1.booknode.com/book_cover/1027/full/soufi-mon-amour-1027261.jpg",
        note: "A profound novel that explores the transformative power of love, spirituality, and the teachings of Rumi.",
      },
      {
        title: "La guérison des âmes",
        author: "Ibn Jawzi",
        cover: "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcQaCa3cAxzx90cPkr-oGSJz1hBLke1MdwG2NHCYuvI2uAL5Y-hF",
        note: "A spiritual guide to healing the soul and finding inner peace through Islamic teachings.",
      },
      {
        title: "Vents d'est, vents d'ouest",
        author: "Pearl S. Buck",
        cover: "https://www.babelio.com/couv/CVT_4197_547221.jpg",
        note: "A poignant exploration of cultural identity, family dynamics, and the clash between tradition and modernity.",
      },
    ],

    movies: [
      {
        title: "Interstellar",
        director: "Christopher Nolan",
        poster: "https://m.media-amazon.com/images/M/MV5BYzdjMDAxZGItMjI2My00ODA1LTlkNzItOWFjMDU5ZDJlYWY3XkEyXkFqcGc@._V1_.jpg",
        note: "A breathtaking journey through space and time that questions the limits of human love and science.",
      },
      {
        title: "Parisite",
        director: "Bong Joon Ho",
        poster: "https://m.media-amazon.com/images/I/81hsswTfQXL._AC_UF894,1000_QL80_.jpg",
        note: "A brilliant social satire that explores class struggle and the dark side of human nature with sharp wit and suspense.",
      },
      {
        title: "Guelwaar",
        director: "Ousmane Sembène",
        poster: "https://m.media-amazon.com/images/M/MV5BNDFlMzQwNzItZjM3Ni00NmZkLTliZTQtNjVhYzBiMTIwZjllXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
        note: "A powerful film that delves into themes of cultural identity, social injustice, and the clash between tradition and modernity in Senegal.",
      },
      {
        title: "Forrest Gump",
        director: "Robert Zemeckis",
        poster: "https://m.media-amazon.com/images/M/MV5BNDYwNzVjMTItZmU5YS00YjQ5LTljYjgtMjY2NDVmYWMyNWFmXkEyXkFqcGc@._V1_.jpg",
        note: "A heartwarming tale of an optimistic man with a low IQ who inadvertently becomes involved in some of the most significant events of the 20th century.",
      },
      {
        title: "The Good Doctor",
        director: "David Shore",
        poster: "https://m.media-amazon.com/images/M/MV5BZjY0ZWNkNjMtYzdkOC00MmM4LThjYzUtN2UyZWMxODk0ZjhiXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
        note: "A compelling medical drama that follows a young surgeon with autism and savant syndrome as he navigates the challenges of working in a prestigious hospital.",
      },
      {
        title: "C'est la vie !",
        director: "Marguerite Abouet",
        poster: "https://www.cestlavie.tv/wp-content/uploads/2023/11/cropped-Cest-La-Vie-.png",
        note: "A vibrant and heartfelt film that celebrates the resilience of the human spirit and the power of community in the face of adversity.",
      },
      {
        title: "Borom Sarret",
        director: "Ousmane Sembène",
        poster: "https://m.media-amazon.com/images/M/MV5BNGEwNzk2N2EtZGM2OC00YjU0LTk0ZGUtYmZiOWI2YTRiZjlmXkEyXkFqcGc@._V1_.jpg",
        note: "A poignant short film that offers a critical look at post-colonial African society through the eyes of a humble cart driver in Dakar.",
      },
      {
        title: "Soul",
        director: "Pete Docter, Kemp Powers",
        poster: "https://www.awn.com/sites/default/files/styles/original/public/image/attached/1050958-soul1-1200.jpg?itok=ibB2Oopa",
        note: "A beautifully animated film that explores the meaning of life, passion, and the human soul through the journey of a middle school music teacher.",
      },
      {
        title: "Luca",
        director: "Enrico Casarosa",
        poster: "https://fr.web.img6.acsta.net/r_1280_720/pictures/21/06/03/10/09/5008452.jpg",
        note: "A heartwarming tale of a young boy who dreams of becoming a musician in the vibrant world of 1950s Italy.",
      },
      {
        title: "Onward",
        director: "Dan Scanlon",
        poster: "https://m.media-amazon.com/images/M/MV5BODYyM2I0YTItODA2MC00NDc0LTgyZmEtODM1MWQwZmY4YzY4XkEyXkFqcGc@._V1_.jpg",
        note: "A magical adventure that follows two elf brothers as they embark on a quest to discover if there's still magic left in their world.",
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
    ],
  },
};
