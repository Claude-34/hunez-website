export interface VolunteerRole {
  id: string;
  number: number;
  slug: string;
  title: string;
  category: string;
  potentialActivities: string;
  priority: "Very high" | "High" | "Medium";
  badge: string;
  commitment: string;
  location: string;
  type: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
  whatYouGain: string[];
}

export const volunteerRoles: VolunteerRole[] = [
  {
    id: "project-development-and-grant-writing",
    number: 1,
    slug: "project-development-and-grant-writing",
    title: "Project Development and Grant Writing",
    category: "Research & Proposals",
    potentialActivities:
      "Funding research, concept development, proposal reviews and project design",
    priority: "Very high",
    badge: "Priority: Very High",
    commitment: "Flexible • Part-Time",
    location: "Remote / Hybrid",
    type: "Volunteer",
    summary:
      "Support Human-Centred Net Zero & Sustainability Solutions Ltd. in turning sustainability ideas into well-structured, fundable projects through funding research, concept development, proposal reviews, and practical project design.",
    responsibilities: [
      "Conduct funding and grant research to identify relevant sustainability, net zero, and SME support opportunities.",
      "Support concept development, project design, and structured logical frameworks.",
      "Draft, edit, and review project proposals, concept notes, and funding submissions.",
      "Align objectives, deliverables, timelines, and impact narratives with funder and partner criteria.",
    ],
    requirements: [
      "Strong written English with clear, structured, and persuasive communication skills.",
      "Interest in sustainability, climate action, net zero, or social and environmental impact projects.",
      "Ability to research carefully, synthesise information, and meet agreed milestones.",
      "Prior experience in proposal drafting, grant writing, or project design is an advantage.",
    ],
    whatYouGain: [
      "Hands-on experience developing real sustainability and net zero project proposals.",
      "Interdisciplinary mentorship spanning environmental science, anthropology, and business strategy.",
      "Strong portfolio pieces and a verifiable volunteering reference reflecting your contribution.",
      "Flexible remote collaboration that fits around studies or other commitments.",
    ],
  },
  {
    id: "artificial-intelligence-and-machine-learning",
    number: 2,
    slug: "artificial-intelligence-and-machine-learning",
    title: "Artificial Intelligence and Machine Learning",
    category: "AI & ML",
    potentialActivities:
      "Experimental predictive models, recommendation systems and sustainability algorithms",
    priority: "Very high",
    badge: "Priority: Very High",
    commitment: "Flexible • Part-Time",
    location: "Remote / Hybrid",
    type: "Volunteer",
    summary:
      "Help build and explore experimental predictive models, recommendation systems, and sustainability algorithms that make net zero decision-making smarter, clearer, and more accessible for SMEs.",
    responsibilities: [
      "Design and prototype experimental predictive models for sustainability and emissions insights.",
      "Explore recommendation systems that suggest practical carbon reduction actions for businesses.",
      "Develop, evaluate, and iterate on sustainability algorithms with clear performance metrics.",
      "Document model methodology, assumptions, limitations, and responsible AI considerations.",
    ],
    requirements: [
      "Practical foundation in Python and ML/AI libraries (e.g. scikit-learn, PyTorch, TensorFlow, or LLM frameworks).",
      "Interest in applying AI and machine learning responsibly to climate and SME sustainability challenges.",
      "Comfort with Git, reproducible notebooks or scripts, and structured experimentation.",
      "Familiarity with forecasting, recommender systems, NLP, or evaluation pipelines is a welcome bonus.",
    ],
    whatYouGain: [
      "Opportunity to build applied, human-centred AI solutions for real-world sustainability problems.",
      "Collaboration with sustainability researchers and consultants on meaningful experimental use cases.",
      "Portfolio-ready technical contributions and a verifiable volunteering reference.",
      "Flexible, remote-friendly schedule with room for technical creativity.",
    ],
  },
  {
    id: "software-and-application-development",
    number: 3,
    slug: "software-and-application-development",
    title: "Software and Application Development",
    category: "Engineering",
    potentialActivities:
      "Experimental web applications, dashboard prototypes and API demonstrations",
    priority: "Very high",
    badge: "Priority: Very High",
    commitment: "Flexible • Part-Time",
    location: "Remote / Hybrid",
    type: "Volunteer",
    summary:
      "Turn sustainability concepts and data insights into usable digital tools by building experimental web applications, interactive dashboard prototypes, and API demonstrations.",
    responsibilities: [
      "Build experimental web applications and interactive user interfaces for SME sustainability tools.",
      "Create dashboard prototypes to present carbon metrics, progress tracking, and recommendations.",
      "Develop and document API demonstrations integrating data, models, or external services.",
      "Collaborate with AI, data, and sustainability contributors using clean, maintainable code.",
    ],
    requirements: [
      "Experience with modern web development (e.g. TypeScript/JavaScript, React, Next.js, or Python APIs).",
      "Comfort working with REST/JSON APIs, responsive UI layout, and Git version control.",
      "Attention to usability, accessibility, and practical problem-solving for non-technical users.",
      "Interest in climate tech, data dashboards, or rapid prototyping is a strong plus.",
    ],
    whatYouGain: [
      "Real-world full-stack or frontend prototyping experience on sustainability products.",
      "Cross-disciplinary collaboration with AI, data science, and sustainability specialists.",
      "Tangible deployed demos or code samples for your portfolio plus a volunteering reference.",
      "Flexible remote contribution designed around your existing commitments.",
    ],
  },
  {
    id: "data-science-and-analytics",
    number: 4,
    slug: "data-science-and-analytics",
    title: "Data Science and Analytics",
    category: "Data & Insights",
    potentialActivities:
      "Data cleaning, statistical analysis, visualisation and exploratory modelling",
    priority: "Very high",
    badge: "Priority: Very High",
    commitment: "Flexible • Part-Time",
    location: "Remote / Hybrid",
    type: "Volunteer",
    summary:
      "Transform raw environmental, operational, and research datasets into clear, trustworthy evidence through data cleaning, statistical analysis, visualisation, and exploratory modelling.",
    responsibilities: [
      "Clean, validate, and structure environmental, survey, and business activity datasets.",
      "Perform statistical analysis to uncover trends, patterns, and key emission drivers.",
      "Design clear visualisations and summary charts for reports, presentations, and prototypes.",
      "Conduct exploratory modelling to support research briefs and future AI/ML workflows.",
    ],
    requirements: [
      "Comfort working with data tools such as Python (pandas, numpy), R, SQL, or spreadsheets.",
      "Solid understanding of descriptive and inferential statistics and data quality checks.",
      "Ability to communicate analytical findings clearly to both technical and non-technical audiences.",
      "Experience with visualisation tools (e.g. matplotlib, Plotly, Power BI, or Tableau) is advantageous.",
    ],
    whatYouGain: [
      "Hands-on experience analysing real sustainability and SME datasets.",
      "Close collaboration with net zero researchers, AI developers, and project writers.",
      "Strong analytical case studies for your portfolio and a verifiable volunteering reference.",
      "Flexible remote work schedule.",
    ],
  },
  {
    id: "carbon-accounting-and-net-zero-research",
    number: 5,
    slug: "carbon-accounting-and-net-zero-research",
    title: "Carbon Accounting and Net Zero Research",
    category: "Climate Science",
    potentialActivities:
      "Emission factors, carbon footprint methodologies and decarbonisation pathways",
    priority: "Very high",
    badge: "Priority: Very High",
    commitment: "Flexible • Part-Time",
    location: "Remote / Hybrid",
    type: "Volunteer",
    summary:
      "Strengthen the scientific rigour of our SME guidance by researching emission factors, carbon footprint methodologies, and practical decarbonisation pathways across diverse sectors.",
    responsibilities: [
      "Research and compile reliable, up-to-date emission factors from recognised public databases.",
      "Review and compare carbon footprinting methodologies suitable for SMEs (e.g. Scope 1, 2, and 3).",
      "Map practical, cost-effective decarbonisation pathways and sector-specific reduction actions.",
      "Synthesise findings into structured research notes, tool inputs, and client-ready guidance.",
    ],
    requirements: [
      "Academic background or strong interest in environmental science, carbon management, energy, or sustainability.",
      "Careful attention to accuracy, source citation, units, and methodological transparency.",
      "Ability to digest technical standards and translate them into plain, practical language.",
      "Familiarity with GHG Protocol, ISO 14064, or UK/international emission factors is a bonus.",
    ],
    whatYouGain: [
      "Direct exposure to applied carbon accounting and SME net zero advisory research.",
      "Opportunity to shape science-led tools, content, and real decarbonisation frameworks.",
      "Mentorship from interdisciplinary sustainability specialists and a volunteering reference.",
      "Flexible remote participation.",
    ],
  },
  {
    id: "human-resources",
    number: 6,
    slug: "human-resources",
    title: "Human Resources",
    category: "People & Operations",
    potentialActivities:
      "Volunteer recruitment, onboarding, coordination, engagement and HR documentation",
    priority: "Very high",
    badge: "Priority: Very High",
    commitment: "Flexible • Part-Time",
    location: "Remote / Hybrid",
    type: "Volunteer",
    summary:
      "Help build a welcoming, well-organised, and human-centred volunteer community by supporting recruitment, onboarding, team coordination, engagement, and people-focused policies.",
    responsibilities: [
      "Assist with drafting role adverts, screening volunteer applications, and coordinating interviews.",
      "Support smooth volunteer onboarding, role clarity, and welcome documentation.",
      "Help foster team engagement, regular check-ins, and recognition of volunteer contributions.",
      "Contribute to practical HR templates, volunteer agreements, and people-operations guides.",
    ],
    requirements: [
      "Strong interpersonal, organisational, and empathetic communication skills.",
      "Interest in people management, HR, organisational development, or volunteer coordination.",
      "Discretion and professionalism when handling applicant and team information.",
      "Prior HR, recruitment, administration, or community coordination experience is an advantage.",
    ],
    whatYouGain: [
      "Practical HR and talent-coordination experience in a growing international consultancy.",
      "Direct involvement in shaping a collaborative, human-centred remote team culture.",
      "Verifiable volunteering reference and tangible people-operations experience.",
      "Flexible part-time remote involvement.",
    ],
  },
];

export const volunteerBenefits = [
  {
    title: "Real-World Climate Impact",
    description:
      "Contribute directly to practical net zero and sustainability solutions designed to help SMEs take meaningful action.",
  },
  {
    title: "Interdisciplinary Collaboration",
    description:
      "Work alongside specialists connecting environmental science, ecological anthropology, carbon management, and business strategy.",
  },
  {
    title: "Flexible Remote Involvement",
    description:
      "Contribute on a flexible, part-time basis designed to fit around university studies, research, or professional commitments.",
  },
  {
    title: "Formal Attestation & Experience",
    description:
      "Build tangible portfolio experience across writing, AI, software, data, carbon research, or HR, with a formal attestation acknowledging your involvement.",
  },
];
