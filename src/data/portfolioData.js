export const personalInfo = {
  name: "Ari Nugroho",
  role: "Machine Learning / AI Engineer",
  secondaryRole: "Web Development",
  tagline: "Turning data into insights and ideas into practical solutions.",
  about: "I am an Informatics student with a strong passion for Machine Learning, Data Science, and modern Web Application Engineering. I bridge theoretical algorithmic foundations with practical system development—from training classification models in Python and Colab to deploying interactive web interfaces with React and Laravel.",
  location: "Indonesia",
  avatar: "/assets/ari_about.png",
  github: "https://github.com/ari5nugroho",
  linkedin: "https://www.linkedin.com/in/ari-nugroho-520040330",
  email: null, // As per instruction: no fake email
  status: "Open to Internships & Collaborations"
};

export const skillCategories = [
  {
    id: "ml-ds",
    title: "Machine Learning & Data Science",
    description: "Predictive modeling, data transformation pipelines, and statistical analysis.",
    icon: "Brain",
    skills: [
      { name: "Python", level: "Core", tag: "Primary Language" },
      { name: "Machine Learning", level: "Advanced", tag: "Algorithms" },
      { name: "Random Forest", level: "Specialized", tag: "Ensemble Classifier" },
      { name: "Classification", level: "Core", tag: "Supervised Learning" },
      { name: "Data Preprocessing", level: "Core", tag: "Feature Pipeline" },
      { name: "Exploratory Data Analysis (EDA)", level: "Core", tag: "Data Insights" },
      { name: "Model Evaluation", level: "Core", tag: "Metrics & Validation" },
      { name: "Scikit-Learn", level: "Proficient", tag: "Library" },
      { name: "Pandas & NumPy", level: "Proficient", tag: "Data Processing" },
      { name: "Google Colab", level: "Core", tag: "Cloud Compute" }
    ]
  },
  {
    id: "web-dev",
    title: "Web Development",
    description: "Building responsive frontends and structured backend database systems.",
    icon: "Code2",
    skills: [
      { name: "JavaScript", level: "Core", tag: "ES6+" },
      { name: "React", level: "Proficient", tag: "Frontend Library" },
      { name: "Vite", level: "Proficient", tag: "Modern Bundler" },
      { name: "Laravel", level: "Proficient", tag: "PHP Framework" },
      { name: "PHP", level: "Core", tag: "Backend" },
      { name: "MySQL", level: "Core", tag: "Relational DB" },
      { name: "REST API", level: "Core", tag: "Architecture" },
      { name: "Tailwind CSS", level: "Proficient", tag: "Utility CSS" },
      { name: "WebAR", level: "Applied", tag: "Interactive 3D" }
    ]
  },
  {
    id: "tools",
    title: "Tools & Workflow",
    description: "Version control, development environments, and collaborative workflows.",
    icon: "Terminal",
    skills: [
      { name: "Git", level: "Core", tag: "Version Control" },
      { name: "GitHub", level: "Core", tag: "Collaboration" },
      { name: "Google Colab", level: "Core", tag: "Notebooks" },
      { name: "VS Code", level: "Core", tag: "Editor" },
      { name: "Jupyter Notebook", level: "Core", tag: "Interactive Python" }
    ]
  }
];

export const academicResearch = {
  badge: "Featured Academic ML Research",
  title: "Application of Random Forest to Identify Room Occupancy Levels Based on Environmental Parameters",
  shortDesc: "Investigating real-time indoor multi-class occupancy identification using non-intrusive environmental sensor streams and ensemble tree learning.",
  overview: "This research addresses the challenge of accurately estimating room occupancy levels without intrusive surveillance cameras. By capturing environmental telemetry—temperature, relative humidity, light level, CO2 concentration, and humidity ratio—we train a Random Forest ensemble to classify room occupancy states for intelligent energy management.",
  dataset: {
    name: "UCI Machine Learning Repository — Room Occupancy Estimation",
    url: "https://archive.ics.uci.edu/dataset/864/room%2Boccupancy%2Bestimation",
    features: ["Temperature", "Light (Lux)", "CO2 (PPM)", "Humidity (%)", "Humidity Ratio"]
  },
  methodology: [
    "Sensor Data Ingestion & Missing Value Verification",
    "Exploratory Data Analysis (EDA) & Feature Correlation Heatmaps",
    "Multi-class Feature Normalization and Train-Test Stratification",
    "Random Forest Ensemble Classification with Hyperparameter Tuning",
    "Cross-validation & Rigorous Model Performance Evaluation"
  ],
  tools: ["Python", "Scikit-Learn", "Pandas", "NumPy", "Google Colab"],
  status: "Academic Research / Ongoing Evaluation",
  statusType: "research"
};

