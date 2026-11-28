// Verified portfolio data for Praveen P — Cloud & Full Stack Engineer

export const personalInfo = {
  name: "Praveen P",
  title: "Full Stack Developer · Cloud Specialist",
  headline: "Designing, building, and deploying scalable web applications, backend systems, and cloud-powered architectures.",
  tagline: "Full Stack Developer with hands-on experience in scalable web applications, RESTful APIs, serverless architecture, secure authentication, and modern cloud technologies.",
  location: "Bengaluru, Karnataka, India",
  statusLine: "REACT.JS · NEXT.JS · NODE.JS · JAVA · AWS · POSTGRESQL · MONGODB",
  email: "mr5praveen55@gmail.com",
  phone: "+91 63628 27581",
  resumePdf: "/PraveenP_resume.pdf",
  socials: {
    github: "https://github.com/Praveen-C05",
    linkedin: "https://linkedin.com/in/mr5praveen",
    portfolio: "https://praveen-p.vercel.app",
    researchGate: "https://www.researchgate.net",
  },
};

export const skillsCategories = [
  {
    category: "Languages",
    description: "Core languages used for enterprise software, backend services, and algorithms.",
    items: [
      { name: "JavaScript", level: "Core", use: "Modern asynchronous ES6+ workflows, promises, DOM interfaces, and full-stack integration." },
      { name: "TypeScript", level: "Core", use: "Type-safe full-stack application development, interfaces, generics, and strict compile-time safety." },
      { name: "Java", level: "Proficient", use: "Object-oriented design patterns, enterprise backend architectures, and data structures." },
      { name: "C", level: "Academic", use: "Low-level memory management, pointers, algorithm benchmarking, and foundational systems programming." },
      { name: "PHP", level: "Working Knowledge", use: "Server-side scripting, dynamic templates, session handling, and MySQL database connectors." },
      { name: "SQL", level: "Proficient", use: "Complex queries, joins, indexes, subqueries, ACID transactions, and relational schema normalization." },
    ],
  },
  {
    category: "Frontend & Backend",
    description: "Server-side runtimes, microservices, and modern web application frameworks.",
    items: [
      { name: "React", level: "Core", use: "Component state lifecycles, hooks, responsive viewports, and high-performance client rendering." },
      { name: "Next.js", level: "Core", use: "Server-side rendering (SSR), static site generation (SSG), app router, and full-stack web platforms." },
      { name: "Node.js", level: "Core", use: "Asynchronous runtime for high-throughput APIs, streaming, and serverless compute microservices." },
      { name: "Express", level: "Core", use: "REST API route orchestration, middleware pipelines, JWT verification, and payload validation." },
      { name: "Tailwind CSS", level: "Core", use: "Utility-first modern styling, responsive viewports, custom themes, and glassmorphic UI systems." },
      { name: "Payload CMS", level: "Core", use: "Headless CMS configuration, automated REST/GraphQL endpoints, and dynamic content modeling." },
      { name: "Spring Boot", level: "Working Knowledge", use: "Enterprise dependency injection, REST controllers, and microservice boilerplate architecture." },
      { name: "Spring MVC", level: "Working Knowledge", use: "Model-View-Controller enterprise architecture, routing, and backend request dispatching." },
      { name: "REST APIs", level: "Core", use: "HTTP idempotent endpoint design, status code standards, CORS management, and JSON contracts." },
    ],
  },
  {
    category: "Cloud & Infrastructure",
    description: "Serverless cloud execution, managed storage, and scalable security gateways.",
    items: [
      { name: "AWS Lambda", level: "Core", use: "Event-driven serverless functions delivering sub-100ms API endpoints without server maintenance." },
      { name: "Amazon S3", level: "Core", use: "Encrypted static asset hosting, pre-signed upload URLs, and scalable object storage." },
      { name: "Amazon API Gateway", level: "Core", use: "Route management, custom authorizers, rate limiting, and serverless API integration." },
      { name: "AWS EC2", level: "Proficient", use: "Linux virtual server provisioning, security groups, SSH key pairs, and production web deployment." },
      { name: "Serverless", level: "Core", use: "Cloud-native event-driven architectures with zero idle capacity overhead and auto-scaling." },
    ],
  },
  {
    category: "Databases",
    description: "Document stores, relational databases, ORM architectures, and serverless NoSQL engines.",
    items: [
      { name: "PostgreSQL", level: "Core", use: "Relational database modeling, complex analytical queries, indexing, and transactional integrity." },
      { name: "Prisma ORM", level: "Core", use: "Type-safe database client, schema migrations, automated model relationships, and query optimization." },
      { name: "MongoDB", level: "Core", use: "Mongoose schema design, document aggregation pipelines, indexing, and multi-tenant persistence." },
      { name: "Amazon DynamoDB", level: "Core", use: "Single-table design patterns, partition keys, GSIs, and sub-10ms key-value queries at scale." },
      { name: "MySQL", level: "Proficient", use: "3NF relational schema design, foreign key constraints, indexing, and transaction management." },
    ],
  },
  {
    category: "Tools & Concepts",
    description: "Development tooling, monorepo architecture, project tracking, security, and algorithms.",
    items: [
      { name: "Git", level: "Core", use: "Version control, branching strategies, and repository management." },
      { name: "GitHub", level: "Core", use: "Pull request workflows, collaborative code reviews, and project hosting." },
      { name: "Postman", level: "Core", use: "API testing, endpoint contract verification, mock servers, and automated test collections." },
      { name: "Turborepo & pnpm", level: "Proficient", use: "Monorepo workspace orchestration, cached build pipelines, and fast package dependency management." },
      { name: "Jira", level: "Proficient", use: "Agile sprint tracking, task estimations, backlog grooming, and issue reporting." },
      { name: "JWT & RBAC", level: "Core", use: "Stateless authentication tokens, role-based access control, and secure route protection." },
      { name: "SaaS Architecture", level: "Core", use: "Multi-tenant tenant isolation, scalable database models, and subscription service design." },
      { name: "DSA", level: "Proficient", use: "Data structures, algorithms, arrays, linked lists, trees, graphs, and complexity optimization." },
    ],
  },
];

