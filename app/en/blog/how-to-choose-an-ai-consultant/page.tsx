import type { Metadata } from "next";
import Link from "next/link";

const URL = "https://turbosnail.ro/en/blog/how-to-choose-an-ai-consultant";
const CIO = "https://www.cio.com/article/3951929/what-does-an-ai-consultant-actually-do.html";
const EC_AI_ACT = "https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai";
const EUROSTAT_AI_2026 = "https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20261215-2";
const TITLE = "How to Choose an AI Consultant: What to Ask | TurboSnail";
const DESCRIPTION = "How to choose an AI consultant: what the work should include, questions to ask before you sign, red flags to avoid and how to measure the result.";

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
  headline: "How to choose an AI consultant: what the work includes and what to ask",
  description: DESCRIPTION,
  url: URL,
  datePublished: "2026-12-23",
  dateModified: "2026-12-23",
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
      name: "What does an AI consultant do?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "An AI consultant looks at your company's processes, finds the repetitive work where AI or automation pays off and turns that into a plan, usually followed by a first project. Some consultants only advise; others also build the automations.",
      },
    },
    {
      "@type": "Question",
      name: "What should an AI consultant deliver?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A process inventory, a prioritised list of what to automate first, a plan for the first one to three processes and a pilot with a measurement before and after.",
      },
    },
    {
      "@type": "Question",
      name: "Do we need an AI strategy before we hire a consultant?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. You need one process that costs your team time and a person who knows it well. A good consultant builds the plan from there.",
      },
    },
    {
      "@type": "Question",
      name: "Should the same consultant also build the automation?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It can help, because the person who did the diagnosis already knows the process. Either way, ask for documentation and for all accounts in your company's name, so another team can take over.",
      },
    },
    {
      "@type": "Question",
      name: "What is the biggest red flag when hiring an AI consultant?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A tool recommended before anyone has looked at your processes or your numbers. It means the answer was decided before the question.",
      },
    },
  ],
};

