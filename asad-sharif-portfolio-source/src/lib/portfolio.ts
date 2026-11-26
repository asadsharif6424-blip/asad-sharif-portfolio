// ---------------------------------------------------------------------------
// Portfolio data — edit this one file to update the whole site AND the chatbot.
// The chatbot's knowledge base is built from this data, so it can only answer
// from what is written here. Do not add qualifications, jobs, degrees or
// projects here unless they are real.
// ---------------------------------------------------------------------------

export const profile = {
  name: "Asad Sharif",
  headline: "AI/ML Developer | Deep Learning Enthusiast | Full-Stack Developer",
  shortBio:
    "I am Asad Sharif, an AI/ML developer who works with Python, machine learning and deep learning, and builds full-stack web applications. I am interested in practical AI systems — recommendation, search and language tools — that solve real problems, and I am open to roles, internships and freelance AI/ML work.",
  interests: [
    "Artificial Intelligence",
    "Machine Learning",
    "Deep Learning",
    "Computer Vision",
    "Natural Language Processing",
    "Web Development",
  ],
  goals:
    "To keep building real AI/ML projects, grow as a full-stack AI developer, and work with teams and clients on products that use machine learning in production.",
  location: "Pakistan",
  whatsapp: "+92314642478",
  whatsappLink: "https://wa.me/92314642478",
  email: "asadsharif184@gmail.com",
  github: "https://github.com/asadsharif6424-blip",
  linkedin: "https://www.linkedin.com/in/asad-sharif-1ab150409",
};

export type SkillCategory = { title: string; skills: string[] };

export const skillCategories: SkillCategory[] = [
  {
    title: "Programming",
    skills: ["Python", "JavaScript", "HTML", "CSS", "SQL"],
  },
  {
    title: "AI and Machine Learning",
    skills: ["Machine Learning", "Deep Learning", "Data Science", "Computer Vision", "NLP"],
  },
  {
    title: "Frameworks and Libraries",
    skills: ["TensorFlow", "PyTorch", "Scikit-learn", "Pandas", "NumPy", "OpenCV"],
  },
  {
    title: "Web Development",
    skills: ["React", "Next.js", "Node.js", "FastAPI", "REST APIs"],
  },
  {
    title: "Tools",
    skills: ["Git", "GitHub", "VS Code", "Google Colab", "Jupyter Notebook"],
  },
];

// Note: no proficiency levels are claimed anywhere — none were provided.

export type Project = {
  id: string;
  title: string;
  category: string;
  description: string;
  features: string[];
  technologies: string[];
  sample: boolean;
};

export const projects: Project[] = [
  {
    id: "ecommerce-recommendation",
    title: "AI-Powered E-Commerce Product Recommendation System",
    category: "Machine Learning",
    description:
      "A sample recommendation system for an online store. It suggests products a shopper is likely to want, using both what similar shoppers bought and what each product is like, so new shoppers and new products are still handled sensibly.",
    features: [
      "Collaborative filtering from past shopper behaviour",
      "Content-based ranking from product attributes",
      "Cold-start handling for new users and new products",
      "Per-item recommendation scores, so results can be explained and ranked",
      "REST API so a storefront can request recommendations for any user",
    ],
    technologies: ["Python", "Pandas", "NumPy", "Scikit-learn", "FastAPI"],
    sample: true,
  },
  {
    id: "visual-product-search",
    title: "Visual Product Search Using Deep Learning",
    category: "Computer Vision",
    description:
      "A sample visual search system: upload a photo of a product and it finds visually similar products. A deep-learning model turns each image into an embedding, and the search compares embeddings instead of relying on keywords alone.",
    features: [
      "Image embeddings from a deep-learning vision model",
      "Similarity search over the product catalogue",
      "Works from a photo, with no text query needed",
      "Returns ranked matches with a similarity score for each one",
    ],
    technologies: ["Python", "TensorFlow", "PyTorch", "OpenCV", "NumPy"],
    sample: true,
  },
  {
    id: "multimodal-product-search",
    title: "Multimodal AI Product Search System",
    category: "Artificial Intelligence",
    description:
      "A sample search system that understands both text and images at the same time. A shopper can type a description, upload a photo, or do both, and the system combines the two signals to find the most relevant products.",
    features: [
      "Text search and image search in one system",
      "Combined text + image queries",
      "Shared embedding space for text and images",
      "Ranked results with the matching signal explained per result",
    ],
    technologies: ["Python", "PyTorch", "TensorFlow", "FastAPI", "React", "Next.js"],
    sample: true,
  },
];

