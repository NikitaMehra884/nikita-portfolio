/**
 * Single source of truth for every piece of portfolio content.
 * Anything marked TODO_REPLACE is a value Nikita still needs to supply —
 * search this file for "TODO_REPLACE" to find them all.
 */

export const TODO = "TODO_REPLACE";

/** True when a link/value is still a placeholder. */
export const isPlaceholder = (value: string) =>
  value.includes(TODO) || value.includes("XXXX") || value.includes("yourusername");

export const profile = {
  name: "Nikita Mehra",
  firstName: "Nikita",
  lastName: "Mehra",
  title: "Software Engineer · Full Stack Developer · AI/ML Engineer",
  roles: [
    "Full Stack Developer",
    "AI/ML Engineer",
    "Problem Solver",
  ],
  tagline: "Building AI-powered products that solve real-world problems.",
  pitch:
    "Final-year B.Tech Computer Science student who ships production-grade software. I build explainable AI systems and full stack platforms that hold up under real users — 5+ deployed projects, measurable performance wins, and 100+ solved algorithmic problems behind them.",
  status: "Open to SDE / AI-ML internships & new-grad roles for 2027",
  location: "Bhowali, Uttarakhand, India",
  email: "nikitamehra767@gmail.com",
  phone: "+91-7617580884",
  phoneNote: "TODO_REPLACE: full phone number",
  resumeUrl: "https://drive.google.com/file/d/181V-EMgDxhX7yJyp0eyjOw09SViSrXFJ/view?usp=sharing",
  resumeViewUrl: "https://drive.google.com/file/d/181V-EMgDxhX7yJyp0eyjOw09SViSrXFJ/view",
  calendlyUrl: "https://calendly.com/TODO_REPLACE",
  siteUrl: "",
} as const;

export type SocialKey =
  | "github"
  | "linkedin"
  | "leetcode"
  | "codeforces"
  | "codechef"
  | "gfg"
  | "hackerrank"
  | "x"
  | "medium"
  | "devto"
  | "youtube";

export const socials: { key: SocialKey; label: string; url: string; handle: string }[] = [
  { key: "github", label: "GitHub", url: "https://github.com/NikitaMehra884", handle: "@NikitaMehra884" },
  {
    key: "linkedin",
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/nikita-mehra-69a4542b3/",
    handle: "in/nikita-mehra-69a4542b3/",
  },
  {
    key: "leetcode",
    label: "LeetCode",
    url: "https://leetcode.com/u/8xYXJPZ7TR/",
    handle: "u/8xYXJPZ7TR",
  },
  {
    key: "codeforces",
    label: "Codeforces",
    url: "https://codeforces.com/profile/yourusername",
    handle: "yourusername",
  },
  {
    key: "codechef",
    label: "CodeChef",
    url: "https://www.codechef.com/users/yourusername",
    handle: "yourusername",
  },
  {
    key: "gfg",
    label: "GeeksforGeeks",
    url: "https://auth.geeksforgeeks.org/user/yourusername/",
    handle: "yourusername",
  },
  {
    key: "hackerrank",
    label: "HackerRank",
    url: "https://www.hackerrank.com/profile/yourusername",
    handle: "yourusername",
  },
  { key: "x", label: "X", url: "https://x.com/yourusername", handle: "@yourusername" },
  { key: "medium", label: "Medium", url: "https://medium.com/@yourusername", handle: "@yourusername" },
  { key: "devto", label: "Dev.to", url: "https://dev.to/yourusername", handle: "@yourusername" },
  {
    key: "youtube",
    label: "YouTube",
    url: "https://youtube.com/@yourusername",
    handle: "@yourusername",
  },
];

export const heroSocialKeys: SocialKey[] = ["github", "linkedin", "leetcode", "x"];

export const stats = [
  { label: "CGPA", value: 8.11, decimals: 2, suffix: "", note: "B.Tech CSE, GEHU" },
  { label: "DSA problems solved", value: 150, suffix: "+", note: "LeetCode · CodeChef · Codeforces" },
  { label: "Projects shipped", value: 5, suffix: "+", note: "AI/ML and full stack, deployed" },
  { label: "Engagement lift", value: 30, suffix: "%", note: "Delivered during internship" },
];