export const projects = [
  {
    id: "room-occupancy",
    title: "Room Occupancy Estimation",
    category: "Machine Learning",
    badge: "Academic Research",
    image: "/assets/projects/room_occupancy.jpg",
    shortDesc: "Multi-class room occupancy identification utilizing ambient sensor data and Random Forest classification.",
    fullDesc: "Academic machine learning research exploring how non-invasive environmental parameters (temperature, light, CO2, humidity) can reliably indicate room occupancy levels to optimize HVAC and smart building energy usage.",
    technologies: ["Python", "Random Forest", "Scikit-Learn", "Pandas", "Google Colab"],
    datasetUrl: "https://archive.ics.uci.edu/dataset/864/room%2Boccupancy%2Bestimation",
    github: null,
    liveDemo: null,
    highlights: [
      "UCI Machine Learning Repository Room Occupancy dataset integration",
      "Analysis of environmental feature covariance and temporal patterns",
      "Ensemble classification modeling designed for smart building automation"
    ]
  },
  {
    id: "anatomi-ar",
    title: "AnatomyAR Platform",
    category: "Web & Interactive",
    badge: "WebAR Application",
    image: "/assets/projects/anatomi_ar.jpg",
    shortDesc: "Web-based Augmented Reality system for interactive 3D human anatomy visualization via markers.",
    fullDesc: "AnatomyAR enables users to inspect and configure 3D anatomical models in augmented reality right through the mobile browser. Features marker image upload, 3D model positioning, scale adjustments, and instant QR code sharing.",
    technologies: ["React", "Vite", "Laravel", "PHP", "MySQL", "WebAR"],
    github: "https://github.com/ari5nugroho/anatomi-ar",
    liveDemo: null,
    highlights: [
      "Marker-based Augmented Reality viewing on mobile devices without native apps",
      "Interactive 3D model spatial manipulation (translation, rotation, scaling)",
      "Dynamic QR code generation for instant AR session launch"
    ]
  },
  {
    id: "mugijaya-tracking",
    title: "Mugijaya ERP",
    category: "Web Development",
    badge: "Enterprise Web App",
    image: "/assets/projects/mugijaya_erp.jpg",
    shortDesc: "Operational tracking and material delivery workflow application built for construction logistics.",
    fullDesc: "A complete operational management platform engineered with Laravel and MySQL. Features role-based access control, production orders, driver dashboard, delivery route tracking, Proof of Delivery (POD), and digital Surat Jalan workflows.",
    technologies: ["Laravel", "PHP", "MySQL", "JavaScript", "Blade"],
    github: "https://github.com/ari5nugroho/mugijaya-tracking",
    liveDemo: null,
    highlights: [
      "Role-based access control (Admin, Dispatcher, Driver)",
      "Digital Surat Jalan documentation and Proof of Delivery verification",
      "Fleet delivery status monitoring and material shipment lifecycle"
    ]
  },
  {
    id: "stroke-prediction",
    title: "Stroke Risk Prediction",
    category: "Machine Learning",
    badge: "Clinical ML Model",
    image: "/assets/projects/stroke_prediction.jpg",
    shortDesc: "Machine learning classification model predicting patient stroke likelihood based on health indicators.",
    fullDesc: "An end-to-end data science study analyzing clinical patient parameters (BMI, glucose levels, hypertension, heart disease, smoking status) to evaluate cardiovascular stroke risks using Python and Scikit-Learn.",
    technologies: ["Python", "Jupyter Notebook", "Scikit-Learn", "EDA", "Data Science"],
    github: "https://github.com/ari5nugroho/stroke-prediction",
    liveDemo: null,
    highlights: [
      "Clinical exploratory data analysis and class imbalance handling",
      "Predictive classification benchmarking across multiple algorithms",
      "Feature importance evaluation for critical healthcare metrics"
    ]
  },
  {
    id: "flight-delay-big-data",
    title: "Flight Delay Big Data Analysis",
    category: "Machine Learning",
    badge: "Big Data & Modeling",
    image: "/assets/projects/flight_delay.jpg",
    shortDesc: "Large-scale exploratory data analysis and predictive modeling on airline schedule delays.",
    fullDesc: "Explores large volume aviation flight records to uncover delay causes, seasonal carrier disruptions, and airport congestions. Implements exploratory analysis and predictive algorithms in Python.",
    technologies: ["Python", "Jupyter Notebook", "Big Data", "Data Visualization"],
    github: "https://github.com/ari5nugroho/flight-delay-big-data",
    liveDemo: null,
    highlights: [
      "Extensive feature engineering across flight dates, weather, and carriers",
      "Statistical visualization of delay distributions and airport bottlenecks",
      "Predictive modeling setup for departure and arrival delays"
    ]
  }
];

