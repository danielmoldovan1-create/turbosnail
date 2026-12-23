import type { Metadata } from "next";
import Link from "next/link";

const URL = "https://turbosnail.ro/en/blog/ai-agents-small-business";
const ANTHROPIC = "https://www.anthropic.com/engineering/building-effective-agents";
const JPMC = "https://www.jpmorganchase.com/institute/all-topics/business-growth-and-entrepreneurship/understanding-ai-use-by-small-businesses";
const TITLE = "AI Agents for Small Business: What Actually Works | TurboSnail";
const DESCRIPTION = "AI agents for small business, without the hype: what an agent is, which tasks work today, what does not yet, the risks and how to test one safely.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: URL,
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    type: "article",
    locale: "en_GB",
    siteName: "TurboSnail",
  },
};

const AUTHOR_EN = {
  "@type": "Person",
  name: "Daniel Moldovan",
  jobTitle: "Founder, TurboSnail",
  description: "Daniel Moldovan is an AI automation specialist and the founder of TurboSnail, based in Timișoara. He has worked in e-commerce and SaaS on SEO, marketing strategy and conversion rate optimisation, and holds an Anthropic certification.",
  worksFor: {
    "@type": "Organization",
    "@id": "https://turbosnail.ro/#organization",
    name: "TurboSnail",
    url: "https://turbosnail.ro",
    sameAs: ["https://www.linkedin.com/company/turbo-snail/"],
  },
};

const articleLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "AI agents for small businesses: what actually works and what does not yet",
  description: DESCRIPTION,
  url: URL,
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  author: AUTHOR_EN,
  publisher: {
    "@type": "Organization",
    name: "TurboSnail",
    url: "https://turbosnail.ro",
    logo: { "@type": "ImageObject", url: "https://turbosnail.ro/turbosnail-logo.png" },
  },
  inLanguage: "en",
  mainEntityOfPage: { "@type": "WebPage", "@id": URL },
};

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is an AI agent, in simple terms?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A program that gets a goal instead of a fixed list of steps. It decides which steps to take, uses tools such as your inbox, calendar or CRM, checks the result and continues until the task is done or it needs a person.",
      },
    },
    {
      "@type": "Question",
      name: "Are AI agents worth it for a small business?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "For narrow, repetitive tasks with a person approving the result, often yes. For open-ended work involving money, customers or messy data, usually not yet. Start with one task, measure the hours it saves for a month, and decide from the numbers.",
      },
    },
    {
      "@type": "Question",
      name: "What is the difference between an AI agent and an automation?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "An automation follows fixed rules you define, such as creating a task when a form arrives. An agent decides the steps itself. Automations are cheaper and more predictable, so use them wherever the steps are known in advance.",
      },
    },
    {
      "@type": "Question",
      name: "Should a small business build its own AI agent or buy one?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Start with what your existing tools already offer, since many CRMs, help desks and email tools now include agent features. Build something custom only when a task crosses several systems that the built-in features cannot connect, and only after a simpler automation has proven the value.",
      },
    },
    {
      "@type": "Question",
      name: "Can an AI agent work with customer data under GDPR?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It can, but the usual rules apply: a legal basis for the processing, a data processing agreement with the provider, access limited to what the task needs, and clarity on where the data is stored. Check the details with your data protection officer or adviser.",
      },
    },
  ],
};