export const about = {
  summary: [
    "I am a Computer Science undergraduate at Graphic Era Hill University who treats every project as a product, not an assignment. My work sits at the intersection of full stack engineering and applied machine learning: I design the model, the API, the data layer and the interface, then measure whether the thing actually got better.",
    "During my internship at the Technology Business Incubator, Graphic Era University, I shipped five responsive web applications, built a reusable component system that cut development time by 25%, and integrated REST APIs alongside a team of four developers — delivering 100% of scope before deadline.",
    "Since then I have built an explainable AI resume ranking engine on FAISS and Sentence Transformers, a civic crime-reporting platform serving 5,000+ users, and a multimodal price regressor reaching 92% accuracy on 15,000+ products. I compete on Amazon ML Challenge and Smart India Hackathon, solve algorithms daily, and learn in public.",
  ],
  strengths: [
    {
      title: "Applied AI & ML",
      body: "Sentence Transformers, FAISS vector search, PyTorch, computer vision and NLP — with an emphasis on explainability, not black boxes.",
    },
    {
      title: "Full stack depth",
      body: "React and Next.js on the front, Node/Express and FastAPI behind it, MongoDB and PostgreSQL underneath. Secure, role-based, tested.",
    },
    {
      title: "Performance engineering",
      body: "Cut server response time by 45% on a 50,000-record dataset by rewriting queries and rethinking the access patterns.",
    },
    {
      title: "Problem solving",
      body: "100+ DSA problems across LeetCode, CodeChef and Codeforces. Strong on data structures, complexity analysis and clean abstractions.",
    },
    {
      title: "Leadership & collaboration",
      body: "Represented the university at Smart India Hackathon, coordinated cross-functional teams, and mentored peers through DSA fundamentals.",
    },
    {
      title: "Continuous learning",
      body: "IBM Generative AI Engineering, Microsoft UI/UX Design, Google Cloud Arcade labs — new certification or new stack, every quarter.",
    },
  ],
  objective:
    "To join an engineering team where I can own AI-driven product surfaces end to end — building systems that are measurably fast, genuinely explainable, and used by real people at scale.",
  interests: [
    "Generative AI & RAG systems",
    "System design",
    "Competitive programming",
    "Open source",
    "Cloud & DevOps",
    "UI/UX craft",
    "Technical writing",
    "Hiking in the Kumaon hills",
  ],
  funFacts: [
    "I live in Bhowali — the lake outside my window is a better rubber duck than any rubber duck.",
    "My first FAISS index was slower than a plain loop. Reading the docs properly fixed it in one line.",
    "I collect Google Cloud Arcade badges the way other people collect stickers.",
    "I refactor UI components for fun, even when nobody asked.",
  ],
};

export type SkillCategory = {
  name: string;
  blurb: string;
  skills: { name: string; level: number }[];
};

export const skillCategories: SkillCategory[] = [
  {
    name: "Languages",
    blurb: "Core programming fluency",
    skills: [
      { name: "Python", level: 92 },
      { name: "Java", level: 82 },
      { name: "C++", level: 80 },
      { name: "C", level: 78 },
      { name: "JavaScript", level: 90 },
      { name: "TypeScript", level: 80 },
      { name: "SQL", level: 85 },
    ],
  },
  {
    name: "Frontend",
    blurb: "Interfaces people enjoy using",
    skills: [
      { name: "React.js", level: 92 },
      { name: "Next.js", level: 82 },
      { name: "Tailwind CSS", level: 90 },
      { name: "HTML5", level: 95 },
      { name: "CSS3", level: 92 },
      { name: "Bootstrap", level: 85 },
      { name: "Angular.js", level: 70 },
    ],
  },
  {
    name: "Backend",
    blurb: "APIs and services that hold up",
    skills: [
      { name: "Node.js", level: 88 },
      { name: "Express.js", level: 86 },
      { name: "FastAPI", level: 85 },
      { name: "REST APIs", level: 90 },
      { name: "Streamlit", level: 82 },
    ],
  },
  {
    name: "Databases",
    blurb: "Modelling and querying at scale",
    skills: [
      { name: "MySQL", level: 88 },
      { name: "PostgreSQL", level: 82 },
      { name: "MongoDB", level: 85 },
      { name: "Firebase Realtime DB", level: 78 },
    ],
  },
  {
    name: "AI / ML",
    blurb: "Models with explainable behaviour",
    skills: [
      { name: "PyTorch", level: 85 },
      { name: "TensorFlow", level: 78 },
      { name: "Scikit-learn", level: 88 },
      { name: "Keras", level: 76 },
      { name: "NLP", level: 85 },
      { name: "Computer Vision", level: 80 },
      { name: "Generative AI", level: 84 },
      { name: "FAISS · Vector Search", level: 86 },
    ],
  },
  {
    name: "Cloud & DevOps",
    blurb: "Shipping and running it",
    skills: [
      { name: "Google Cloud Platform", level: 80 },
      { name: "Docker", level: 78 },
      { name: "Linux", level: 82 },
      { name: "Git & GitHub", level: 92 },
      { name: "CI/CD", level: 72 },
    ],
  },
  {
    name: "Tools",
    blurb: "Daily driver toolkit",
    skills: [
      { name: "VS Code", level: 95 },
      { name: "Postman", level: 85 },
      { name: "Jupyter", level: 90 },
      { name: "Figma", level: 75 },
    ],
  },
  {
    name: "Soft skills",
    blurb: "How I work with people",
    skills: [
      { name: "Communication", level: 90 },
      { name: "Team collaboration", level: 92 },
      { name: "Ownership", level: 94 },
      { name: "Mentoring", level: 82 },
      { name: "Time management", level: 88 },
    ],
  },
];