export default function HowToChooseAnAiConsultant() {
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
            AI · Consulting
          </div>
          <span style={{ marginLeft: 12, fontSize: 13, color: "#555566" }}>23 December 2026</span>
          <h1 className="hd" style={{ fontSize: 40, fontWeight: 900, lineHeight: 1.12, letterSpacing: -1, marginBottom: 24 }}>
            How to choose an AI consultant: what the work includes and what to ask
          </h1>
          <p style={{ fontSize: 18, color: "#a8a6a1", lineHeight: 1.65, maxWidth: 620 }}>
            <strong style={{ color: "#eae8e3" }}>How to choose an AI consultant</strong> comes down to one test: a good consultant starts with your processes and your numbers, not with a tool they already plan to sell. This guide explains what an AI consultant does, what you should receive at each stage, which questions to ask before you sign, which red flags to watch for and what should stay with your own team.
          </p>
        </div>
      </section>

      {/* CONTENT */}
      <article className="prose mx" style={{ paddingBottom: 60 }}>

        <h2>What does an AI consultant do?</h2>
        <p>
          Artificial intelligence (AI) is software that can read, write, listen or recognise patterns, instead of only following fixed rules. Automation is the wider idea: a program takes over a repetitive step that a person used to do, with or without AI. AI consulting is advice on where these tools are worth using in your company and where they are not, usually followed by a plan and a first project.
        </p>
        <blockquote>
          <p style={{ fontStyle: "italic", fontSize: 17, color: "#c8c6c1", marginBottom: 12 }}>
            “AI consultants identify which business processes can be supported or optimized by AI and assess whether and how the proposed solution can be implemented technically, organizationally and economically (proof of concept).”
          </p>
          <p style={{ fontSize: 14, color: "#666677", marginBottom: 0 }}>
            <strong style={{ color: "#888899" }}>René Kessler</strong>, senior consultant for AI and data science at abat, in <a href={CIO} target="_blank" rel="noopener noreferrer">CIO</a>
          </p>
        </blockquote>
        <p>
          In practice, consultants come in two kinds. Some only advise and hand you a plan. Others advise and then build the automations themselves. Neither is better by default, but you should know which one you are talking to, because it changes what you are buying and who maintains the result.
        </p>

        <h2>What you should receive from an AI consultant</h2>
        <p>
          Whatever the format, the work should produce four things, in this order:
        </p>
        <ol>
          <li><strong>A process inventory.</strong> The processes the consultant looked at, who does them, how often and how long they take, as estimated by the people who do the work. Not a list of AI tools.</li>
          <li><strong>A prioritisation.</strong> Which processes to automate first and why, based on hours, errors and how easy the data is to reach. A good one also says which processes to leave alone.</li>
          <li><strong>A plan.</strong> For the first one to three processes: what changes, which systems connect, where AI is needed and where simple rules are enough, what data leaves the company and who owns each step.</li>
          <li><strong>A pilot.</strong> One process automated for real, with a measurement before and after. This is where the plan meets your actual data.</li>
        </ol>
        <p>
          If a proposal starts at step four, with a platform or a chatbot, the recommendation was made before the diagnosis.
        </p>

        <h2>How to choose an AI consultant: questions to ask before you sign</h2>
        <p>
          The answers matter more than the slides. Ask these in the first meeting:
        </p>
        <ul>
          <li><strong>Which processes would you look at first, and how would you measure them?</strong> A good answer talks about hours, errors and delays. A weak one talks about models and tools.</li>
          <li><strong>Who will actually do the work?</strong> Meet that person before you sign, not only the person who sells the project.</li>
          <li><strong>What do you need from our team?</strong> Access to systems, sample data and time with the people who run the process. A consultant who needs none of this is guessing.</li>
          <li><strong>Where will our data go?</strong> Which tools see it, where they store it and under which contract. Our guide to <Link href="/en/blog/chatgpt-company-data-gdpr">ChatGPT with company data</Link> covers the GDPR questions to settle first.</li>
          <li><strong>Do you earn anything from the tools you recommend?</strong> Commissions and reseller margins are not wrong in themselves, but they should be disclosed.</li>
          <li><strong>What happens when you leave?</strong> Ask for documentation, accounts in your company&apos;s name and a handover to someone on your team.</li>
          <li><strong>How do you handle the EU AI Act?</strong> According to the <a href={EC_AI_ACT} target="_blank" rel="noopener noreferrer">European Commission</a>, the AI Act became applicable on 2 August 2026, with some exceptions, and its AI literacy obligations have applied since 2 February 2025. A consultant should be able to tell you which of your use cases it affects.</li>
        </ul>

        <h2>What a good AI consultant will ask you</h2>
        <p>
          The first meeting is also a test of the consultant. Expect questions like these:
        </p>
        <ul>
          <li>Which process takes the most hours each week, and who does it?</li>
          <li>Which systems does it touch, and where does the data come from?</li>
          <li>What happens when it goes wrong: a late invoice, an unhappy customer, a question from headquarters?</li>
          <li>What would make this project a success for you, in numbers?</li>
        </ul>
        <p>
          If the conversation is mostly about the consultant&apos;s tools and past logos, you are hearing a sales pitch, not a diagnosis.
        </p>

        <h2>Red flags when hiring an AI consultant</h2>
        <ul>
          <li><strong>Promises without data.</strong> A percentage of time saved, quoted before anyone has looked at your processes.</li>
          <li><strong>A tool before a diagnosis.</strong> The platform is chosen in the first call, and the process is made to fit it.</li>
          <li><strong>AI for everything.</strong> Many repetitive tasks need simple rules, not AI. Our guide to <Link href="/en/blog/ai-agents-small-business">AI agents for small businesses</Link> shows when an agent makes sense and when a simpler automation does the job.</li>
          <li><strong>No measurement.</strong> Nobody writes down the starting numbers, so nobody can say later whether it worked.</li>
          <li><strong>Lock-in.</strong> Accounts in the consultant&apos;s name, no documentation, and only one person who understands how the flows run.</li>
          <li><strong>No named people.</strong> A team you never meet, or a senior expert who disappears after the sale.</li>
        </ul>

        <h2>How to choose an AI consultant for a team in Romania</h2>
        <p>
          If your company has a team, a service centre or suppliers in Romania, add two checks. The first is language: most local processes run in Romanian with customers, suppliers and the authorities, and in English with headquarters, so the consultant should work comfortably in both.
        </p>
        <p>
          The second is the starting point. According to <a href={EUROSTAT_AI_2026} target="_blank" rel="noopener noreferrer">Eurostat</a>, 32.5% of EU companies with at least 10 employees used AI in 2026, up from 20.0% in 2025. Romania had the lowest share in the EU, at 12.0%. In practice, local processes often still run on spreadsheets, email and PDFs, so the first job is connecting systems, and AI comes after. Our page on <Link href="/en/ai-consulting-romania">AI consulting in Romania</Link> explains how we work with teams here.
        </p>

        <h2>How to measure the result</h2>
        <p>
          Before the pilot, write down three numbers for the last month: the hours the team spent on the process, the errors that reached customers or colleagues, and the delay between a request and its completion. Ask the people who do the work to estimate the hours. After a month with the pilot running, compare the same three numbers.
        </p>
        <p>
          If nothing changed, the problem is the process or the data, not the tool, and a good consultant will say so. That conversation is worth more than a polished report.
        </p>

        <h2>What should stay with your team</h2>
        <ul>
          <li><strong>The priorities.</strong> The consultant recommends; your managers decide which processes change first.</li>
          <li><strong>An owner for every automation.</strong> A named person who receives the alerts when something stops and checks the exceptions.</li>
          <li><strong>The accounts and the data.</strong> Every tool and connection should belong to your company.</li>
          <li><strong>The knowledge.</strong> At least one person on your team should understand how each flow works, well enough to explain it to a new colleague.</li>
        </ul>
        <p>
          When the plan is clear and you want help with the build, that is what our <Link href="/en/ai-automation-services">AI automation services</Link> cover, in English or Romanian.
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
        <h2 className="hd" style={{ fontSize: 28, fontWeight: 900, letterSpacing: -0.6, marginBottom: 14 }}>Not sure which process to start with?</h2>
        <p style={{ fontSize: 16, color: "#a8a6a1", marginBottom: 32, lineHeight: 1.65 }}>
          Tell us about one process and we will tell you whether it is worth automating first. We reply within two business days.
        </p>
        <Link href="/en/ai-consulting-romania#contact" style={{ background: "linear-gradient(135deg, #ff8c33, #ff6a00)", color: "#fff", borderRadius: 10, fontFamily: "'Outfit', sans-serif", fontWeight: 700, padding: "15px 32px", fontSize: 15, textDecoration: "none", display: "inline-block" }}>
          Tell us about one process →
        </Link>
      </section>
    </main>
  );
}
