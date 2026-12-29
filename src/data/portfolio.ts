export type CaseVisualKind = "meshlink" | "lyfelens" | "gait" | "batman";
export type ArsenalIconKind =
  | "languages"
  | "backend"
  | "vision"
  | "infra"
  | "tools";

export interface CaseFile {
  id: string;
  caseNumber: string;
  evidenceTag: string;
  title: string;
  subtitle: string;
  status: string;
  visualKind: CaseVisualKind;
  problem: string;
  built: string;
  contribution: string;
  stack: string[];
  details: string[];
  scopeNote: string;
  githubUrl?: string;
  demoUrl?: string;
}

export interface ArsenalModule {
  id: string;
  code: string;
  title: string;
  icon: ArsenalIconKind;
  description: string;
  items: string[];
}

export interface FieldRecord {
  id: string;
  code: string;
  timeframe: string;
  statusTag: string;
  role: string;
  organization: string;
  context?: string;
  summary: string;
  highlights: string[];
}

export interface IntelligenceDoc {
  id: string;
  fileCode: string;
  classification: string;
  domain: string;
  domainsCovered: string[];
  anchorProject: string;
  summary: string;
  methodology: string[];
}

export const SITE_METADATA = {
  brandLabel: "GOTHAM TERMINAL",
  dossierTag: "THE ENGINEER'S CHRONICLE",
  title: "Sahil Mishra — Gotham Terminal // The Engineer's Chronicle",
  description:
    "Engineering dossier of Sahil Mishra — Computer Science (Cyber Physical Systems) student at VIT Chennai focused on backend engineering, applied AI/ML, and computer vision.",
} as const;

export const NAV_ITEMS = [
  { id: "origin", act: "ACT 01", label: "Origin" },
  { id: "arsenal", act: "ACT 02", label: "Arsenal" },
  { id: "case-files", act: "ACT 03", label: "Case Files" },
  { id: "experience", act: "ACT 04", label: "Field Records" },
  { id: "intelligence", act: "ACT 05", label: "Intelligence" },
  { id: "contact", act: "ACT 06", label: "Contact" },
] as const;

export const ORIGIN_DATA = {
  actCode: "ACT 01 // THE ORIGIN & IDENTITY",
  dossierId: "SUBJECT // SM-VIT-2028",
  name: "SAHIL MISHRA",
  tagline: "The mind behind the machine.",
  supportingLine:
    "Computer Science | Applied AI/ML | Backend Engineering | Computer Vision",
  introduction:
    "Computer Science and Engineering (Cyber Physical Systems) student focused on backend engineering, applied AI/ML, and computer vision. Experienced in Python ML pipelines and full-stack applications; currently building backend infrastructure for a hybrid communication platform.",
  discipline: "Backend Engineering & Applied Systems",
  interests: [
    "Applied AI/ML",
    "Computer Vision",
    "Backend Architecture",
    "Offline-First Communication",
  ],
  academic: {
    institution: "Vellore Institute of Technology, Chennai",
    degree: "B.Tech, Computer Science and Engineering (Cyber Physical Systems)",
    period: "2024–2028",
  },
  resumeUrl: "/Sahil_Mishra_Resume.pdf",
} as const;

export const ARSENAL_MODULES: ArsenalModule[] = [
  {
    id: "languages",
    code: "MODULE // 01",
    title: "Programming Languages",
    icon: "languages",
    description:
      "Core languages for backend services, ML scripting, algorithms, and relational querying.",
    items: ["Java", "Python", "C++", "JavaScript", "SQL"],
  },
  {
    id: "backend-web",
    code: "MODULE // 02",
    title: "Backend & Web Engineering",
    icon: "backend",
    description:
      "Service architecture, REST APIs, and responsive full-stack application interfaces.",
    items: ["Spring Boot", "FastAPI", "Flask", "React", "REST APIs"],
  },
  {
    id: "aiml-vision",
    code: "MODULE // 03",
    title: "AI/ML & Computer Vision",
    icon: "vision",
    description:
      "Pose estimation, multi-object tracking, feature engineering, and predictive pipelines.",
    items: [
      "scikit-learn",
      "TensorFlow.js",
      "OpenCV",
      "MoveNet",
      "YOLOv8",
      "DeepSORT",
    ],
  },
  {
    id: "databases-infra",
    code: "MODULE // 04",
    title: "Databases & Infrastructure",
    icon: "infra",
    description:
      "Relational & document persistence, schema migrations, and containerized environments.",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Docker", "Flyway", "Linux"],
  },
  {
    id: "developer-tools",
    code: "MODULE // 05",
    title: "Developer Tools",
    icon: "tools",
    description:
      "Version-controlled workflows, automated Python test suites, and JVM packaging.",
    items: ["Git/GitHub", "pytest", "Maven"],
  },
];