export const certifications = [
  {
    id: "ml-pemula",
    title: "Belajar Machine Learning untuk Pemula",
    issuer: "Dicoding Indonesia",
    badge: "Verified Certificate",
    credentialId: "98XW0NMD0XM3",
    issueDate: "28 Juni 2026",
    verificationUrl: "https://www.dicoding.com/certificates/98XW0NMD0XM3",
    image: "/assets/certificates/cert_ml_pemula.jpg",
    topic: "End-to-end Machine Learning pipeline: data preprocessing, supervised learning classification algorithms, model validation, and deployment evaluation.",
    skillsGained: ["Machine Learning", "Supervised Learning", "Classification", "Model Evaluation"]
  },
  {
    id: "python-dasar",
    title: "Memulai Pemrograman dengan Python",
    issuer: "Dicoding Indonesia",
    badge: "Verified Certificate",
    credentialId: "N9ZONK588XG5",
    issueDate: "24 Juni 2026",
    verificationUrl: "https://www.dicoding.com/certificates/N9ZONK588XG5",
    image: "/assets/certificates/cert_python.jpg",
    topic: "Python programming syntax, logical control structures, object-oriented concepts, and clean data processing fundamentals.",
    skillsGained: ["Python", "Algorithms", "Data Processing", "OOP"]
  },
  {
    id: "basic-ai",
    title: "Belajar Dasar AI",
    issuer: "Dicoding Indonesia",
    badge: "Verified Certificate",
    credentialId: "6RPN75L04X2M",
    issueDate: "21 Juni 2026",
    verificationUrl: "https://www.dicoding.com/certificates/6RPN75L04X2M",
    image: "/assets/certificates/cert_basic_ai.jpg",
    topic: "Fundamental principles of Artificial Intelligence, neural computing concepts, AI ethics, and real-world system implementations.",
    skillsGained: ["Artificial Intelligence", "AI Principles", "Neural Concepts"]
  },
  {
    id: "prompt-eng",
    title: "Prompt Engineering untuk Software Developer",
    issuer: "Dicoding Indonesia",
    badge: "Verified Certificate",
    credentialId: "L4PQ9VY14PO1",
    issueDate: "26 Juni 2026",
    verificationUrl: "https://www.dicoding.com/certificates/L4PQ9VY14PO1",
    image: "/assets/certificates/cert_prompt_engineering.jpg",
    topic: "Techniques for effective LLM prompt crafting, context engineering, automated code generation, and developer productivity workflows.",
    skillsGained: ["Prompt Engineering", "LLM Workflows", "Developer Automation"]
  }
];

export const contactInfo = {
  headline: "Let's Build Something Meaningful.",
  subheadline: "Whether you have an internship opportunity, a research collaboration, or an ambitious project to build, my inbox is always open.",
  github: "https://github.com/ari5nugroho",
  linkedin: "https://www.linkedin.com/in/ari-nugroho-520040330",
  rolesOpen: ["Machine Learning Engineer Intern", "AI Engineer", "Web Developer (React/Laravel)"]
};
