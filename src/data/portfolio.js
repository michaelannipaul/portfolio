// Single source of truth for portfolio copy, links, projects, and milestones.
// Edit this file to update content without touching component code.

export const profile = {
  name: 'Aniruddha Paul',
  brand: '>_ ANIRUDDHA.PAUL',
  initials: 'AP',
  location: 'Kolkata, West Bengal, India',
  shortLocation: 'Kolkata',
  status: 'B.Tech CSE · Kolkata',
  degree: 'B.Tech in Computer Science & Engineering',
  college: 'Techno Main Salt Lake, Kolkata',
  year: '2nd Year',
  roles: [
    'ML Enthusiast',
    'Problem Solver',
    'Full-Stack Builder',
    'Python & FastAPI Dev',
    'CS Undergrad',
  ],
  intro:
    '2nd-year B.Tech (CSE) student at Techno Main Salt Lake building ML-driven and full-stack software with Python, C, React, and FastAPI—turning real-world problems into working products.',
  email: 'aniruddhap626@gmail.com',
  phone: '(+91) 7003460083',
  github: 'https://github.com/michaelannipaul',
  linkedin: 'https://www.linkedin.com/in/aniruddha-paul-5010b5319',
  // Optional: drop a PDF in public/ (e.g. '/resume.pdf') and set resumeUrl: '/resume.pdf'.
  resumeUrl: './resume.pdf',
}

export const education = [
  {
    institution: 'Techno Main Salt Lake, Kolkata',
    program: 'B.Tech in Computer Science & Engineering',
    score: 'YGPA: 7.8 (1st Year, June 2026)',
    period: '2025 – Present',
  },
  {
    institution: 'Mahesh Sri Ramkrishna Ashram Vidyalaya (H.S.)',
    program: 'Class XII (WBCHSE)',
    score: '94.2% · Top 30th Rank in HS',
    period: '2025',
  },
]

export const achievementsList = [
  'Finalist in ZYRO 2026 — 24-hour offline Hardware Hackathon at KGEC, Kalyani.',
  'Finalist in Hackyard Build 2026 — organized by IIT Guwahati.',
  'Among Top 30th Rank in Higher Secondary (WBCHSE).',
]

export const about = {
  heading: 'My Journey',
  paragraphs: [
    'I’m a 2nd-year B.Tech Computer Science student at Techno Main Salt Lake, Kolkata, focused on machine learning, full-stack development, and core fundamentals like computer architecture, math, and physics. I started with C and Python to build strong problem-solving habits, then moved into shipping end-to-end web apps with React, Next.js, FastAPI, Spring Boot, and PostgreSQL.',
    'I learn best under real deadlines—collaborating with teams, testing ideas quickly, and iterating until systems hold up reliably. Outside class, I explore regional-language AI as a Physics Wallah Campus Ambassador, break down hard problems, and keep sharpening my backend, ML, and cloud engineering fundamentals to build dependable software people can trust.',
  ],
  stats: [
    { value: '10+', label: 'Hackathons Participated' },
    { value: '4×', label: 'Hackathon Finalist' },
    { value: '5+', label: 'Projects Built' },
    { value: 'OSS', label: 'Open Source Contributor' },
  ],
}

export const skillCategories = [
  {
    title: 'Languages',
    description: 'Core programming for problem-solving, systems fundamentals, and web apps.',
    items: ['Python', 'C', 'JavaScript'],
  },
  {
    title: 'Frontend',
    description: 'Responsive, accessible interfaces built with modern component patterns.',
    items: ['React', 'Next.js', 'Tailwind CSS', 'CSS'],
  },
  {
    title: 'Backend & Data',
    description: 'Structured APIs, relational data modeling, and service integration.',
    items: ['FastAPI', 'Spring Boot', 'PostgreSQL (Neon)', 'REST APIs'],
  },
  {
    title: 'Cloud & Tools',
    description: 'Version control, deployments, media handling, and cloud foundations.',
    items: ['Git', 'GitHub', 'Vercel', 'Docker', 'Cloudinary', 'Google Cloud', 'AWS'],
  },
]