export const CASE_FILES: CaseFile[] = [
  {
    id: "meshlink",
    caseNumber: "CASE // 01",
    evidenceTag: "EVIDENCE // ML-01",
    title: "MeshLink / OfflineMesh",
    subtitle: "Hybrid Communication Platform",
    status: "Backend Foundation // In Development",
    visualKind: "meshlink",
    problem:
      "Designing reliable communication architecture for scenarios spanning connected online networks and local/offline environments.",
    built:
      "Architected the initial Spring Boot service layout, PostgreSQL schema migration foundation, and Docker Compose runtime.",
    contribution:
      "Set up the backend project structure, Flyway migrations, containerized PostgreSQL infrastructure, and Maven build packaging.",
    stack: ["Java 17", "Spring Boot", "PostgreSQL", "Flyway", "Docker"],
    details: [
      "Set up the backend project structure and database migration foundation.",
      "Configured PostgreSQL and Docker Compose infrastructure.",
      "Packaged the Spring Boot application with Maven.",
    ],
    scopeNote:
      "Active backend foundation work covering service structure, schema migrations, and containerized database infrastructure; end-to-end offline mesh transport remains a future milestone.",
  },
  {
    id: "lyfelens",
    caseNumber: "CASE // 02",
    evidenceTag: "EVIDENCE // LL-02",
    title: "LyfeLens",
    subtitle: "AI + AR Emergency Response",
    status: "Prototype",
    visualKind: "lyfelens",
    problem:
      "Providing immediate visual and audio guidance during time-critical first-aid emergencies before responders arrive.",
    built:
      "Designed a dual-path mobile prototype pairing client-side MoveNet pose estimation with Groq Vision API scene analysis.",
    contribution:
      "Prototyped detection flows for cardiac arrest, burns, and cuts while exploring AR overlays and voice-led CPR rhythm pacing.",
    stack: ["React Native", "TensorFlow.js", "MoveNet", "Groq Vision API"],
    details: [
      "Designed a dual-path pipeline combining pose estimation and vision-model analysis for real-time emergency assistance.",
      "Prototyped detection flows for cardiac arrest, burns, and cuts.",
      "Explored AR guidance and voice-led CPR rhythm support.",
    ],
    scopeNote:
      "Early-stage prototype exploring dual-path pose and vision workflows; not clinically validated or deployed as a medical device.",
  },
  {
    id: "gait-threat-assessment",
    caseNumber: "CASE // 03",
    evidenceTag: "EVIDENCE // GT-03",
    title: "Gait-Aware Threat Assessment",
    subtitle: "VIT Summer Research Internship Programme (SRIP)",
    status: "Research // In Progress",
    visualKind: "gait",
    problem:
      "Detecting suspicious posture and behavioral trajectories across continuous CCTV video streams.",
    built:
      "Developing a multi-stage vision research pipeline combining person detection, tracking, pose extraction, and sequence modeling.",
    contribution:
      "Researching YOLOv8 + DeepSORT tracking with pose extraction and exploring temporal activity recognition via CNN-LSTM.",
    stack: ["Python", "YOLOv8", "DeepSORT", "Pose Estimation", "CNN-LSTM"],
    details: [
      "Building a computer-vision research pipeline for person tracking, pose extraction, activity recognition, and threat scoring from CCTV footage.",
      "Researching a pipeline for person tracking and pose extraction.",
      "Exploring activity recognition with a CNN-LSTM approach.",
    ],
    scopeNote:
      "Active academic research under the VIT Summer Research Internship Programme (SRIP); exploratory pipeline with no production deployment claims.",
  },
  {
    id: "batman-tactical",
    caseNumber: "CASE // 04",
    evidenceTag: "EVIDENCE // BM-04",
    title: "BATMAN",
    subtitle: "Battlefield Analytics & Tactical Mission Assistance",
    status: "Concept // Architecture Prototype",
    visualKind: "batman",
    problem:
      "Coordinating geospatial intelligence, relational entities, and identity access inside command decision-support workflows.",
    built:
      "Prototyped a modular command-support architecture integrating graph persistence, geospatial services, and identity management.",
    contribution:
      "Designed the infrastructure blueprint and explored Neo4j graph modeling alongside Keycloak and GeoServer containers.",
    stack: ["Python", "Neo4j", "Keycloak", "GeoServer", "Docker"],
    details: [
      "A project concept for AI-assisted command decision support and war-gaming workflows.",
      "Prototyped the system architecture and supporting infrastructure.",
      "Explored graph-based data and identity-management components.",
    ],
    scopeNote:
      "BATMAN is the project's own engineering acronym (Battlefield Analytics & Tactical Mission Assistance). Independent technical concept with no affiliation to DC or Warner Bros.",
  },
];