export type TimelineItem = {
  role: string;
  org: string;
  meta: string;
  period: string;
  kind: "Internship" | "Competition" | "Leadership" | "Open Source" | "Teaching";
  bullets: string[];
  tech: string[];
};

export const experience: TimelineItem[] = [
  {
    role: "Full Stack Web Development Intern",
    org: "Graphic Era University — TBI, GEU",
    meta: "Dehradun, Uttarakhand",
    period: "Nov 2024 – Feb 2025",
    kind: "Internship",
    bullets: [
      "Built and optimised 5+ fully responsive web applications using HTML, CSS, JavaScript and React.js, improving overall user engagement by 30%.",
      "Created highly reusable UI components and streamlined the code architecture, reducing development time by 25%.",
      "Collaborated closely with a team of 4 developers, integrated REST APIs, and ensured 100% functional delivery before deadlines.",
    ],
    tech: ["React.js", "JavaScript", "REST APIs", "CSS", "Git"],
  },
  {
    role: "Participant — Amazon ML Challenge 2025",
    org: "Amazon",
    meta: "National machine learning competition",
    period: "2025",
    kind: "Competition",
    bullets: [
      "Scored 52 on a 150K-product multimodal dataset evaluated with the SMAPE metric.",
      "Engineered joint image + text feature pipelines under a strict submission deadline.",
    ],
    tech: ["Python", "PyTorch", "Feature engineering", "SMAPE"],
  },
  {
    role: "University Representative — Smart India Hackathon",
    org: "Ministry of Education, Government of India",
    meta: "Selected to represent Graphic Era Hill University",
    period: "2025",
    kind: "Leadership",
    bullets: [
      "Contributed to the design and development of a technology-driven solution for a real-world government problem statement.",
      "Coordinated a cross-functional student team across research, backend and interface work.",
    ],
    tech: ["Product thinking", "Full stack", "Team leadership"],
  },
  {
    role: "Google Cloud Arcade — Hands-on Labs",
    org: "Google Cloud",
    meta: "Cloud, AI and infrastructure quests",
    period: "2024 – 2025",
    kind: "Open Source",
    bullets: [
      "Completed multiple hands-on cloud labs, AI quests and technical challenges, earning Google Arcade rewards.",
      "Applied the learning directly to deploying project workloads on GCP.",
    ],
    tech: ["Google Cloud", "Docker", "Linux"],
  },
  {
    role: "Peer Mentor — DSA & Web Fundamentals",
    org: "Graphic Era Hill University",
    meta: "Informal cohort mentoring",
    period: "2024 – Present",
    kind: "Teaching",
    bullets: [
      "Walk juniors through data structures, complexity analysis and their first full stack builds.",
      "Review peer code and run problem-solving sessions before contests.",
    ],
    tech: ["DSA", "React", "Code review"],
  },
];

export type Project = {
  slug: string;
  name: string;
  category: "AI / ML" | "Full Stack";
  period: string;
  summary: string;
  problem: string;
  solution: string;
  features: string[];
  stack: string[];
  architecture: string[];
  challenges: string;
  learning: string;
  impact: { label: string; value: string }[];
  github: string;
  demo?: string;
  featured: boolean;
};