// Optional fields: set liveUrl and/or repoUrl on any project to display action buttons.
export const projects = [
  {
    id: 'pulsebridge',
    title: 'PulseBridge',
    flagship: true,
    category: 'Emergency Tech / ML',
    status: 'Submitted · Hackyard Build 2026',
    role: 'Team Builder · ML & Coordination Flow',
    summary:
      'Real-time medical emergency dispatch platform connecting patients, ambulances, and hospitals—dynamically routing ambulances to the most capable hospital based on live bed availability, clinical needs, and mid-journey reassessment.',
    problem:
      'During emergencies, routing solely to the geographically nearest hospital ignores live bed availability, specialty readiness, and changing transit conditions—costing critical minutes.',
    approach:
      'Developed with Spring Boot, REST APIs, and PostgreSQL to connect patients, ambulances, and hospitals, dynamically routing ambulances based on live capacity and clinical needs with a real-time mid-journey reassessment engine.',
    highlights: [
      'Dynamic ambulance routing based on live bed availability and clinical needs.',
      'Real-time mid-journey reassessment engine prioritizing patient safety.',
      'Connects patients, ambulances, and hospitals through structured REST APIs.',
      'Finalist at Hackyard Build 2026 organized by IIT Guwahati.',
    ],
    stack: ['Spring Boot', 'REST APIs', 'PostgreSQL', 'Java', 'Python', 'ML', 'Git', 'GitHub'],
    liveUrl: '',
    repoUrl: 'https://github.com/michaelannipaul/PulseBridge',
  },
  {
    id: 'swasthyasetu',
    title: 'SwasthyaSetu',
    flagship: false,
    category: 'Healthcare / Full-Stack AI',
    status: 'Live · Buildathon MVP',
    role: 'Full-Stack & AI Integration',
    summary:
      'Bilingual (English/Bengali) patient, doctor, and nurse/Pathlab OPD and diagnostics platform connecting hospitals for continuity of care with AI-assisted triage and a Geniffy memory engine.',
    problem:
      'Patients moving between hospitals lose visit context, prescriptions, and lab results across disconnected queues—forcing doctors to start every consultation from scratch.',
    approach:
      'Built a role-scoped FastAPI + React platform supporting patient symptom triage, hospital doctor queues, and Pathlab report publishing, with PostgreSQL/SQLite persistence, multi-file database blobs, and consent-gated Geniffy memory recalled before every Gemini brief.',
    highlights: [
      'Bilingual English/Bengali symptom triage and OPD department routing with hospital booking.',
      'Role-scoped patient, doctor, and nurse/Pathlab workflows with salted scrypt auth and inline document previews.',
      'Geniffy memory engine with consent-gated writes, idempotent memory_sync_outbox retries, and Memory Vault controls.',
      'Local searchable catalog of 650+ medicines, 280+ tests, and 370+ ICD-10-oriented diagnoses with bounded NLM ClinicalTables fallback.',
    ],
    stack: ['React', 'JavaScript', 'CSS', 'FastAPI', 'PostgreSQL', 'REST APIs', 'Gemini', 'Geniffy', 'Vercel', 'Git', 'GitHub'],
    liveUrl: 'https://swasthya-setu-eta.vercel.app',
    repoUrl: 'https://github.com/michaelannipaul/SwasthyaSetu',
  },
  {
    id: 'wish-master',
    title: 'Wish Master',
    flagship: false,
    category: 'Full-Stack Web App',
    status: 'Active Build',
    role: 'Full-Stack Developer',
    summary:
      'Web app for creating and scheduling up to 60-second code-animated birthday wishes with live previews, shareable links, customizable templates, and IST scheduling.',
    problem:
      'Standard greeting links feel static, while custom animated pages require writing code and manually sending them at midnight.',
    approach:
      'Built a React + Tailwind frontend with customizable templates and live previews, backed by FastAPI and PostgreSQL for persistence, Cloudinary for media assets, and Brevo for IST-scheduled delivery.',
    highlights: [
      'Create and preview up to 60-second code-animated birthday experiences in real time.',
      'Customizable templates with shareable links for recipients.',
      'Scheduled dispatch tuned to IST using Brevo and PostgreSQL-backed records.',
    ],
    stack: ['React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'CSS', 'Python', 'FastAPI', 'PostgreSQL', 'REST APIs', 'Brevo', 'Cloudinary', 'Git', 'GitHub'],
    liveUrl: '',
    repoUrl: 'https://github.com/michaelannipaul/Wish_Master',
  },
  {
    id: 'phoenix-legends',
    title: 'Phoenix Legends',
    flagship: false,
    category: 'Platform / Esports',
    status: 'Deployed',
    role: 'Platform Developer',
    summary:
      'Competitive esports tournament platform for EA Sports FC and eFootball PES featuring real-time match tracking, dynamic player dashboards, and a secure role-based command center.',
    problem:
      'Organizing competitive esports brackets requires dependable player accounts, live match state tracking, and clean admin analytics during tournament windows.',
    approach:
      'Built a Next.js (TypeScript) frontend paired with a Python/FastAPI backend, engineered with role-based access control, real-time match tracking, dynamic player dashboards, Vercel deployment, and UptimeRobot monitoring.',
    highlights: [
      'Built for EA Sports FC and eFootball PES competitive tournaments.',
      'Next.js (TypeScript) frontend with Python/FastAPI backend.',
      'Secure role-based command center for platform analytics and user data lifecycles.',
      'Deployed on Vercel with proactive uptime monitoring via UptimeRobot.',
    ],
    stack: ['Next.js', 'TypeScript', 'JavaScript', 'CSS', 'Python', 'FastAPI', 'REST APIs', 'Vercel', 'UptimeRobot', 'Git', 'GitHub'],
    liveUrl: 'https://phoenix-legends.vercel.app',
    repoUrl: 'https://github.com/michaelannipaul/phoenix-legends',
  },
  {
    id: 'navhat-pro',
    title: 'NavHat PRO',
    flagship: false,
    category: 'Hackathon / Hardware-Software',
    status: 'Hackathon Build · May 2026',
    role: 'Team Member · Team Robo Craze',
    summary:
      'Open-source, multi-node wearable cyber-physical assistive device giving visually impaired users real-time spatial awareness, obstacle warnings, and offline AI context.',
    problem:
      'Visually impaired users need low-cost, reliable real-time obstacle awareness and contextual feedback without depending on constant cloud connectivity.',
    approach:
      'Engineered using ESP32, ESP32-CAM, ultrasonic sensors, and buzzers paired with offline AI models (Ollama and YOLOv8) for low-latency spatial awareness.',
    highlights: [
      'Multi-node wearable hardware built with ESP32, ESP32-CAM, ultrasonic sensors, and buzzers.',
      'Offline AI inference powered by Ollama and YOLOv8.',
      'Designed as a low-cost, accessible cyber-physical assistive device.',
    ],
    stack: ['ESP32', 'ESP32-CAM', 'YOLOv8', 'Ollama', 'Hardware'],
    liveUrl: '',
    repoUrl: 'https://github.com/michaelannipaul',
  },
]

export const experience = [
  {
    date: 'Sept 2026 – Present',
    title: 'PW Campus Ambassador',
    org: 'Physics Wallah (PW)',
    detail: 'Working on the “2une” program, learning how to train various regional languages and handwriting into an AI assistant.',
  },
  {
    date: '2026',
    title: '72-Hour AIC Techno Incubation Finalist',
    org: 'AIC Techno Incubation',
    detail: 'Built and pitched a working solution under a 72-hour incubation sprint and reached the finals.',
  },
  {
    date: '2026',
    title: '4× Hackathon Finalist · 10+ Hackathons',
    org: 'Collegiate & National Competitions',
    detail: 'Participated in 10+ hackathons across 2026 and finished as a finalist 4 times, sharpening rapid prototyping and team execution.',
  },
  {
    date: '2026',
    title: 'Shipped 5+ Projects',
    org: 'ML, Full-Stack & Hardware-Software',
    detail: 'Built and worked on 5+ practical projects including PulseBridge, SwasthyaSetu, Wish Master, Phoenix Legends, and NavHat PRO.',
  },
  {
    date: '2025',
    title: 'Top 0.25%ile in HS · Started B.Tech CSE',
    org: 'Techno Main Salt Lake (TMSL), Kolkata',
    detail: 'Placed in the top 0.25 percentile in Higher Secondary exams and began B.Tech in Computer Science & Engineering at TMSL.',
  },
  {
    date: '2024 – 2025',
    title: 'PCM & CS Foundations · JEE Preparation',
    org: 'Self-Directed & Academic Prep',
    detail: 'Built strong foundations in Physics, Chemistry, Mathematics, and Computer Science alongside focused JEE preparation.',
  },
  {
    date: '2023',
    title: '93.71% in 10th Board Exams',
    org: 'Secondary Board Examination',
    detail: 'Completed secondary education with 93.71%, laying the academic groundwork for engineering and computer science.',
  },
]

export const navSections = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]
