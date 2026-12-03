const asset = (path) => `${import.meta.env.BASE_URL}${path}`;

export const profile = {
  firstName: "Mohamed Elamine",
  lastName: "HADJ ALI",
  shortName: "Elamine.",
  location: "Lille, France",
  role: "Full-stack developer",
  headline: "M1 MIAGE student and full-stack developer (Spring Boot, Django, React). Looking for an internship this year.",
  intro:
    "I'm a first-year Master's student in MIAGE at Université de Lille. Before that, I did two years of preparatory classes and an engineering year in information systems at École Nationale Polytechnique d'Oran.",
  availability: "Looking for an internship this year",
  email: "hadjali.mohamed.elamine@gmail.com",
  github: "https://github.com/amiineee863",
  linkedin: "https://www.linkedin.com/in/mohamed-elamine-hadj-ali-a87a22268/",
  resume: asset("cv/CV-Mohamed-Elamine-Hadj-Ali.pdf"),
  photo: asset("me.jpg"),
};

export const education = [
  {
    period: "2026 — present",
    title: "Master 1 MIAGE",
    organization: "Université de Lille",
    detail: "Villeneuve-d'Ascq, France",
  },
  {
    period: "2025 — 2026",
    title: "Engineering cycle — Information Systems Engineering and Management",
    organization: "École Nationale Polytechnique d'Oran",
    detail: "Oran, Algeria",
  },
  {
    period: "2022 — 2024",
    title: "Preparatory classes",
    organization: "École Nationale Polytechnique d'Oran",
    detail: "Oran, Algeria",
  },
  {
    period: "2021 — 2022",
    title: "Baccalauréat — Maths Techniques",
    organization: "Mention Bien",
    detail: "Mostaganem, Algeria",
  },
];

export const experiences = [
  {
    period: "2 months",
    company: "EPM",
    companyFull: "Entreprise Portuaire de Mostaganem",
    role: "Full-stack development intern",
    description:
      "Designed and put into production a maintenance-management web application tracking equipment and interventions: requirements analysis, UML modelling, Django back end with role-based access control, Bootstrap interface and technical documentation. Containerised with Docker, CI/CD pipeline and deployment on a Linux server behind Nginx.",
    tags: ["Python", "Django", "RBAC", "Docker", "CI/CD", "Nginx"],
  },
  {
    period: "1 month",
    company: "BDL",
    companyFull: "Banque de Développement Local",
    role: "Development & database intern",
    description:
      "Developed an Odoo module for managing and tracking leave requests, and learned Oracle administration: users, privileges, backup and restore.",
    tags: ["Odoo", "Python", "Oracle"],
  },
  {
    period: "1 month",
    company: "Algérie Télécom",
    companyFull: "Algérie Télécom",
    role: "Networks & IT support intern",
    description:
      "Handled incidents and support requests with GLPI, and worked with network equipment and security best practices.",
    tags: ["GLPI", "Networking", "Security"],
  },
];

const repo = (name) => `https://github.com/amiineee863/${name}`;

export const projects = [
  {
    number: "01",
    name: "StaffUp",
    type: "Staffing platform for IT consulting firms",
    year: "2026",
    description:
      "Manages consultants, their skills, client missions and assignments, and recommends the best consultants for each mission.",
    points: [
      "Skill-based matching that scores consultants by required skills and level, and checks their availability",
      "AI analysis of mission descriptions with Spring AI and Ollama to extract required skills, with a keyword fallback",
      "Business rules for assignments (no overlaps, mission dates), staffing dashboard with bench and skill demand",
      "JWT authentication with roles, Flyway migrations, Testcontainers integration tests, GitHub Actions CI",
    ],
    stack: ["Java 21", "Spring Boot 4", "Spring AI", "PostgreSQL", "React", "TypeScript", "Docker"],
    links: [{ label: "GitHub", url: repo("StaffUp") }],
    demo: "https://staffup.onrender.com",
    image: asset("projects/staffup.png"),
    mark: "SU",
  },
  {
    number: "02",
    name: "FlowDesk",
    type: "IT service management platform",
    year: "2026",
    description:
      "A help-desk application where employees submit support requests and the IT team triages, assigns, tracks and resolves them.",
    points: [
      "Ticket workflow with validated status transitions, priorities and SLA due dates",
      "Role-based access control with editable permissions, applied without re-login",
      "Internal notes, time-tracked interventions, full audit trail and team dashboard",
      "36 integration tests on real PostgreSQL (Testcontainers), Docker and CI",
    ],
    stack: ["Java 21", "Spring Boot 4", "Spring Security", "PostgreSQL", "React", "TypeScript"],
    links: [
      { label: "Backend", url: repo("flowdesk-backend") },
      { label: "Frontend", url: repo("flowdesk-frontend") },
    ],
    image: asset("projects/flowdesk.png"),
    mark: "FD",
  },
  {
    number: "03",
    name: "StockPilot",
    type: "Inventory & purchasing platform",
    year: "2026",
    description:
      "Tracks products and stock across several warehouses, handles purchase orders from draft to delivery and predicts stockouts.",
    points: [
      "Transactional stock movements with row locking: stock can never go negative, even under concurrent requests",
      "Weighted average cost, purchase orders with partial deliveries",
      "Stockout forecast and reorder suggestions with pandas, turned into draft orders in one click",
      "CSV / Excel exports, 61 pytest tests, Docker and CI",
    ],
    stack: ["Python", "Django REST Framework", "pandas", "PostgreSQL", "React", "TypeScript"],
    links: [
      { label: "Backend", url: repo("stockpilot-backend") },
      { label: "Frontend", url: repo("stockpilot-frontend") },
    ],
    image: asset("projects/stockpilot.png"),
    mark: "SP",
  },
  {
    number: "04",
    name: "DocuMind",
    type: "AI document assistant (RAG)",
    year: "2026",
    description:
      "Ask questions about your PDFs and get answers grounded in your documents, with every statement linked to its source page.",
    points: [
      "RAG pipeline: PDF extraction and chunking, local embeddings, hybrid vector and full-text search with pgvector",
      "Answers from a free local model (Ollama) or from Claude, streamed with clickable citations",
      "Refuses to answer when the documents don't contain the information, per-user data isolation",
      "Evaluation set measuring retrieval and answer quality",
    ],
    stack: ["Python", "FastAPI", "pgvector", "LLM", "RAG", "React", "TypeScript"],
    links: [
      { label: "Backend", url: repo("documind-backend") },
      { label: "Frontend", url: repo("documind-frontend") },
    ],
    image: asset("projects/documind.png"),
    mark: "DM",
  },
];

export const skills = [
  { category: "Backend", items: ["Java", "Spring Boot", "Spring Security", "Python", "Django REST Framework", "FastAPI", "REST APIs", "JWT"] },
  { category: "Frontend", items: ["TypeScript", "JavaScript", "React", "Tailwind CSS", "HTML", "CSS"] },
  { category: "Data & AI", items: ["PostgreSQL", "pgvector", "MySQL", "Oracle", "SQL", "pandas", "RAG", "LLMs (Ollama, Claude)"] },
  { category: "Tools & practices", items: ["Docker", "Git / GitHub", "GitHub Actions", "Nginx", "JUnit", "pytest", "Testcontainers", "UML"] },
];

export const languages = ["Arabic (native)", "French (B2)", "English (C1)"];
