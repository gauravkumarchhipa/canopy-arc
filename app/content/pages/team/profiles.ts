type Profile = {
  introduction: string;
  focus: { label: string; description: string }[];
};

export const teamProfiles: Partial<Record<string, Profile>> = {
  "sandeep-patel": {
    introduction: "Sandeep leads Canopy Arc, with a focus on company strategy, team leadership, and growth.",
    focus: [
      { label: "Strategy", description: "Setting priorities that connect the direction of the studio to the needs of its clients." },
      { label: "Leadership", description: "Aligning design, engineering, and delivery around shared goals." },
      { label: "Growth", description: "Identifying opportunities to expand the studio’s capabilities and client relationships." },
    ],
  },
  "priya-nair": {
    introduction: "Priya is Canopy Arc’s Chief Technology Officer. Her technical focus spans architecture, applied AI, and cloud platforms.",
    focus: [
      { label: "Architecture", description: "Shaping technical decisions so products can grow and remain maintainable." },
      { label: "AI and machine learning", description: "Evaluating where machine learning can solve a clear product problem." },
      { label: "Cloud", description: "Planning infrastructure around performance, reliability, and delivery needs." },
    ],
  },
  "arjun-patel": {
    introduction: "Arjun builds full-stack web applications, with a focus on SaaS platforms, performance, and production delivery.",
    focus: [
      { label: "Frontend", description: "Building interfaces and dashboards with React, Next.js, and TypeScript." },
      { label: "Backend", description: "Designing APIs, data models, and services for multi-tenant applications." },
      { label: "Deployment", description: "Taking web applications into production with AWS, Vercel, and CI/CD." },
    ],
  },
  "neha-kapoor": {
    introduction: "Neha leads UI and UX design at Canopy Arc, translating product requirements into clear interfaces and interactive prototypes.",
    focus: [
      { label: "Interface design", description: "Defining hierarchy, interaction patterns, and interface states." },
      { label: "Figma", description: "Organizing design files and reusable components for collaboration." },
      { label: "Prototyping", description: "Making key user flows tangible early enough to review and refine them." },
    ],
  },
  "rohit-sharma": {
    introduction: "Rohit works on AI and machine learning at Canopy Arc, with a focus on Python, TensorFlow, and natural language processing.",
    focus: [
      { label: "Python", description: "Preparing data and building repeatable workflows for model development." },
      { label: "TensorFlow", description: "Developing and evaluating models against the requirements of the product." },
      { label: "Natural language processing", description: "Working with text and language data to support product features." },
    ],
  },
  "anjali-singh": {
    introduction: "Anjali works across DevOps and cloud infrastructure, with a focus on AWS, Docker, and Kubernetes.",
    focus: [
      { label: "AWS", description: "Configuring cloud environments for application delivery and operation." },
      { label: "Docker", description: "Packaging applications so they run consistently across environments." },
      { label: "Kubernetes", description: "Managing how containerized services are deployed, updated, and scaled." },
    ],
  },
  "vikram-joshi": {
    introduction: "Vikram leads QA automation at Canopy Arc, focusing on repeatable browser tests and automated release checks.",
    focus: [
      { label: "Selenium", description: "Automating checks for key workflows across browsers." },
      { label: "Cypress", description: "Testing application behavior and catching regressions in the web interface." },
      { label: "Jenkins", description: "Running test suites as part of the build and release process." },
    ],
  },
  "meera-iyer": {
    introduction: "Meera leads project management at Canopy Arc, using Agile and Scrum to coordinate work across teams.",
    focus: [
      { label: "Agile planning", description: "Keeping priorities visible as project requirements and timelines evolve." },
      { label: "Scrum", description: "Coordinating sprint planning, reviews, and delivery milestones." },
      { label: "Jira", description: "Tracking work, dependencies, and decisions throughout delivery." },
    ],
  },
};