export default function AiAgentsSmallBusiness() {
  return (
    <main lang="en" style={{ fontFamily: "'Instrument Sans', sans-serif", background: "#0a0c14", color: "#eae8e3", minHeight: "100vh" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=Instrument+Sans:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        .hd { font-family: 'Outfit', sans-serif; }
        .mx { max-width: 760px; margin: 0 auto; padding: 0 20px; }
        .prose h2 { font-family: 'Outfit', sans-serif; font-size: 26px; font-weight: 800; margin: 48px 0 16px; color: #eae8e3; letter-spacing: -0.5px; }
        .prose p { font-size: 17px; line-height: 1.75; color: #a8a6a1; margin-bottom: 20px; }
        .prose strong { color: #eae8e3; font-weight: 600; }
        .prose a { color: #ff6a00; text-decoration: none; border-bottom: 1px solid rgba(255,106,0,0.3); }
        .prose a:hover { border-bottom-color: #ff6a00; }
        .prose ol { margin: 0 0 20px 0; padding: 0; list-style: none; counter-reset: item; }
        .prose ol li { font-size: 16px; line-height: 1.7; color: #a8a6a1; padding: 10px 0 10px 40px; border-bottom: 1px solid #12141f; position: relative; counter-increment: item; }
        .prose ol li::before { content: counter(item); position: absolute; left: 0; width: 26px; height: 26px; border-radius: 50%; background: rgba(255,106,0,0.1); border: 1px solid rgba(255,106,0,0.25); font-family: 'Outfit', sans-serif; font-size: 11px; font-weight: 700; color: #ff6a00; top: 12px; text-align: center; line-height: 26px; }
        .prose ol li:last-child { border-bottom: none; }
        .prose ul { margin: 0 0 20px 24px; }
        .prose ul li { font-size: 16px; line-height: 1.7; color: #a8a6a1; margin-bottom: 8px; }
        .prose blockquote { border-left: 3px solid #ff6a00; padding: 16px 20px; margin: 28px 0; background: rgba(255,106,0,0.05); border-radius: 0 8px 8px 0; }
        .faq-item { border-bottom: 1px solid #1a1d2a; padding: 22px 0; }
        .faq-item:last-child { border-bottom: none; }
        .faq-q { font-family: 'Outfit', sans-serif; font-size: 17px; font-weight: 700; color: #eae8e3; margin-bottom: 10px; }
        .faq-a { font-size: 15px; line-height: 1.7; color: #a8a6a1; }
        .divider { height: 1px; background: linear-gradient(90deg, transparent, rgba(255,106,0,0.12), transparent); max-width: 760px; margin: 48px auto; }
      `}</style>

      {/* NAV */}
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, background: "rgba(10,12,20,0.92)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(26,29,42,0.7)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 20px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
          <Link href="/en" style={{ textDecoration: "none" }}>
            <img src="/turbosnail-logo.png" alt="TurboSnail" style={{ height: 46, width: "auto" }} />
          </Link>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <Link href="/en/blog" style={{ fontSize: 14, color: "#888899", textDecoration: "none" }}>Blog</Link>
            <Link href="/en/ai-consulting-romania#contact" style={{ background: "linear-gradient(135deg, #ff8c33, #ff6a00)", color: "#fff", borderRadius: 10, fontFamily: "'Outfit', sans-serif", fontWeight: 700, padding: "10px 22px", fontSize: 13, textDecoration: "none" }}>
              Contact →
            </Link>
          </div>
        </div>
      </nav>

      {/* HEADER */}
      <section style={{ paddingTop: 120, paddingBottom: 56 }}>
        <div className="mx">
          <div style={{ display: "inline-block", background: "rgba(255,106,0,0.1)", border: "1px solid rgba(255,106,0,0.25)", borderRadius: 100, padding: "6px 16px", fontSize: 11, fontWeight: 700, color: "#ff6a00", letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 24, fontFamily: "'Outfit', sans-serif" }}>
            AI · Small business
          </div>
          <span style={{ marginLeft: 12, fontSize: 13, color: "#555566" }}>9 December 2026</span>
          <h1 className="hd" style={{ fontSize: 40, fontWeight: 900, lineHeight: 1.12, letterSpacing: -1, marginBottom: 24 }}>
            AI agents for small businesses: what actually works and what does not yet
          </h1>
          <p style={{ fontSize: 18, color: "#a8a6a1", lineHeight: 1.65, maxWidth: 620 }}>
            Most articles about <strong style={{ color: "#eae8e3" }}>AI agents for small business</strong> are written by companies that sell them. This one is not. Below you will find what an agent is, which tasks it handles well today, where it still fails, the risks small companies tend to underestimate and how to test one without putting customers or data at risk.
          </p>
        </div>
      </section>

      {/* CONTENT */}
      <article className="prose mx" style={{ paddingBottom: 60 }}>

        <h2>What an AI agent is, and how it differs from a chatbot or an automation</h2>
        <p>
          Artificial intelligence, in this context, means software that can read, write and make simple judgements from examples, instead of only following fixed rules. Three things get called by the same name, and they are not the same:
        </p>
        <ul>
          <li><strong>An automation</strong> follows rules you define: when a form arrives, create a task and send a confirmation. It does the same thing every time.</li>
          <li><strong>A chatbot or assistant</strong> answers questions, on your website or in a chat window. It talks; it usually does not act.</li>
          <li><strong>An agent</strong> gets a goal and decides the steps itself. It can read your inbox, look up a customer in the CRM, draft a reply and book a meeting, checking the result after each step.</li>
        </ul>
        <p>
          Anthropic, the company behind Claude, draws the same line in its <a href={ANTHROPIC} target="_blank" rel="noopener noreferrer">guide to building effective agents</a>: workflows are systems where language models and tools follow predefined paths, while agents direct their own process and decide how to complete the task. For a small business, the practical question is simple: do you know the steps in advance? If you do, you need an automation, not an agent.
        </p>

        <h2>Why small businesses are looking at agents now</h2>
        <p>
          Adoption is moving fast, even if it starts from a low base. Using anonymised business banking data, the <a href={JPMC} target="_blank" rel="noopener noreferrer">JPMorganChase Institute</a> found that the share of US small businesses paying for AI services grew from 5.2% in 2023 to 17.7% by the end of 2025. The same report notes that companies with employees adopt AI more than sole traders, and knowledge-intensive industries more than labour-intensive ones.
        </p>
        <p>
          Paying for an AI tool is not the same as running an agent in production, though. Most of that spending goes to assistants that people use themselves. The gap between buying a tool and handing it real work is where most projects stall.
        </p>

        <h2>AI agents for small business: tasks that work today</h2>
        <p>
          The tasks that work share three traits: they are narrow, they repeat often and a person checks the result before it reaches a customer.
        </p>
        <ul>
          <li><strong>Inbox triage and draft replies.</strong> The agent sorts incoming emails, finds the customer in the CRM and drafts a reply. A person reads it and presses send.</li>
          <li><strong>Lead qualification.</strong> A new enquiry gets the right follow-up questions, and the answers go into the CRM before a salesperson calls.</li>
          <li><strong>Invoice and document data.</strong> The agent reads supplier, amounts and dates from PDFs and puts anything uncertain on a list for a person.</li>
          <li><strong>Meeting scheduling.</strong> It proposes slots, books the meeting and sends the reminder. Our page on <Link href="/en/sectors/dental-clinics">AI automation for dental clinics</Link> shows the same flow for patient appointments.</li>
          <li><strong>Research before a call.</strong> It gathers what is public about a prospect and summarises the previous conversations stored in the CRM.</li>
        </ul>

        <h2>What does not work yet</h2>
        <ul>
          <li><strong>Open-ended autonomy with money or customers.</strong> Refunds, payments, discounts and contract changes still need a person, because a confident mistake costs more than the time saved.</li>
          <li><strong>Long chains of steps across messy systems.</strong> Every step can go slightly wrong, and the errors add up. If your customer data lives in three spreadsheets, the agent inherits the mess.</li>
          <li><strong>Tasks with no clear definition of done.</strong> If your team cannot describe what a good result looks like, an agent cannot either.</li>
        </ul>
        <blockquote>
          <p style={{ fontStyle: "italic", fontSize: 17, color: "#c8c6c1", marginBottom: 12 }}>
            “When building applications with LLMs, we recommend finding the simplest solution possible, and only increasing complexity when needed. This might mean not building agentic systems at all.”
          </p>
          <p style={{ fontSize: 14, color: "#666677", marginBottom: 0 }}>
            <strong style={{ color: "#888899" }}>Barry Zhang and Erik S.</strong>, Anthropic engineering team, in <a href={ANTHROPIC} target="_blank" rel="noopener noreferrer">“Building effective agents”</a>
          </p>
        </blockquote>
        <p>
          The same guide warns that the autonomy of agents brings higher costs and the potential for compounding errors, and recommends extensive testing in sandboxed environments with guardrails.
        </p>

        <h2>The risks small businesses underestimate</h2>
        <ul>
          <li><strong>Access.</strong> An agent that can read every inbox and every customer record has more access than most employees. Give it only what the task needs.</li>
          <li><strong>Data protection.</strong> If customer or employee data passes through the agent, the usual rules apply: a legal basis, a data processing agreement with the provider and clarity on where the data is stored. Our guide to using <Link href="/en/blog/chatgpt-company-data-gdpr">ChatGPT with company data</Link> under the GDPR covers the details.</li>
          <li><strong>Running costs.</strong> Many AI services charge by usage, and somebody has to maintain the setup when your other tools change. Count that time before you start.</li>
          <li><strong>Nobody in charge.</strong> Every agent needs an owner who reviews its log and decides what happens when it gets something wrong.</li>
        </ul>

        <h2>How to test AI agents for small business safely</h2>
        <ol>
          <li><strong>Pick one task</strong> that repeats daily and has a clear definition of done.</li>
          <li><strong>Run it on test data first</strong>, with copies of real emails or documents, never live customers.</li>
          <li><strong>Use shadow mode.</strong> For two weeks the agent only drafts; a person does the real work and compares.</li>
          <li><strong>Add approval gates.</strong> Nothing reaches a customer or touches money without a person approving it.</li>
          <li><strong>Keep a log and an off switch</strong>, so you can see every action and stop the agent in one step.</li>
        </ol>

        <h2>How to measure whether it pays off</h2>
        <p>
          Before the test, write down the hours the task takes each week, as estimated by the people who do it, the error rate and the response time. After a month, compare the same three numbers. If the drafts need so many corrections that nobody saves time, a simpler automation is the better answer. If you bring in outside help for the test, our guide on <Link href="/en/blog/how-to-choose-an-ai-consultant">how to choose an AI consultant</Link> lists the questions to ask before you sign.
        </p>
        <p>
          This is how we approach <Link href="/en/ai-consulting-romania">AI consulting</Link> for small and mid-sized companies: one task, one measurement, then the next. When the plan is clear, our <Link href="/en/ai-automation-services">AI automation services</Link> cover the build, with or without agents. For where European companies stand, see our article on <Link href="/en/blog/ai-adoption-romania">AI adoption in Romania</Link>.
        </p>

        <div className="divider" />

        <h2>Frequently asked questions</h2>
      </article>

      <section style={{ padding: "0 20px 60px", maxWidth: 760, margin: "0 auto" }}>
        {faqLd.mainEntity.map((item, i) => (
          <div key={i} className="faq-item">
            <div className="faq-q">{item.name}</div>
            <div className="faq-a">{item.acceptedAnswer.text}</div>
          </div>
        ))}
      </section>

      {/* AUTHOR */}
      <div className="mx" style={{ paddingBottom: 56 }}>
        <aside style={{ marginTop: 56, display: "flex", gap: 18, alignItems: "flex-start", background: "#0f1119", border: "1px solid #1a1d2a", borderRadius: 16, padding: "22px 24px" }}>
          <div aria-hidden="true" style={{ flexShrink: 0, width: 52, height: 52, borderRadius: "50%", background: "linear-gradient(135deg, #ff8c33, #ff6a00)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: 18, color: "#fff" }}>
            DM
          </div>
          <div>
            <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: 15, fontWeight: 700, color: "#eae8e3", marginBottom: 6 }}>Daniel Moldovan</p>
            <p style={{ fontSize: 14, lineHeight: 1.65, color: "#888899" }}>
              AI automation specialist and founder of TurboSnail, based in Timișoara. He has worked in e-commerce and SaaS on SEO, marketing strategy and conversion rate optimisation, and holds an Anthropic certification. Anthropic is the company behind Claude.
            </p>
          </div>
        </aside>
      </div>

      <div style={{ height: 1, background: "linear-gradient(90deg, transparent, rgba(255,106,0,0.12), transparent)", maxWidth: 760, margin: "0 auto" }} />

      {/* CTA */}
      <section style={{ padding: "60px 20px 96px", textAlign: "center", maxWidth: 760, margin: "0 auto" }}>
        <h2 className="hd" style={{ fontSize: 28, fontWeight: 900, letterSpacing: -0.6, marginBottom: 14 }}>Which task would you hand to an agent first?</h2>
        <p style={{ fontSize: 16, color: "#a8a6a1", marginBottom: 32, lineHeight: 1.65 }}>
          Tell us about one process and we will tell you whether it needs an agent, a simple automation or neither. We reply within two business days.
        </p>
        <Link href="/en/ai-consulting-romania#contact" style={{ background: "linear-gradient(135deg, #ff8c33, #ff6a00)", color: "#fff", borderRadius: 10, fontFamily: "'Outfit', sans-serif", fontWeight: 700, padding: "15px 32px", fontSize: 15, textDecoration: "none", display: "inline-block" }}>
          Tell us about one process →
        </Link>
      </section>
    </main>
  );
}