export const featuredProjects = [
  {
    id: "monarc-erp",
    title: "MONARC ERP",
    category: "FULL STACK · SAAS · CAPSTONE",
    badge: "Featured Capstone",
    headline: "Multi-tenant institutional ERP built using MERN and AWS.",
    description:
      "A full-fledged multi-tenant institutional ERP platform engineered with the MERN stack and AWS cloud hosting. Designed for 1,000+ users capacity with isolated tenant data schemas, high-reliability connection pools, and comprehensive administrative workflows.",
    contribution:
      "Architected the multi-tenant data schemas, implemented secure role-based access control (RBAC), built responsive administrative dashboards in React, and configured cloud deployment pipelines on AWS EC2 and Amazon S3.",
    technicalApproach:
      "Separated tenant contexts using MongoDB collections with scoped query middleware. Implemented stateless JWT session tokens verified against role permission tables. Deployed the backend on an AWS EC2 instance backed by an S3 bucket for document storage.",
    tags: ["React", "Node.js", "MongoDB", "AWS", "Express"],
    image: "/projects/monarc.svg",
    demoUrl: "https://6th-monarc.vercel.app/",
    githubUrl: "https://github.com/Praveen-C05/6sem_project",
    metrics: [
      "Designed for 1,000+ users capacity",
      "Multi-tenant institutional workflows",
      "MongoDB aggregation pipelines",
      "AWS EC2 & S3 production deployment",
    ],
  },
  {
    id: "luna-health",
    title: "LUNA Health System",
    category: "BACKEND · HEALTHCARE · SERVERLESS",
    badge: "Cloud & APIs",
    headline: "Healthcare backend APIs and secure cloud workflows.",
    description:
      "Cloud-native backend healthcare platform providing high-throughput RESTful APIs, patient record workflows, and sub-10ms key-value queries built with AWS serverless architecture and DynamoDB.",
    contribution:
      "Built and deployed 15+ production RESTful endpoints using AWS Lambda and API Gateway, implemented sub-10ms DynamoDB single-table queries, and configured secure patient record storage on Amazon S3 with pre-signed URLs.",
    technicalApproach:
      "Implemented single-table DynamoDB data models with composite partition/sort keys, integrated AWS S3 pre-signed upload URLs for medical records, and enforced strict JWT + RBAC security policies.",
    tags: ["Node.js", "AWS Lambda", "DynamoDB", "Amazon S3", "Express"],
    image: "/projects/luna.png",
    demoUrl: "https://praveen-p.vercel.app/#",
    githubUrl: "https://github.com/Praveen-C05",
    metrics: [
      "15+ production REST APIs deployed",
      "Sub-10ms DynamoDB query latency",
      "S3 pre-signed secure medical doc transfers",
      "Stateless JWT + RBAC authorization",
    ],
  },
  {
    id: "road-safety",
    title: "Road Safety Monitoring System",
    category: "IOT · TELEMETRY · CLOUD",
    badge: "Embedded Telemetry",
    headline: "Hardware-based safety monitoring with live sensor and GPS telemetry.",
    description:
      "Embedded IoT hardware safety monitoring system combining Arduino and ESP32 microcontrollers with real-time kinetic vibration sensing and cloud telemetry streaming for accident detection and rapid dispatch.",
    contribution:
      "Configured dual Arduino & ESP32 telemetry nodes with calibrated accelerometer and vibration detection, integrated live GPS spatial coordinates streaming to ThingSpeak cloud for instantaneous incident dispatch.",
    technicalApproach:
      "Dual-core ESP32 reading analog accelerometer vectors, triggering emergency thresholds, and publishing live telemetry packets to ThingSpeak REST endpoints via cellular Wi-Fi bridge.",
    tags: ["ESP32", "Arduino", "GPS", "ThingSpeak", "C/C++"],
    image: "/projects/banner.png",
    demoUrl: "https://github.com/Praveen-C05",
    githubUrl: "https://github.com/Praveen-C05",
    metrics: [
      "Real-time kinetic vibration sensing",
      "Live GPS telemetry coordinates",
      "ThingSpeak cloud ingestion stream",
      "Sub-second emergency threshold alerts",
    ],
  },
  {
    id: "cmrvibewaves",
    title: "CmrVibeWaves Broadcasting Portal",
    category: "WEB APPLICATION · DATABASE",
    badge: "Media Portal",
    headline: "Dynamic campus broadcasting platform with optimized relational scheduling.",
    description:
      "A dynamic broadcasting and media schedule platform developed using HTML, CSS, JavaScript, PHP, and MySQL for live programming and audio broadcast management.",
    contribution:
      "Built database tables with optimized indexes for fast multi-field schedule queries, implemented dynamic schedule filters with vanilla JavaScript, and created administrative CRUD forms for broadcast lineup management.",
    technicalApproach:
      "Created indexed relational tables in MySQL to handle rapid search queries across programs, hosts, and timestamps. Built a browser-inspired interface with responsive media playback controls and minimal layout shift.",
    tags: ["PHP", "MySQL", "JavaScript", "HTML/CSS", "SQL Optimization"],
    image: "/projects/cmrwave.png",
    demoUrl: "https://github.com/Praveen-C05/Dynamic-webPage",
    githubUrl: "https://github.com/Praveen-C05/Dynamic-webPage",
    metrics: [
      "Optimized search across schedule datasets",
      "Normalized MySQL relational schema",
      "Low-latency streaming playback UI",
      "Campus community broadcast management",
    ],
  },
  {
    id: "react-movie-app",
    title: "React Movie App",
    category: "FRONTEND · APPWRITE BACKEND",
    badge: "React App",
    headline: "Movie discovery platform with TMDB API search debouncing and Appwrite backend sync.",
    description:
      "Reactive movie discovery application integrating TMDB API endpoints with dynamic search debouncing and Appwrite cloud database persistence for tracking trending titles.",
    contribution:
      "Built reactive search interfaces with debounced asynchronous API fetches, integrated Appwrite cloud database for real-time trending tracking, and configured secure client-side environment secrets.",
    technicalApproach:
      "Integrated TMDB REST endpoints using Axios with search input debouncing. Leveraged Appwrite BaaS for storing dynamic user search counts and metrics, rendered via modular Tailwind-styled React components.",
    tags: ["React", "Appwrite", "TMDB API", "Axios", "Tailwind CSS"],
    image: "/projects/react-movie.png",
    demoUrl: "https://github.com/Praveen-C05/react",
    githubUrl: "https://github.com/Praveen-C05/react",
    metrics: [
      "Debounced asynchronous TMDB API engine",
      "Appwrite cloud database trending metrics",
      "Environment-secure API token management",
      "Responsive card grid with rating telemetry",
    ],
  },
  {
    id: "railway-reservation",
    title: "Railway Reservation System",
    category: "DATABASE DESIGN · SQL ENGINE",
    badge: "Database Architecture",
    headline: "Relational database system for managing train reservations built using MySQL with 3NF normalization.",
    description:
      "Comprehensive relational database management system modeling passenger ticketing, train schedules, route intermediate stations, and seat allocation with full ACID transaction guarantees.",
    contribution:
      "Constructed comprehensive Entity-Relationship (ER) models, applied rigorous 3NF normalization to eliminate data redundancies, and wrote complex SQL queries with stored procedures and transactions.",
    technicalApproach:
      "Engineered foreign key integrity constraints and transactional isolation locks for concurrent seat reservations. Designed optimized indexes for passenger lookups, schedule matching, and ticket status retrieval.",
    tags: ["MySQL", "Database Design", "SQL", "3NF Normalization", "ER Modeling"],
    image: "/projects/railway_er_diagram.png",
    demoUrl: "https://github.com/Praveen-C05/railway-reservation-DBMS.git",
    githubUrl: "https://github.com/Praveen-C05/railway-reservation-DBMS.git",
    metrics: [
      "Comprehensive 3NF normalized schema",
      "ACID transaction integrity for bookings",
      "Complex multi-table SQL JOIN queries",
      "Detailed ER entity-relationship design",
    ],
  },
  {
    id: "github-profile-portfolio",
    title: "GitHub Developer Hub & Repositories",
    category: "OPEN SOURCE · ARCHITECTURE",
    badge: "Developer Hub",
    headline: "Curated open-source repositories, developer workflows, and cloud architectural patterns.",
    description:
      "Centralized developer hub and open-source GitHub portfolio showcasing full-stack systems, cloud architectures, REST APIs, and collaborative engineering workflows.",
    contribution:
      "Maintains active repositories with clean Git commit conventions, modular documentation, architecture diagrams, and automated deployment pipelines across Vercel and AWS.",
    technicalApproach:
      "Engineered responsive modern interfaces, continuous integration (CI) workflows, and documented technical setups for microservices, IoT telemetry, and relational schema implementations.",
    tags: ["GitHub", "Git", "Open Source", "CI/CD", "Portfolio"],
    image: "/projects/github.png",
    demoUrl: "https://github.com/Praveen-C05",
    githubUrl: "https://github.com/Praveen-C05",
    metrics: [
      "Active open-source repositories",
      "Continuous deployment via Vercel Edge",
      "Production-grade documentation & diagrams",
      "Curated telemetry & release tags",
    ],
  },
];