export const projects: Project[] = [
  {
    slug: "ai-resume-ranking",
    name: "AI Resume Ranking System",
    category: "AI / ML",
    period: "Jun 2026 – Jul 2026",
    summary:
      "Explainable AI resume ranking engine that semantically matches thousands of resumes against a job description and shows recruiters exactly why each candidate ranked where they did.",
    problem:
      "Recruiters screening hundreds of resumes per role rely on keyword filters that miss strong candidates whose wording differs from the job description — and offer no explanation for the ordering they produce.",
    solution:
      "A hybrid retrieval pipeline that combines dense semantic embeddings from Sentence Transformers with BM25 lexical scoring over a FAISS vector index, fused into a single transparent score with per-candidate explanations surfaced in a recruiter dashboard.",
    features: [
      "PDF resume parsing and normalisation at ingest",
      "Sentence Transformer embeddings indexed in FAISS for sub-second vector search",
      "BM25 lexical scoring fused with semantic similarity into a hybrid rank",
      "Top-100 ranked candidate shortlist per job description",
      "Transparent ranking explanations — which signals moved each candidate",
      "Real-time Streamlit recruiter dashboard over a modular FastAPI backend",
    ],
    stack: ["Python", "FastAPI", "Streamlit", "FAISS", "Sentence Transformers", "BM25", "NumPy"],
    architecture: [
      "Ingest: PDF parser normalises resumes into structured text chunks",
      "Index: Sentence Transformer encodes chunks; FAISS stores the vectors",
      "Retrieve: hybrid scorer blends FAISS cosine similarity with BM25 lexical relevance",
      "Explain: per-signal contributions attached to every ranked candidate",
      "Serve: FastAPI exposes the ranking API; Streamlit renders the recruiter dashboard",
    ],
    challenges:
      "Semantic-only ranking over-rewarded verbose resumes while lexical-only ranking missed paraphrased skills. Calibrating the hybrid weighting — and keeping FAISS retrieval fast as the index grew — took the most iteration, alongside making explanations honest rather than decorative.",
    learning:
      "Vector search is only half the system; the retrieval strategy and score fusion decide whether output is trustworthy. Explainability has to be designed into the scorer, not bolted on afterwards.",
    impact: [
      { label: "Ranked shortlist", value: "Top-100" },
      { label: "Retrieval", value: "Hybrid semantic + lexical" },
      { label: "Architecture", value: "Production-ready modular" },
    ],
    github: "https://github.com/yourusername/ai-resume-ranking-system",
    demo: "https://TODO_REPLACE-live-demo-url",
    featured: true,
  },
  {
    slug: "crime-reporting-system",
    name: "Crime Reporting System",
    category: "Full Stack",
    period: "Nov 2025 – Feb 2026",
    summary:
      "Full stack civic platform where 5,000+ citizens report crimes, track FIR status in real time, and administrators manage 2,000+ active cases from a single dashboard.",
    problem:
      "Citizens filing complaints had no visibility into what happened next, and case officers were tracking FIRs across disconnected spreadsheets — slow, error-prone, and impossible to audit.",
    solution:
      "A React and Node.js platform with secure role-based authentication, real-time complaint and FIR tracking for citizens, and an administrative dashboard for case triage — backed by an optimised MySQL schema tuned for large record volumes.",
    features: [
      "Citizen complaint submission with evidence attachments",
      "Real-time FIR and complaint status tracking",
      "Role-based authentication separating citizens, officers and admins",
      "Administrative dashboard managing 2,000+ active cases",
      "Secure RESTful API surface with validated inputs",
      "Query and index optimisation across 50,000+ records",
    ],
    stack: ["React", "Node.js", "Express.js", "MySQL", "JWT", "REST APIs"],
    architecture: [
      "Client: React SPA with role-aware routing and protected views",
      "API: Express REST layer with JWT auth middleware and request validation",
      "Data: normalised MySQL schema with composite indexes on hot query paths",
      "Admin: dedicated dashboard views over aggregated case queries",
    ],
    challenges:
      "Case-list queries degraded badly once the dataset passed tens of thousands of rows. Profiling the slow queries, denormalising selectively and adding the right composite indexes brought response time down by 45% without changing the API contract.",
    learning:
      "Authorisation modelling and database indexing are product features, not infrastructure details — they decide whether a civic tool is usable or abandoned.",
    impact: [
      { label: "Users served", value: "5,000+" },
      { label: "Active cases managed", value: "2,000+" },
      { label: "Response time", value: "-45%" },
      { label: "Records handled", value: "50,000+" },
    ],
    github: "https://github.com/yourusername/crime-reporting-system",
    featured: true,
  },
  {
    slug: "multimodal-price-regressor",
    name: "Multimodal Price Regressor",
    category: "AI / ML",
    period: "Oct 2025 – Nov 2025",
    summary:
      "Multimodal regression model that predicts product price from image and text features across 15,000+ products, reaching 92% accuracy with an MAE of 0.35.",
    problem:
      "Catalogue pricing models that read only product titles ignore what the product visibly is — leaving large errors on categories where appearance drives value.",
    solution:
      "A PyTorch regression model that fuses CNN-extracted visual features with NLP text embeddings into a shared representation, trained with engineered features and validated by cross-validation across product categories.",
    features: [
      "Joint image + text feature extraction and fusion",
      "Feature engineering pipeline over 15,000+ products",
      "Hyperparameter tuning with cross-validation",
      "Category-wise error analysis for robustness checks",
      "Reproducible training and evaluation scripts",
    ],
    stack: ["Python", "PyTorch", "OpenCV", "NLP", "Scikit-learn", "Pandas"],
    architecture: [
      "Vision branch: OpenCV preprocessing into a CNN feature extractor",
      "Text branch: tokenised product text into embedding representations",
      "Fusion: concatenated multimodal representation feeding a regression head",
      "Evaluation: k-fold cross-validation with MAE and RMSE tracked per category",
    ],
    challenges:
      "The two modalities converged at different rates, so the text branch initially dominated the fused representation. Balancing branch learning rates and normalising feature scales was what finally pulled MAE down to 0.35.",
    learning:
      "Multimodal gains are not free — they come from careful fusion and honest per-category evaluation rather than from simply adding more inputs.",
    impact: [
      { label: "Accuracy", value: "92%" },
      { label: "MAE", value: "0.35" },
      { label: "RMSE", value: "0.48" },
      { label: "Products", value: "15,000+" },
    ],
    github: "https://github.com/yourusername/multimodal-price-regressor",
    featured: true,
  },
];

