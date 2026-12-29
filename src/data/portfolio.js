const asset = (path) => `${import.meta.env.BASE_URL}${path}`;

export const profile = {
  firstName: "Mohamed Elamine",
  lastName: "HADJ ALI",
  shortName: "Elamine.",
  location: "Lille, France",
  role: { en: "Software engineer", fr: "Ingénieur logiciel" },
  headline: {
    en: "M1 MIAGE student and software engineer. I like turning real-life problems into applications people actually use. Available for a 3 to 6 month internship from February 2027.",
    fr: "Étudiant en M1 MIAGE et ingénieur logiciel. J'aime transformer des problèmes concrets en applications réellement utiles. Disponible pour un stage de 3 à 6 mois à partir de février 2027.",
  },
  intro: {
    en: "I'm a first-year Master's student in MIAGE at Université de Lille. Before that, I did two years of preparatory classes and an engineering year in information systems at École Nationale Polytechnique d'Oran.",
    fr: "Je suis étudiant en première année de Master MIAGE à l'Université de Lille. Auparavant, j'ai suivi deux années de classes préparatoires et une année du cycle ingénieur en systèmes d'information à l'École Nationale Polytechnique d'Oran.",
  },
  availability: { en: "Available for a 3 to 6 month internship from February 2027", fr: "Disponible pour un stage de 3 à 6 mois à partir de février 2027" },
  email: "hadjali.mohamed.elamine@gmail.com",
  github: "https://github.com/amiineee863",
  linkedin: "https://www.linkedin.com/in/mohamed-elamine-hadj-ali-a87a22268/",
  resume: asset("cv/CV-Mohamed-Elamine-Hadj-Ali.pdf"),
  photo: asset("me.jpg"),
};

export const education = [
  {
    period: { en: "2026 — present", fr: "2026 — aujourd'hui" },
    title: "Master 1 MIAGE",
    organization: "Université de Lille",
    detail: "Villeneuve-d'Ascq, France",
  },
  {
    period: "2025 — 2026",
    title: {
      en: "Engineering cycle — Information Systems Engineering and Management",
      fr: "Cycle ingénieur — Ingénierie et Management des Systèmes d'Information",
    },
    organization: "École Nationale Polytechnique d'Oran",
    detail: { en: "Oran, Algeria", fr: "Oran, Algérie" },
  },
  {
    period: "2022 — 2024",
    title: { en: "Preparatory classes", fr: "Classes préparatoires" },
    organization: "École Nationale Polytechnique d'Oran",
    detail: { en: "Oran, Algeria", fr: "Oran, Algérie" },
  },
  {
    period: "2021 — 2022",
    title: "Baccalauréat — Maths Techniques",
    organization: "Mention Bien",
    detail: { en: "Mostaganem, Algeria", fr: "Mostaganem, Algérie" },
  },
];

const mostaganem = { en: "Mostaganem, Algeria", fr: "Mostaganem, Algérie" };

export const experiences = [
  {
    period: { en: "Feb – Apr 2026", fr: "Févr. – avr. 2026" },
    location: mostaganem,
    company: "EPM",
    companyFull: "Entreprise Portuaire de Mostaganem",
    role: { en: "Full-stack development intern", fr: "Stagiaire en développement full-stack" },
    description: {
      en: "Designed and put into production a maintenance-management web application tracking equipment and interventions: requirements analysis, UML modelling, Django back end with role-based access control, Bootstrap interface and technical documentation. Containerised with Docker, CI/CD pipeline and deployment on a Linux server behind Nginx.",
      fr: "Conception et mise en production d'une application web de gestion de la maintenance assurant le suivi des équipements et des interventions : analyse des besoins, modélisation UML, back end Django avec contrôle d'accès par rôles, interface Bootstrap et documentation technique. Conteneurisation avec Docker, pipeline CI/CD et déploiement sur un serveur Linux derrière Nginx.",
    },
    tags: ["Python", "Django", "RBAC", "Docker", "CI/CD", "Nginx"],
  },
  {
    period: { en: "Apr – May 2025", fr: "Avr. – mai 2025" },
    location: mostaganem,
    company: "BDL",
    companyFull: "Banque de Développement Local",
    role: { en: "Development & database intern", fr: "Stagiaire en développement et bases de données" },
    description: {
      en: "Developed an Odoo module for managing and tracking leave requests, and learned Oracle administration: users, privileges, backup and restore.",
      fr: "Développement d'un module Odoo de gestion et de suivi des demandes de congé, et initiation à l'administration Oracle : utilisateurs, privilèges, sauvegarde et restauration.",
    },
    tags: ["Odoo", "Python", "Oracle"],
  },
  {
    period: { en: "Jan – Feb 2025", fr: "Janv. – févr. 2025" },
    location: mostaganem,
    company: "Algérie Télécom",
    companyFull: "Algérie Télécom",
    role: { en: "Networks & IT support intern", fr: "Stagiaire réseaux et support informatique" },
    description: {
      en: "Handled incidents and support requests with GLPI, and worked with network equipment and security best practices.",
      fr: "Traitement des incidents et des demandes de support avec GLPI, et travail sur les équipements réseau et les bonnes pratiques de sécurité.",
    },
    tags: ["GLPI", { en: "Networking", fr: "Réseaux" }, { en: "Security", fr: "Sécurité" }],
  },
];

