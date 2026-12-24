export interface VolunteerRole {
  id: string;
  slug: string;
  title: string;
  category: string;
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
    id: "project-writing",
    slug: "project-writing-volunteer",
    title: "Project Writing Volunteer",
    category: "Research & Proposals",
    badge: "Open Volunteer Role",
    commitment: "Flexible • Part-Time",
    location: "Remote / Hybrid",
    type: "Volunteer",
    summary:
      "Support Human-Centred Net Zero & Sustainability Solutions Ltd. in developing clear, compelling project proposals, grant concepts, sustainability briefs, and structured project documentation that turn science-led ideas into funded, practical action.",
    responsibilities: [
      "Draft and edit project proposals, concept notes, and funding or grant applications for sustainability initiatives.",
      "Translate environmental research and field insights into clear, accessible project plans for SMEs and partners.",
      "Structure objectives, timelines, deliverables, and impact narratives across ongoing projects.",
      "Collaborate with our interdisciplinary team to review, proofread, and refine written reports and communications.",
    ],
    requirements: [
      "Strong written English with clear, structured, and persuasive communication skills.",
      "Interest in sustainability, climate action, net zero, or social/environmental impact projects.",
      "Ability to research topics carefully, synthesise information, and meet agreed milestones.",
      "Experience in academic writing, proposal drafting, NGO/SME documentation, or grant writing is an advantage.",
    ],
    whatYouGain: [
      "Hands-on experience developing real sustainability and net zero project proposals.",
      "Interdisciplinary mentorship spanning environmental science, anthropology, and business strategy.",
      "Strong portfolio pieces and verifiable volunteering reference upon contribution.",
      "Flexible remote collaboration that fits around studies or other commitments.",
    ],
  },
  {
    id: "ai-model-development",
    slug: "ai-model-development-volunteer",
    title: "AI Model Development Volunteer",
    category: "AI & Data Science",
    badge: "Open Volunteer Role",
    commitment: "Flexible • Part-Time",
    location: "Remote / Hybrid",
    type: "Volunteer",
    summary:
      "Help design, prototype, and refine practical AI models and data-driven tools that make carbon reduction, sustainability guidance, and environmental insights simpler and more accessible for SMEs worldwide.",
    responsibilities: [
      "Prototype, train, fine-tune, or evaluate AI and machine learning models supporting sustainability workflows.",
      "Prepare, clean, and structure environmental, business, or text datasets with attention to accuracy and reliability.",
      "Explore practical use cases such as emissions insight helpers, document analysis, and decision-support assistants.",
      "Document model methodology, limitations, evaluation results, and responsible AI considerations clearly.",
    ],
    requirements: [
      "Practical foundation in Python and common ML/AI libraries (such as scikit-learn, PyTorch, TensorFlow, or LLM frameworks).",
      "Curiosity about applying AI responsibly to climate, environmental, and SME sustainability challenges.",
      "Comfort with version control (Git), reproducible notebooks or scripts, and structured problem-solving.",
      "Interest in NLP, RAG systems, forecasting, or evaluation pipelines is a welcome bonus.",
    ],
    whatYouGain: [
      "Opportunity to build applied, human-centred AI solutions for real-world sustainability challenges.",
      "Direct collaboration with sustainability researchers and consultants on meaningful problem statements.",
      "Portfolio-ready technical contributions and a verifiable volunteering reference.",
      "Flexible, remote-friendly schedule with room for creative technical initiative.",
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
    title: "Experience & References",
    description:
      "Build tangible project writing or applied AI portfolio experience and receive a reference reflecting your contributions.",
  },
];

