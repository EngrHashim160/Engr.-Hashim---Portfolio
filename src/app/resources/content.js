const bookingLink = process.env.NEXT_PUBLIC_BOOKING_URL?.trim() || "";

const person = {
  firstName: "Muhammad",
  lastName: "Hashim",
  email: "engrhashim160@gmail.com",
  github: "https://github.com/EngrHashim160",
  linkedin: "https://www.linkedin.com/in/engr-hashim",
  get emailLink() { return `mailto:${this.email}`; },
  get name() { return `${this.firstName} ${this.lastName}`; },
  role: "AI & Automation Engineer",
  avatar: "/images/hashim-monogram.png",
  location: "Islamabad, Pakistan",
  languages: [],
};

const newsletter = {
  display: false,
  title: <>Subscribe to {person.firstName}'s Newsletter</>,
  description: <>Notes on AI applications and workflow automation.</>,
};

const social = [
  { name: "GitHub", icon: "github", link: person.github },
  { name: "LinkedIn", icon: "linkedin", link: person.linkedin },
  { name: "Email", icon: "email", link: person.emailLink },
];

const home = {
  label: "Home",
  title: `${person.name} | AI & Automation Engineer`,
  description: "Muhammad Hashim builds AI agents, voice assistants, and workflow automation for business teams.",
  headline: <>AI systems for everyday work</>,
  subline: <>I build AI assistants, connect business tools, and deploy the systems that keep them running.</>,
};

const about = {
  label: "About",
  title: "About me",
  description: `Meet ${person.name}, an AI and Automation Engineer based in ${person.location}.`,
  tableOfContent: { display: true, subItems: false },
  avatar: { display: true },
  calendar: { display: Boolean(bookingLink), link: bookingLink },
  intro: {
    display: true,
    title: "Introduction",
    description: <>I am an AI and Automation Engineer with 2+ years of experience building and deploying AI, machine learning, and LLM systems. I work across agent orchestration, retrieval-augmented generation, real-time voice AI, and workflow integrations for SaaS, healthcare, and marketing teams.</>,
  },
  work: {
    display: true,
    title: "Professional experience",
    experiences: [
      {
        company: "360Signum Global",
        timeframe: "Mar 2026 – Present",
        role: "AI Engineer",
        achievements: [
          <>Architect and deploy AI agents, multi-agent assistants, voice AI, CRM copilots, and automation workflows.</>,
          <>Deployed Hermes on a Hostinger VPS with Docker, Cloudflare Tunnel and Access, and persistent PostgreSQL, pgvector and Redis memory. Documented operations and handover.</>,
          <>Built a multi-agent executive assistant that routes email, calendar, reminders, and knowledge requests across Slack, Outlook, and Google Calendar.</>,
          <>Built a marketing intelligence orchestrator for call transcripts, Google Ads reporting, Airtable updates, and campaign insights.</>,
          <>Designed outreach and content automation with lead enrichment, AI qualification, human approval, CRM tracking, and multi-channel publishing.</>,
          <>Integrated GoHighLevel with Claude Desktop through MCP and built a HubSpot CRM copilot with a WhatsApp interface and daily reporting.</>,
          <>Delivered 11 Make.com scenarios spanning Stripe billing, subscriptions, contact sync, customer messaging, and Shopify publishing.</>,
        ],
        images: [],
      },
      {
        company: "Zikra Infotech LLC",
        timeframe: "Sep 2025 – Feb 2026",
        role: "Junior AI Engineer",
        achievements: [
          <>Built SaaS and conversational AI systems for US clients, including an automated patient intake phone agent.</>,
          <>Built the voice pipeline with LiveKit, Deepgram and Groq, wrapped call orchestration in FastAPI, and deployed to Google Cloud Run with Docker and GitHub Actions.</>,
        ],
        images: [],
      },
      {
        company: "Logic Loomer",
        timeframe: "Apr 2024 – Jun 2024",
        role: "AI Intern",
        achievements: [<>Worked on model training, automation pipelines, and retrieval-augmented generation applications. Conducted exploratory AI research under senior engineers.</>],
        images: [],
      },
    ],
  },
  studies: {
    display: true,
    title: "Education",
    institutions: [
      { name: "University of Engineering & Technology, Mardan", description: <>BSc Software Engineering, 2021–2025 · CGPA 3.53</> },
    ],
  },
  certifications: {
    display: true,
    title: "Licensure",
    items: [{ name: "Registered Engineer", description: <>Pakistan Engineering Council (PEC)</> }],
  },
  technical: {
    display: true,
    title: "Technical skills",
    skills: [
      { title: "AI and machine learning", description: <>Python, machine learning, computer vision, LangChain, LangGraph, LLMs, RAG, multi-agent orchestration, vector memory</> },
      { title: "Voice and applications", description: <>LiveKit, Deepgram, FastAPI, Streamlit, Flutter, REST APIs</> },
      { title: "Workflow and CRM automation", description: <>n8n, Make.com, Zapier, Microsoft Power Automate, MCP, HubSpot, GoHighLevel, Salesforce, Airtable, Slack, WordPress, Telegram</> },
      { title: "Infrastructure and deployment", description: <>AWS, Google Cloud Run, Docker, Linux, Cloudflare Tunnel and Access, PostgreSQL, pgvector, Redis, GitHub Actions and CI/CD</> },
    ],
  },
};