export const FIELD_RECORDS: FieldRecord[] = [
  {
    id: "acceleron",
    code: "RECORD // 01",
    timeframe: "2-month engagement",
    statusTag: "Completed Role",
    role: "Software Trainee",
    organization: "Acceleron Solutions Private Limited",
    context: "SIKSHA AI Platform",
    summary:
      "Contributed to SIKSHA AI, an employee competency, training, and promotion recommendation platform.",
    highlights: [
      "Built ML pipeline components for competency prediction and promotion readiness.",
      "Worked on preprocessing, feature engineering, and model integration in Python.",
      "Collaborated through Git-based workflows in an Agile development environment.",
    ],
  },
  {
    id: "vit-srip",
    code: "RECORD // 02",
    timeframe: "VIT SRIP Selection",
    statusTag: "Research Programme",
    role: "Research Intern (Selected)",
    organization: "VIT Summer Research Internship Programme (SRIP)",
    context: "Computer Vision & Gait Analysis",
    summary:
      "Selected for the VIT Summer Research Internship Programme (SRIP), researching computer-vision pipelines for gait-aware threat assessment.",
    highlights: [
      "Investigating multi-person tracking and pose keypoint extraction pipelines.",
      "Exploring spatiotemporal activity classification with CNN-LSTM architectures.",
    ],
  },
  {
    id: "hackathons",
    code: "RECORD // 03",
    timeframe: "7+ Events",
    statusTag: "Competitive Prototyping",
    role: "Builder & Systems Engineer",
    organization: "National & University-Level Hackathons",
    context: "Rapid Engineering Sprints",
    summary:
      "Participated in 7+ national and university-level hackathons, shipping end-to-end prototypes under tight deadlines.",
    highlights: [
      "Designed and prototyped applied AI/ML, computer vision, and backend-driven solutions.",
      "Collaborated across multidisciplinary student teams from problem framing to working demos.",
    ],
  },
];

export const INTELLIGENCE_DOCS: IntelligenceDoc[] = [
  {
    id: "intel-vision",
    fileCode: "INTEL // CV-01",
    classification: "CLASSIFIED // VISION",
    domain: "Computer Vision & Gait Analysis",
    domainsCovered: ["Computer Vision", "Gait Analysis"],
    anchorProject: "VIT SRIP • Gait-Aware Threat Assessment",
    summary:
      "Investigating real-time human motion understanding from CCTV streams by linking frame-level detection with persistent tracking and skeletal kinematics.",
    methodology: [
      "Multi-person detection and tracking via YOLOv8 and DeepSORT.",
      "Frame-wise pose extraction feeding temporal CNN-LSTM activity modeling.",
      "Threat-scoring pipeline design under active academic investigation.",
    ],
  },
  {
    id: "intel-aiml",
    fileCode: "INTEL // ML-02",
    classification: "CLASSIFIED // APPLIED AI",
    domain: "Applied AI/ML & Intelligent Systems",
    domainsCovered: ["Applied AI/ML", "Intelligent Systems"],
    anchorProject: "SIKSHA AI • LyfeLens",
    summary:
      "Bridging tabular machine learning pipelines and multimodal vision inference to build practical decision and assistance systems.",
    methodology: [
      "Python preprocessing, feature engineering, and model integration for competency readiness.",
      "Dual-path emergency inference combining on-device MoveNet with Groq Vision API.",
      "Iterative prototyping grounded in testable component boundaries.",
    ],
  },
  {
    id: "intel-backend",
    fileCode: "INTEL // SYS-03",
    classification: "CLASSIFIED // SYSTEMS",
    domain: "Backend Architecture & Tactical Graphs",
    domainsCovered: ["Backend Architecture", "Intelligent Systems"],
    anchorProject: "MeshLink / OfflineMesh • BATMAN",
    summary:
      "Structuring maintainable, containerized backend foundations and relational/graph data layers engineered for resilience and clarity.",
    methodology: [
      "Java 17 & Spring Boot service layout packaged via Maven with Flyway migrations.",
      "Containerized PostgreSQL and Docker Compose development infrastructure.",
      "Exploratory graph (Neo4j), geospatial (GeoServer), and identity (Keycloak) topologies.",
    ],
  },
];

export const CONTACT_DATA = {
  actCode: "ACT 06 // ESTABLISH CONNECTION",
  heading: "Direct Channels & Dossier",
  description:
    "Open to backend engineering, applied AI/ML, and computer vision internships, research collaborations, and engineering roles.",
  email: "sahil.mishra2024@vitstudent.ac.in",
  githubUrl: "https://github.com/Sahilmish23",
  githubLabel: "github.com/Sahilmish23",
  linkedinUrl: "https://www.linkedin.com/in/sahil-mishra-804888311/",
  linkedinLabel: "linkedin.com/in/sahil-mishra-804888311",
  resumeUrl: "/Sahil_Mishra_Resume.pdf",
  resumeFilename: "Sahil_Mishra_Resume.pdf",
} as const;
