import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  FiGitBranch, FiMessageSquare, FiSend,
} from "react-icons/fi";
import { about, person } from "@/app/resources/content";
import { featuredProjects, shareImage } from "@/app/resources/showcase";
import { serviceGroups } from "@/app/resources/services";
import { OperationsBoard } from "@/components/OperationsBoard";
import { ScrollStatement } from "@/components/ScrollStatement";
import { RevenueEstimate } from "@/components/RevenueEstimate";
import { ShowcaseCard } from "@/components/ShowcaseCard";
import styles from "./portfolio.module.scss";

const title = "Muhammad Hashim | AI & Automation Engineer";
const description =
  "AI agents, voice assistants, and business automation. Explore project outcomes, technical case studies, and interactive workflow examples.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title, description, url: "/", type: "website",
    images: [{ url: shareImage, width: 1200, height: 630, alt: title }],
  },
  twitter: { card: "summary_large_image", title, description, images: [shareImage] },
};

const services = [
  {
    problem: "New leads sit unanswered",
    description: "Route new inquiries to the right person, follow up while the conversation is fresh, and log every touch in your CRM.",
    measure: "Track first-response time and bookings.",
  },
  {
    problem: "Your team repeats the same conversations",
    description: "Use a voice or chat agent to answer common questions and collect intake details, with a clear handoff to your team.",
    measure: "Track completed intakes and handoffs.",
  },
  {
    problem: "Your tools leave gaps for people to fill",
    description: "Connect spreadsheets, messaging apps, and business systems so your team enters information once and can see where it went.",
    measure: "Track manual steps and hours saved.",
  },
];

const steps = [
  { title: "Find the bottleneck", description: "Walk through one process together and identify where leads, time, or information get lost." },
  { title: "Agree on the scope", description: "Choose the first workflow and agree on the tools, handoffs, price, and what success looks like." },
  { title: "Build and test", description: "Review a working version with sample data and try the exceptions your team runs into." },
  { title: "Launch and hand over", description: "Deploy in your accounts and document how your team can manage the workflow." },
];

const faqs = [
  {
    question: "Can you improve an existing GoHighLevel account?",
    answer: "Yes. I can review your existing funnels, pipeline stages, calendars, and workflows. We’ll agree on what to keep and test changes before they affect live leads.",
  },
  {
    question: "How much does a project cost?",
    answer: "Pricing depends on the number of tools, workflow branches, and review steps. After reviewing the process, I’ll give you a written scope and quote. Any ongoing software or usage costs are listed separately.",
  },
  {
    question: "Can you work with the tools we already use?",
    answer: "Yes. I’ve built integrations with GoHighLevel, HubSpot, Zoho, Close CRM, Airtable, Stripe, Shopify, Slack, and WhatsApp. I build workflows in n8n, Make.com, Zapier, and Microsoft Power Automate, and work with Vapi, Retell AI, LiveKit, and Deepgram for voice projects. If you use a different tool, I’ll check its API and account permissions before we agree on a scope.",
  },
  {
    question: "How soon can we see something working?",
    answer: "That depends on access, data quality, and how many systems need to connect. We’ll agree on a date for the first working demo when we scope the project.",
  },
  {
    question: "What happens when the AI is unsure?",
    answer: "We agree on when the workflow should ask for human review. We can route exceptions to your team and require approval before sending messages or changing records.",
  },
  {
    question: "Will my team be able to run it after handover?",
    answer: "I build the workflow in accounts you control and document its triggers, connections, and fallback steps. We’ll walk through maintenance together at handover.",
  },
];

const [featureProject, ...moreProjects] = featuredProjects;