const blog = {
  label: "Blog", title: "Notes from the build",
  description: `AI applications and intelligent workflow notes from ${person.name}.`,
};
const work = {
  label: "Work", title: "Selected projects",
  description: `AI applications, agents, and automation workflows in ${person.name}'s portfolio.`,
};

const gallery = {
  label: "Gallery",
  title: "Automation Gallery",
  description: `Real n8n and automation workflow screenshots from ${person.name}'s recent projects`,
  images: [
    {
      src: "/work/outreach-enrollment.jpeg",
      alt: "PSM outreach lead enrollment workflow routing leads to Lemlist campaigns",
      orientation: "horizontal",
    },
    {
      src: "/work/outreach-reply-handler.jpeg",
      alt: "PSM reply handler routing Lemlist webhook events to Airtable and HubSpot",
      orientation: "horizontal",
    },
    {
      src: "/work/blog-creator-agent.jpeg",
      alt: "Blog Creator Agent generating and publishing AI content to WordPress",
      orientation: "horizontal",
    },
    {
      src: "/work/job-scraper-wordpress.jpeg",
      alt: "Job scraper to WordPress n8n workflow with AI rewriting",
      orientation: "horizontal",
    },
    {
      src: "/work/ai-property-assistant.jpeg",
      alt: "AI Property Assistant routing between weather API and Supabase database",
      orientation: "horizontal",
    },
    {
      src: "/work/ats-resume-screener.jpeg",
      alt: "N8N ATS resume screener parsing and scoring candidates",
      orientation: "horizontal",
    },
    {
      src: "/work/whatsapp-receipt-processing.jpeg",
      alt: "WhatsApp receipt processing workflow with AI extraction via GreenAPI",
      orientation: "horizontal",
    },
    {
      src: "/work/clone-catalogue-image.jpeg",
      alt: "AI catalogue image generation pipeline using Replicate and Google Drive",
      orientation: "horizontal",
    },
    {
      src: "/work/crm-lead-processing.jpeg",
      alt: "CRM lead engagement automation generating AI replies via Email and SMS",
      orientation: "horizontal",
    },
    {
      src: "/work/make-master-flow-stripe.png",
      alt: "Make.com Stripe event router orchestrating subscription lifecycles across Airtable, AWeber and SuiteDash",
      orientation: "horizontal",
    },
    {
      src: "/work/make-ppd-subscription.png",
      alt: "Make.com subscription management scenario with nested routers and Airtable",
      orientation: "horizontal",
    },
    {
      src: "/work/make-aweber-engagement-tracking.png",
      alt: "Make.com AWeber engagement tracking with three-way router",
      orientation: "horizontal",
    },
    {
      src: "/work/make-suitedash-api-metadata.png",
      alt: "Make.com SuiteDash to Stripe customer metadata sync scenario",
      orientation: "horizontal",
    },
    {
      src: "/work/make-pet-profile-report.png",
      alt: "Make.com pet profile report generator parsing data into Airtable",
      orientation: "horizontal",
    },
    {
      src: "/work/make-pagefly-shopify-blog.png",
      alt: "Make.com Tally form to Shopify blog article publishing scenario",
      orientation: "horizontal",
    },
  ],
};

export { person, social, newsletter, home, about, blog, work, gallery };