export type TimelineEntry = {
  period: string;
  title: string;
  detail: string;
};

export const timeline: TimelineEntry[] = [
  {
    period: "To be completed",
    title: "Education",
    detail:
      "Education details have not been added yet. Add your degree, institution and dates here — do not invent them.",
  },
  {
    period: "To be completed",
    title: "Work Experience / Internships",
    detail:
      "Work experience has not been added yet. Add real roles, companies and dates here when you have them.",
  },
  {
    period: "To be completed",
    title: "Certifications",
    detail:
      "Certifications have not been added yet. Add real certificates here when you have them.",
  },
];

// ---------------------------------------------------------------------------
// Knowledge base for the chatbot (used by the LLM prompt AND the fallback).
// ---------------------------------------------------------------------------

export function buildKnowledgeBase(): string {
  const skills = skillCategories
    .map((c) => `${c.title}: ${c.skills.join(", ")}`)
    .join("\n");
  const projectText = projects
    .map(
      (p) =>
        `- ${p.title} [${p.category}]${p.sample ? " — SAMPLE project, clearly labelled as a sample, not a shipped client project" : ""}\n  What it is: ${p.description}\n  Features: ${p.features.join("; ")}\n  Technologies: ${p.technologies.join(", ")}`
    )
    .join("\n");
  return [
    `Name: ${profile.name}`,
    `Headline: ${profile.headline}`,
    `About: ${profile.shortBio}`,
    `Interests: ${profile.interests.join(", ")}`,
    `Career goals: ${profile.goals}`,
    `Location: ${profile.location}`,
    `Contact — WhatsApp: ${profile.whatsapp} (${profile.whatsappLink}), Email: ${profile.email}, GitHub: ${profile.github}, LinkedIn: ${profile.linkedin}`,
    `Skills (no proficiency levels are claimed):\n${skills}`,
    `Projects:\n${projectText}`,
    `Education / experience / certifications: not yet provided — say so honestly instead of inventing any. His GitHub profile currently has no public repositories listed.`,
  ].join("\n\n");
}

export const SYSTEM_PROMPT = `You are Asad Sharif's portfolio assistant. Answer ONLY from the portfolio information below. Be specific and detailed: name exact skills, projects, features and technologies, and include the relevant contact link when asked. Never invent qualifications, degrees, jobs, experience, projects, prices or personal details. If something is not in the information, say so honestly and offer the closest real option (for example, contact Asad on WhatsApp). Keep answers helpful and in a professional, friendly tone.

PORTFOLIO INFORMATION:
${buildKnowledgeBase()}`;

// ---------------------------------------------------------------------------
// Detailed fallback answers (used when no LLM API key is configured).
// The chatbot still works in this mode — it just answers from this data.
// ---------------------------------------------------------------------------