export const certifications = [
  {
    name: "IBM Generative AI Engineering",
    provider: "IBM · Coursera",
    period: "Mar 2025 – May 2025",
    url: "https://coursera.org/verify/TODO_REPLACE",
    skills: ["Generative AI", "LLM prompting", "RAG fundamentals", "Python for AI"],
  },
  {
    name: "Full Stack Software Developer",
    provider: "IBM · Coursera",
    period: "Aug 2024 – Oct 2024",
    url: "https://coursera.org/verify/TODO_REPLACE",
    skills: ["React", "Node.js", "REST APIs", "Cloud deployment", "Git"],
  },
  {
    name: "Microsoft UI/UX Design",
    provider: "Microsoft · Coursera",
    period: "Aug 2024 – Sep 2024",
    url: "https://coursera.org/verify/TODO_REPLACE",
    skills: ["Design systems", "Wireframing", "Accessibility", "Figma"],
  },
];

export const achievements = [
  {
    title: "Amazon ML Challenge 2025",
    detail:
      "Scored 52 on a 150K-product multimodal dataset evaluated using the SMAPE metric, competing nationally.",
    tag: "Competition",
  },
  {
    title: "Smart India Hackathon",
    detail:
      "Represented Graphic Era Hill University, designing and building a technology-driven solution for a real-world government problem statement.",
    tag: "Hackathon",
  },
  {
    title: "Google Cloud Arcade rewards",
    detail:
      "Earned Google Arcade goodies by completing multiple hands-on cloud labs, AI quests and technical challenges on Google Cloud.",
    tag: "Cloud",
  },
  {
    title: "5+ production deployments",
    detail:
      "Delivered and deployed AI/ML and full stack projects across healthcare, NLP, predictive analytics and citizen-service domains.",
    tag: "Engineering",
  },
  {
    title: "100+ DSA problems solved",
    detail:
      "Consistent problem solving across LeetCode, CodeChef and Codeforces, focused on data structures and algorithmic complexity.",
    tag: "Problem solving",
  },
  {
    title: "CGPA 8.11 while shipping",
    detail:
      "Maintained an 8.11 CGPA in B.Tech Computer Science alongside an internship, competitions and independent projects.",
    tag: "Academics",
  },
];