const repo = (name) => `https://github.com/amiineee863/${name}`;

export const projects = [
  {
    number: "01",
    name: "StaffUp",
    type: { en: "Staffing platform for IT consulting firms", fr: "Plateforme de staffing pour ESN" },
    year: "2026",
    description: {
      en: "Manages consultants, their skills, client missions and assignments, and recommends the best consultants for each mission.",
      fr: "Gère les consultants, leurs compétences, les missions clients et les affectations, et recommande les meilleurs consultants pour chaque mission.",
    },
    points: {
      en: [
        "Skill-based matching that scores consultants by required skills and level, and checks their availability",
        "AI analysis of mission descriptions with Spring AI and Ollama to extract required skills, with a keyword fallback",
        "Business rules for assignments (no overlaps, mission dates), staffing dashboard with bench and skill demand",
        "JWT authentication with roles, Flyway migrations, Testcontainers integration tests, GitHub Actions CI",
      ],
      fr: [
        "Matching par compétences qui note les consultants selon les compétences et le niveau requis, et vérifie leur disponibilité",
        "Analyse IA des descriptions de mission avec Spring AI et Ollama pour extraire les compétences requises, avec repli par mots-clés",
        "Règles métier pour les affectations (pas de chevauchement, dates de mission), tableau de bord de staffing avec intercontrat et demande par compétence",
        "Authentification JWT avec rôles, migrations Flyway, tests d'intégration Testcontainers, CI GitHub Actions",
      ],
    },
    stack: ["Java 21", "Spring Boot 4", "Spring AI", "PostgreSQL", "React", "TypeScript", "Docker"],
    links: [{ label: "GitHub", url: repo("StaffUp") }],
    demo: "https://staffup.onrender.com",
    image: asset("projects/staffup.png"),
    mark: "SU",
  },
  {
    number: "02",
    name: "StageTracker",
    type: { en: "Internship search tracker", fr: "Suivi de recherche de stage" },
    year: "2026",
    description: {
      en: "An app I built for my own internship search: every morning it fetches offers from the France Travail API, scores them against my skills, and I track each application until I get an answer.",
      fr: "Une appli que j'ai créée pour ma propre recherche de stage : chaque matin elle récupère les offres de l'API France Travail, les note selon mes compétences, et je suis chaque candidature jusqu'à la réponse.",
    },
    points: {
      en: [
        "Daily job calling the France Travail API (OAuth2), duplicates removed by a database constraint, and a 0–100 score that can be explained",
        "Kanban board that only accepts valid status changes, with full history and follow-up reminders",
        "Two simultaneous moves of the same card can't overwrite each other, tested with concurrent requests",
        "Dashboard and CSV export for Power BI, 72 tests (Vitest, Testcontainers), Docker and CI",
      ],
      fr: [
        "Job quotidien qui interroge l'API France Travail (OAuth2), doublons supprimés par une contrainte en base, et un score de 0 à 100 explicable",
        "Tableau Kanban qui n'accepte que les changements de statut valides, avec historique complet et rappels de relance",
        "Deux déplacements simultanés de la même carte ne peuvent pas s'écraser, testé avec des requêtes concurrentes",
        "Tableau de bord et export CSV pour Power BI, 72 tests (Vitest, Testcontainers), Docker et CI",
      ],
    },
    stack: ["Node.js", "NestJS", "TypeScript", "PostgreSQL", "Vue 3", "Docker"],
    links: [{ label: "GitHub", url: repo("stage-tracker") }],
    image: asset("projects/stage-tracker.png"),
    imageAlt: { en: "Kanban board of internship applications", fr: "Tableau Kanban des candidatures de stage" },
    mark: "ST",
  },
  {
    number: "03",
    name: "Mini Payment Engine",
    type: { en: "Payment engine (REST API)", fr: "Moteur de paiement (API REST)" },
    year: "2026",
    description: {
      en: "A small payment engine that creates, authorizes, captures, cancels and refunds payments, built to practise software design on a subject where mistakes are costly.",
      fr: "Un petit moteur de paiement qui crée, autorise, capture, annule et rembourse des paiements, pour pratiquer la conception logicielle sur un sujet où les erreurs coûtent cher.",
    },
    points: {
      en: [
        "Hexagonal architecture with a plain Java domain, enforced by ArchUnit tests",
        "State, Strategy, Chain of Responsibility, Adapter and Observer, each solving a real need explained in the README",
        "Idempotent requests and row locking: no double capture or excess refund, tested with simultaneous requests",
        "Test-driven development visible in the Git history, 70 tests (JUnit 5, Testcontainers) and CI",
      ],
      fr: [
        "Architecture hexagonale avec un domaine en Java pur, vérifiée par des tests ArchUnit",
        "State, Strategy, Chain of Responsibility, Adapter et Observer, chacun répondant à un vrai besoin expliqué dans le README",
        "Requêtes idempotentes et verrouillage de lignes : ni double capture ni remboursement excessif, testé avec des requêtes simultanées",
        "Développement piloté par les tests visible dans l'historique Git, 70 tests (JUnit 5, Testcontainers) et CI",
      ],
    },
    stack: ["Java 21", "Spring Boot 4", "PostgreSQL", "JUnit 5", "ArchUnit", "Testcontainers"],
    links: [{ label: "GitHub", url: repo("mini-payment-engine") }],
    image: asset("projects/mini-payment-engine.png"),
    imageAlt: { en: "State diagram of a payment", fr: "Diagramme d'états d'un paiement" },
    mark: "MP",
  },
  {
    number: "04",
    name: "FlowDesk",
    type: { en: "IT service management platform", fr: "Plateforme de gestion des services informatiques" },
    year: "2026",
    description: {
      en: "A help-desk application where employees submit support requests and the IT team triages, assigns, tracks and resolves them.",
      fr: "Une application de help desk où les employés soumettent leurs demandes de support et où l'équipe informatique les trie, les assigne, les suit et les résout.",
    },
    points: {
      en: [
        "Ticket workflow with validated status transitions, priorities and SLA due dates",
        "Role-based access control with editable permissions, applied without re-login",
        "Internal notes, time-tracked interventions, full audit trail and team dashboard",
        "36 integration tests on real PostgreSQL (Testcontainers), Docker and CI",
      ],
      fr: [
        "Workflow de tickets avec transitions de statut validées, priorités et échéances SLA",
        "Contrôle d'accès par rôles avec permissions modifiables, appliquées sans reconnexion",
        "Notes internes, interventions avec suivi du temps, historique d'audit complet et tableau de bord d'équipe",
        "36 tests d'intégration sur un vrai PostgreSQL (Testcontainers), Docker et CI",
      ],
    },
    stack: ["Java 21", "Spring Boot 4", "Spring Security", "PostgreSQL", "React", "TypeScript"],
    links: [
      { label: "Backend", url: repo("flowdesk-backend") },
      { label: "Frontend", url: repo("flowdesk-frontend") },
    ],
    image: asset("projects/flowdesk.png"),
    mark: "FD",
  },
  {
    number: "05",
    name: "StockPilot",
    type: { en: "Inventory & purchasing platform", fr: "Plateforme de gestion des stocks et des achats" },
    year: "2026",
    description: {
      en: "Tracks products and stock across several warehouses, handles purchase orders from draft to delivery and predicts stockouts.",
      fr: "Suit les produits et les stocks sur plusieurs entrepôts, gère les bons de commande du brouillon à la livraison et prévoit les ruptures de stock.",
    },
    points: {
      en: [
        "Transactional stock movements with row locking: stock can never go negative, even under concurrent requests",
        "Weighted average cost, purchase orders with partial deliveries",
        "Stockout forecast and reorder suggestions with pandas, turned into draft orders in one click",
        "CSV / Excel exports, 61 pytest tests, Docker and CI",
      ],
      fr: [
        "Mouvements de stock transactionnels avec verrouillage de lignes : le stock ne peut jamais devenir négatif, même avec des requêtes concurrentes",
        "Coût moyen pondéré, bons de commande avec livraisons partielles",
        "Prévision des ruptures et suggestions de réapprovisionnement avec pandas, transformées en commandes brouillon en un clic",
        "Exports CSV / Excel, 61 tests pytest, Docker et CI",
      ],
    },
    stack: ["Python", "Django REST Framework", "pandas", "PostgreSQL", "React", "TypeScript"],
    links: [
      { label: "Backend", url: repo("stockpilot-backend") },
      { label: "Frontend", url: repo("stockpilot-frontend") },
    ],
    image: asset("projects/stockpilot.png"),
    mark: "SP",
  },
  {
    number: "06",
    name: "DocuMind",
    type: { en: "AI document assistant (RAG)", fr: "Assistant documentaire IA (RAG)" },
    year: "2026",
    description: {
      en: "Ask questions about your PDFs and get answers grounded in your documents, with every statement linked to its source page.",
      fr: "Posez des questions sur vos PDF et obtenez des réponses fondées sur vos documents, chaque affirmation étant reliée à sa page source.",
    },
    points: {
      en: [
        "RAG pipeline: PDF extraction and chunking, local embeddings, hybrid vector and full-text search with pgvector",
        "Answers from a free local model (Ollama) or from Claude, streamed with clickable citations",
        "Refuses to answer when the documents don't contain the information, per-user data isolation",
        "Evaluation set measuring retrieval and answer quality",
      ],
      fr: [
        "Pipeline RAG : extraction et découpage des PDF, embeddings locaux, recherche hybride vectorielle et plein texte avec pgvector",
        "Réponses d'un modèle local gratuit (Ollama) ou de Claude, diffusées en streaming avec des citations cliquables",
        "Refuse de répondre quand les documents ne contiennent pas l'information, isolation des données par utilisateur",
        "Jeu d'évaluation mesurant la qualité de la recherche et des réponses",
      ],
    },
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
  { category: "Backend", items: ["Java", "Spring Boot", "Spring Security", "Node.js", "NestJS", "Python", "Django REST Framework", "FastAPI", "REST APIs", "JWT"] },
  { category: "Frontend", items: ["TypeScript", "JavaScript", "React", "Vue.js", "Tailwind CSS", "HTML", "CSS"] },
  { category: { en: "Data & AI", fr: "Données & IA" }, items: ["PostgreSQL", "pgvector", "MySQL", "Oracle", "SQL", "pandas", "Power BI", "RAG", "LLMs (Ollama, Claude)"] },
  { category: { en: "Tools & practices", fr: "Outils & pratiques" }, items: ["Docker", "Git / GitHub", "GitHub Actions", "Nginx", "JUnit", "pytest", "Testcontainers", "UML"] },
];

export const languages = [
  { en: "Arabic (native)", fr: "Arabe (langue maternelle)" },
  { en: "French (C1)", fr: "Français (C1)" },
  { en: "English (C1)", fr: "Anglais (C1)" },
];

export const interests = [
  { en: "Football", fr: "Football" },
  { en: "Anime", fr: "Anime" },
  { en: "Chess", fr: "Échecs" },
  { en: "Swimming", fr: "Natation" },
];