export const experienceData = [
  {
    company: "Shrestha Cloud Solutions Pvt. Ltd.",
    role: "Intern – Full Stack Developer",
    period: "01 July 2026 – 30 November 2026",
    status: "Completed",
    location: "Bengaluru, Karnataka, India",
    overview:
      "Contributed to four major production platforms across the company portfolio: Incrito Web, Incrito Hire, Incrito Academy, and Incrito Platform, developing dynamic CMS-driven interfaces, robust backend APIs, and multi-service workflows.",
    deliverables: [
      "Incrito Web: Dynamic website development, CMS-driven pages, reusable React components, interactive carousels, masterclass & career exploration modules.",
      "Incrito Hire: Employer job management, candidate application pipelines, offer management, PDF generation, interview scheduling, and onboarding workflows.",
      "Incrito Academy: Circle Community, announcements, polls, reactions, leaderboard, quizzes, assessments, and student dashboard improvements.",
      "Incrito Platform: Candidate profile dashboard, profile strength gauge, onboarding workflows, profile management, job browsing, and application features.",
    ],
    technologies: [
      "React.js",
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "Payload CMS",
      "MongoDB",
      "PostgreSQL",
      "Prisma ORM",
      "Tailwind CSS",
      "Turborepo",
      "REST APIs",
    ],
  },
  {
    company: "Pytheos Health Systems",
    role: "Backend Developer Intern",
    period: "June 2025 – August 2025",
    status: "Completed",
    location: "Bengaluru, Karnataka, India",
    overview:
      "Engineered serverless backend architectures, RESTful APIs, and secure cloud storage workflows for healthcare technology platforms.",
    deliverables: [
      "Developed 15+ serverless REST APIs using AWS Lambda and API Gateway.",
      "Optimized query execution and secondary index lookups across DynamoDB and MongoDB.",
      "Implemented stateless JWT authentication and Role-Based Access Control (RBAC).",
      "Integrated Amazon S3 workflows with pre-signed URLs for secure document upload and retrieval.",
    ],
    technologies: ["Node.js", "AWS Lambda", "API Gateway", "DynamoDB", "Amazon S3", "JWT", "RBAC"],
  },
];