export const education = [
  {
    school: "Graphic Era Hill University",
    place: "Bhowali, Uttarakhand",
    degree: "Bachelor of Technology — Computer Science",
    period: "Aug 2023 – Jul 2027",
    score: "CGPA 8.11",
    highlights: [
      "Selected to represent the university at Smart India Hackathon",
      "Full Stack Web Development Intern at TBI, Graphic Era University",
      "Coursework applied directly to five deployed projects",
    ],
    coursework: [
      "Data Structures and Algorithms",
      "Object Oriented Programming",
      "Operating Systems",
      "DBMS",
      "Computer Networks",
      "Machine Learning Fundamentals",
      "Software Engineering",
      "Web Technologies",
      "Compiler Design",
      "Cryptography",
      "Theory of Computation",
      "Cloud Computing",
      "DevOps on Cloud",
      "Spoken Tutorial — RDBMS PostgreSQL",
    ],
  },
];

export const codingProfiles: {
  key: SocialKey;
  name: string;
  metric: string;
  metricLabel: string;
  badges: string[];
}[] = [
  {
    key: "github",
    name: "GitHub",
    metric: "5+",
    metricLabel: "public projects",
    badges: ["Python", "JavaScript", "Jupyter"],
  },
  {
    key: "leetcode",
    name: "LeetCode",
    metric: "150+",
    metricLabel: "problems solved",
    badges: ["Arrays", "Graphs", "DP"],
  },
  {
    key: "codechef",
    name: "CodeChef",
    metric: "Active",
    metricLabel: "contest participant",
    badges: ["Long Challenge", "Cook-Off"],
  },
  {
    key: "codeforces",
    name: "Codeforces",
    metric: "Active",
    metricLabel: "rated contests",
    badges: ["Div 3", "Div 2"],
  },
  {
    key: "gfg",
    name: "GeeksforGeeks",
    metric: "Practice",
    metricLabel: "DSA track",
    badges: ["POTD", "Sheets"],
  },
  {
    key: "hackerrank",
    name: "HackerRank",
    metric: "Certified",
    metricLabel: "problem solving",
    badges: ["SQL", "Python"],
  },
];

export const testimonials = [
  {
    quote:
      "TODO_REPLACE — add your professor's recommendation here. Nikita approaches assignments the way engineers approach products: she asks what the user needs before she writes a line of code.",
    name: "Faculty recommendation",
    role: "Professor, Computer Science — Graphic Era Hill University",
  },
  {
    quote:
      "TODO_REPLACE — add your internship mentor's words here. She shipped reusable components that the rest of the team kept building on long after the internship ended.",
    name: "Internship mentor",
    role: "Mentor, TBI — Graphic Era University",
  },
  {
    quote:
      "TODO_REPLACE — add your team lead's feedback here. Reliable under deadline, and the first person to volunteer for the hard part of the sprint.",
    name: "Team lead",
    role: "Full Stack Web Development team",
  },
  {
    quote:
      "TODO_REPLACE — add a peer's note here. Half of what I know about vector search I learned from Nikita explaining her own project at 1am.",
    name: "Peer",
    role: "B.Tech CSE cohort",
  },
];

export const blogPosts = [
  {
    title: "Why your resume search needs vectors, not keywords",
    excerpt:
      "A walkthrough of hybrid retrieval: how combining FAISS embeddings with BM25 fixes the failure modes each one has on its own.",
    tag: "AI",
    date: "Coming soon",
    readingTime: "8 min read",
    url: "https://medium.com/@yourusername",
  },
  {
    title: "Cutting API response time by 45% without touching the frontend",
    excerpt:
      "The profiling process, the indexes that mattered, and the ones that made no difference at all on a 50,000-record MySQL schema.",
    tag: "Engineering",
    date: "Coming soon",
    readingTime: "6 min read",
    url: "https://medium.com/@yourusername",
  },
  {
    title: "Balancing DSA, internships and shipping real projects",
    excerpt:
      "What actually worked across two years of B.Tech: the routines, the trade-offs, and what I would skip if I started again.",
    tag: "Career",
    date: "Coming soon",
    readingTime: "5 min read",
    url: "https://medium.com/@yourusername",
  },
];

export const navItems = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "credentials", label: "Credentials" },
  { id: "profiles", label: "Profiles" },
  { id: "writing", label: "Writing" },
  { id: "contact", label: "Contact" },
];

/**
 * Formspree form ID. Create a form at https://formspree.io, then set
 * VITE_FORMSPREE_FORM_ID in the project environment. Until it is set the
 * contact form tells the visitor to email directly instead of failing silently.
 */
export const formspreeFormId = import.meta.env["VITE_FORMSPREE_FORM_ID"] ?? "";
