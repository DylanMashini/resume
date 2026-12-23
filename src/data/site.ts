// All of the page's content lives here. Edit this file to update the site.

export const profile = {
  name: "Dylan Mashini",
  pitch:
    "Computer science student at the University of Virginia who spent two years building and running AI moderation for online communities of 400,000+ users.",
  details: [
    "B.S. Computer Science, Economics minor, graduating May 2029.",
    "Interested in general software, infrastructure, and ML/AI.",
    "Based in Atlanta, GA and Charlottesville, VA.",
  ],
  email: "dylanmashini123@gmail.com",
  github: "https://github.com/DylanMashini",
  linkedin: "https://www.linkedin.com/in/DylanMashini",
  resume: "/resume.pdf",
};

export const experience = [
  {
    company: "NBRS Enterprises",
    url: "https://www.nbrs.app/",
    role: "Software Developer, part-time",
    dates: "Feb 2024 – Apr 2026",
    summary: "Social media management company for music artists.",
    points: [
      "Built and ran AI moderation tools for Discord, Instagram and YouTube communities with 400,000+ users",
      "Fine-tuned an XLM-RoBERTa model in PyTorch for real-time moderation, peaking at 5,000 messages an hour",
      "Maintained 100% uptime under SLAs with artists signed to Republic Records, on multi-cloud infrastructure",
    ],
  },
];

export interface Project {
  name: string;
  context?: string;
  description: string;
  facts: string[];
  tags: string[];
  /** Only set when the repo is public. */
  repo?: string;
  /** Only set when the URL was checked and responds. */
  demo?: { label: string; url: string };
}

export const projects: Project[] = [
  {
    name: "Steadfast",
    context: "codeLinc 11 (Lincoln Financial hackathon), Oct 2026, final round",
    description:
      "A conversational life-insurance planner that asks one question at a time and shows every line of its math.",
    facts: [
      "Prices each plan with a survival model trained on 47,469 CDC health records",
      "450 tests cover the planner's logic and its server actions",
      "A guard blocks any dollar figure the LLM invents; the model answers from a fact sheet and never computes money",
    ],
    tags: ["Next.js", "TypeScript", "Postgres", "FastAPI", "PyTorch"],
    // The repo (github.com/DylanMashini/steadfast) is private and returns 404
    // to visitors. Once it is public, uncomment the next line.
    // repo: "https://github.com/DylanMashini/steadfast",
  },
  {
    name: "Crowdpulse",
    context: "EmoryHacks, Nov 2026",
    description:
      "A contact-free vitals station that reads heart rate and breathing rate from an iPhone camera in 60 seconds.",
    facts: [
      "Runs on AWS ECS Fargate and RDS, provisioned with Terraform",
      "Ships with blue/green deploys",
      "Accuracy evaluated on a held-out public dataset",
    ],
    tags: ["Swift", "Next.js", "Terraform", "AWS"],
    repo: "https://github.com/DylanMashini/crowdpulse",
  },
  {
    name: "Remi",
    context: "HackPSU, Oct 2026",
    description:
      "A memory aid for people with dementia, worn as Meta Ray-Ban glasses: it says who is here, what was just said, and what comes next.",
    facts: [
      "Recognizes faces on the phone with a 6.6 MB Core ML model",
      "Camera frames never leave the phone; the server receives only a person ID and a match score",
      "Includes a web portal where caregivers manage people, reminders and medication",
    ],
    tags: ["React Native", "Swift", "Core ML", "Next.js"],
    repo: "https://github.com/DylanMashini/Remi",
    demo: { label: "Website", url: "https://www.remihealth.org/" },
  },
  {
    name: "JavaScript Interpreter",
    description:
      "A JavaScript interpreter written from scratch in Rust and compiled to WebAssembly.",
    facts: [
      "Three hand-written stages: a lexer, a parser that builds the syntax tree, and a runtime that evaluates it recursively",
      "Strings, arrays, Math and console are implemented inside the runtime as prototypes",
      "Runs in the browser through a Svelte playground",
    ],
    tags: ["Rust", "WebAssembly", "Svelte"],
    repo: "https://github.com/DylanMashini/js-interpreter",
  },
  {
    name: "Neural Network from Scratch",
    description:
      "A handwritten-digit classifier in Rust with no machine learning libraries. Draw a digit and it classifies it in your browser.",
    facts: [
      "97.6% test accuracy on MNIST (9,763 of 10,000 images)",
      "109,386 parameters across three fully connected layers, with backpropagation written by hand",
      "The same Rust code compiles to WebAssembly, so inference runs on your device",
    ],
    tags: ["Rust", "WebAssembly", "React"],
    repo: "https://github.com/DylanMashini/neural-rs",
    // Served over plain HTTP: the HTTPS certificate for this subdomain is not
    // provisioned yet. Switch to https:// once "Enforce HTTPS" is on in the
    // neural-rs repo's GitHub Pages settings.
    demo: { label: "Live demo", url: "http://neural-rs.dylanmashini.com/" },
  },
];