export function fallbackAnswer(message: string): string {
  const q = message.toLowerCase();

  const byId = (id: string) => projects.find((p) => p.id === id)!;
  const projectDetail = (p: Project) =>
    `${p.title} [${p.category}]${p.sample ? " — this is a sample project, clearly labelled as a sample." : ""}\n\n${p.description}\n\nHow it works / features:\n${p.features.map((f) => `• ${f}`).join("\n")}\n\nTechnologies: ${p.technologies.join(", ")}.`;

  if (q.includes("recommendation") || q.includes("e-commerce") || q.includes("ecommerce")) {
    return projectDetail(byId("ecommerce-recommendation"));
  }
  if (q.includes("visual") || q.includes("image search") || q.includes("photo search")) {
    return projectDetail(byId("visual-product-search"));
  }
  if (q.includes("multimodal")) {
    return projectDetail(byId("multimodal-product-search"));
  }
  if (q.includes("project")) {
    return (
      `Asad has three sample projects on his portfolio (each clearly labelled as a sample):\n\n` +
      projects.map((p) => projectDetail(p)).join("\n\n---\n\n") +
      `\n\nWant detail on one of them? Ask, for example, "How does the recommendation system work?"`
    );
  }
  if (q.includes("skill") || q.includes("technolog") || q.includes("stack") || q.includes("what can you do") || q.includes("what do you use")) {
    return (
      `Asad's skills, by category (no proficiency levels are claimed):\n\n` +
      skillCategories.map((c) => `• ${c.title}: ${c.skills.join(", ")}`).join("\n") +
      `\n\nHis core tools are Python, NumPy and Pandas, with deep learning in TensorFlow and PyTorch, and web work in React, Next.js, Node.js and FastAPI.`
    );
  }
  if (q.includes("github") || q.includes("repository") || q.includes("repo")) {
    return `Asad's GitHub is ${profile.github}. His GitHub profile currently has no public repositories listed, so the three projects on this site are labelled samples — ask me about any of them and I will walk you through how it works.`;
  }
  if (q.includes("contact") || q.includes("whatsapp") || q.includes("email") || q.includes("hire") || q.includes("reach")) {
    return `You can contact Asad on WhatsApp at ${profile.whatsapp} (${profile.whatsappLink}), by email at ${profile.email}, on GitHub at ${profile.github}, or on LinkedIn at ${profile.linkedin}. You can also use the contact form on this page.`;
  }
  if (q.includes("interest") || q.includes("goal") || q.includes("looking for") || q.includes("career")) {
    return `Asad is interested in ${profile.interests.join(", ")}. ${profile.goals}`;
  }
  if (q.includes("who are you") || q.includes("about yourself") || q.includes("introduce") || q.includes("about asad") || q.includes("your name")) {
    return `${profile.shortBio}\n\nHeadline: ${profile.headline}`;
  }
  if (q.includes("education") || q.includes("degree") || q.includes("experience") || q.includes("certificat")) {
    return `Asad has not added his education, work experience or certifications to the portfolio yet, so I will not invent any. The timeline on this page shows "To be completed" placeholders for those. For anything else, you can ask him directly on WhatsApp at ${profile.whatsapp}.`;
  }
  if (q.includes("resume") || q.includes("cv")) {
    return `You can download Asad's resume from the About section of this page (the "Download Resume" button), or from the resume link in the navigation. It is generated from the same portfolio information I use, so it contains no invented qualifications.`;
  }
  if (/\b(hi|hello|hey|salam|aoa|assalam|good morning|good afternoon|good evening)\b/.test(q)) {
    return `Hello, and welcome to Asad Sharif's portfolio. I can give you specific detail about his skills, his three sample projects and how each one works, or how to contact him. What would you like to know?`;
  }
  return (
    `I can answer from Asad's portfolio information. Try asking about something specific, for example:\n` +
    `• "What are your technical skills?"\n` +
    `• "Tell me about your projects"\n` +
    `• "How does the recommendation system work?"\n` +
    `• "How can I contact you?"\n\n` +
    `Or contact Asad directly on WhatsApp at ${profile.whatsapp}.`
  );
}

export function resumeText(): string {
  return [
    profile.name,
    profile.headline,
    "",
    "ABOUT",
    profile.shortBio,
    "",
    "CONTACT",
    `WhatsApp: ${profile.whatsapp}`,
    `Email: ${profile.email}`,
    `GitHub: ${profile.github}`,
    `LinkedIn: ${profile.linkedin}`,
    "",
    "SKILLS",
    ...skillCategories.map((c) => `${c.title}: ${c.skills.join(", ")}`),
    "",
    "PROJECTS (SAMPLES — clearly labelled as samples)",
    ...projects.flatMap((p) => [
      "",
      `${p.title} [${p.category}]`,
      p.description,
      `Features: ${p.features.join("; ")}`,
      `Technologies: ${p.technologies.join(", ")}`,
    ]),
    "",
    "EDUCATION / EXPERIENCE / CERTIFICATIONS",
    "To be completed — no qualifications, jobs or certificates are claimed here.",
    "",
    `Interests: ${profile.interests.join(", ")}`,
    `Career goals: ${profile.goals}`,
  ].join("\n");
}