export default function Home() {
  return (
    <>
      <section className={styles.hero} aria-labelledby="home-heading">
        <div className={styles.container}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>AI & automation engineer · Islamabad, Pakistan</p>
            <h1 id="home-heading">AI systems that <em>take work off your team.</em></h1>
            <p className={styles.heroDescription}>
              I’m Muhammad Hashim. I build AI assistants that handle calls, connect the tools teams use,
              and make business information easier to find.
            </p>
            <div className={styles.actions}>
              <a href={about.calendar.link || person.emailLink} className={styles.primaryButton}>{about.calendar.link ? "Book a 15-minute automation call" : "Discuss your project"}</a>
              <Link href="#work" className={styles.secondaryButton}>See project outcomes</Link>
              <Link href="/about#Technical%20skills" className={styles.secondaryButton}>Explore technical skills</Link>
            </div>
            <ul className={styles.heroDeliverables} aria-label="Project deliverables">
              <li>Written scope and quote</li><li>Working demo for review</li><li>Documentation and handover</li>
            </ul>
          </div>
          <OperationsBoard />
          <div className={styles.stack}>
            <span>Tools I build with</span>
            <div><strong>Python</strong><strong>LangGraph</strong><strong>n8n</strong><strong>Make.com</strong><strong>LiveKit</strong><strong>Docker</strong></div>
          </div>
        </div>
      </section>

      <ScrollStatement />

      <section className={`${styles.section} ${styles.workSection}`} id="work" aria-labelledby="work-heading">
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <div>
              <p className={styles.eyebrow}>Selected work</p>
              <h2 id="work-heading">Client work, from funnel to follow-up.</h2>
              <p className={styles.sectionDescription}>Explore GoHighLevel builds, AI customer support, and the integrations that connect them.</p>
            </div>
            <Link href="/work" className={styles.secondaryButton}>Browse all projects</Link>
          </div>
          <div className={styles.projectGrid}>
            <ShowcaseCard project={featureProject} featured />
            {moreProjects.slice(0, 3).map((project) => <ShowcaseCard key={project.slug} project={project} />)}
          </div>
        </div>
      </section>

      <section className={styles.section} id="reviews" aria-labelledby="reviews-heading">
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <div>
              <h2 id="reviews-heading">Project highlights.</h2>
            </div>
          </div>
          <div className={styles.servicesGrid}>
            {[
              { slug: "ai-executive-assistant", title: "Executive assistant", outcome: "Handle everyday scheduling, reminders, and knowledge lookup in one place.", tech: "Python, multi-agent routing, and persistent vector memory" },
              { slug: "intake-voice-agent", title: "Patient intake voice agent", outcome: "Collect intake information before appointments and reduce repeat calls for staff.", tech: "LiveKit, Deepgram, FastAPI, and Cloud Run" },
              { slug: "marketing-intelligence-platform", title: "Marketing intelligence", outcome: "Pull call insights and ad performance into one place for campaign decisions.", tech: "n8n, Airtable, Google Ads API, and LLM orchestration" },
            ].map((project) => (
              <figure className={styles.review} key={project.slug}>
                <strong>{project.title}</strong>
                <p>{project.outcome}</p>
                <p><small>{project.tech}</small></p>
                <figcaption><Link href={`/work/${project.slug}`}>Read the case study</Link></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.softSection}`} id="services" aria-labelledby="services-heading">
        <div className={styles.container}>
          <p className={styles.eyebrow}>Services</p>
          <h2 id="services-heading">What I can build for you.</h2>
          <div className={styles.servicesGrid}>
            {serviceGroups.map((group, index) => {
              const Icon = [FiSend, FiGitBranch, FiMessageSquare][index];
              return (
                <article className={styles.service} id={group.id} key={group.id}>
                  <span className={styles.serviceIcon}><Icon aria-hidden="true" /></span>
                  <h3>{group.title}</h3>
                  <p>{group.intro}</p>
                  <ul>
                    {group.items.map((item, itemIndex) => <li key={item} id={`${group.id}-${itemIndex + 1}`}>{item}</li>)}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className={styles.section} id="business-impact" aria-labelledby="impact-heading">
        <div className={styles.container}>
          <p className={styles.eyebrow}>Business outcomes</p>
          <h2 id="impact-heading">Where is work getting stuck?</h2>
          <div className={styles.outcomes}>
            {services.map(({ problem, description, measure }) => (
              <article key={problem}>
                <h3>{problem}</h3>
                <div><p>{description}</p><strong>{measure}</strong></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section} id="revenue" aria-labelledby="revenue-heading">
        <div className={`${styles.container} ${styles.revenueGrid}`}>
          <div>
            <p className={styles.eyebrow}>Business impact</p>
            <h2 id="revenue-heading">What could faster follow-up be worth?</h2>
            <p className={styles.sectionDescription}>
              If faster replies help your team convert more of the leads you already have,
              this calculator shows what that improvement could mean in monthly sales.
            </p>
          </div>
          <RevenueEstimate />
        </div>
      </section>

      <section className={`${styles.section} ${styles.softSection}`} id="process" aria-labelledby="process-heading">
        <div className={`${styles.container} ${styles.splitSection}`}>
          <div>
            <p className={styles.eyebrow}>How I work</p>
            <h2 id="process-heading">From first call to handover.</h2>
          </div>
          <ol className={styles.steps}>
            {steps.map((step, index) => (
              <li key={step.title}>
                <span className={styles.stepNumber} aria-hidden="true">{index + 1}</span>
                <div><h3>{step.title}</h3><p>{step.description}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={styles.section} id="faq" aria-labelledby="faq-heading">
        <div className={`${styles.container} ${styles.splitSection}`}>
          <div>
            <p className={styles.eyebrow}>FAQ</p>
            <h2 id="faq-heading">Before we start.</h2>
          </div>
          <div className={styles.faqs}>
            {faqs.map(({ question, answer }) => (
              <details key={question}>
                <summary>{question}<span aria-hidden="true" /></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.contactSection}`} id="contact" aria-labelledby="contact-heading">
        <div className={`${styles.container} ${styles.contact}`}>
          <div>
            <p className={styles.eyebrow}>Start a project</p>
            <h2 id="contact-heading">Tell me what’s slowing your team down.</h2>
            <p>Bring one workflow you’d like to improve. We’ll talk through where it breaks down and what could be automated.</p>
            <div className={styles.actions}>
              <a href={about.calendar.link || person.emailLink} className={styles.primaryButton}>{about.calendar.link ? "Book a 15-minute automation call" : "Email me"}</a>
              <a href={person.github} className={styles.secondaryButton}>GitHub</a>
              <a href={person.linkedin} className={styles.secondaryButton}>LinkedIn</a>
            </div>
          </div>
          <Link href="/about" className={styles.profile}>
            <Image src={person.avatar} alt="" width={86} height={86} />
            <span><strong>{person.name}</strong><small>{person.role}</small></span>
          </Link>
        </div>
      </section>
    </>
  );
}