export const educationData = {
  degree: "Bachelor of Computer Applications (BCA)",
  specialization: "Cloud Computing Specialization",
  institution: "CMR University, Bengaluru",
  location: "Bengaluru, Karnataka, India",
  period: "June 2023 – May 2026",
  cgpa: "8.1 CGPA",
  achievements: [
    {
      title: "1st Place — Inter-College Fest",
      organization: "CMR University",
      badge: "1st Place",
      detail: "Awarded top honor for technical excellence and competitive software project implementation.",
    },
    {
      title: "3rd Place — Technology Fusion Exhibition",
      organization: "CMR University",
      badge: "3rd Place",
      detail: "Recognized for presenting innovative cloud-enabled and hardware-integrated project prototypes.",
    },
  ],
  certifications: [
    {
      title: "NPTEL — Cloud Computing, Elite",
      issuer: "NPTEL / IIT",
      type: "Elite Grade Certification",
      detail: "Rigorous certification covering cloud virtualization, distributed architectures, and resource scheduling.",
    },
    {
      title: "IBM — Cybersecurity Fundamentals",
      issuer: "IBM",
      type: "Professional Certification",
      detail: "Coursework in defensive security, threat mitigation, encryption protocols, and network boundaries.",
    },
    {
      title: "IBM — Web Development Fundamentals",
      issuer: "IBM",
      type: "Professional Certification",
      detail: "Coursework covering modern web development architectures, client-server models, and full-stack design.",
    },
  ],
};
