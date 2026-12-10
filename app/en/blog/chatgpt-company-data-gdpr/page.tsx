import type { Metadata } from "next";
import Link from "next/link";

const URL = "https://turbosnail.ro/en/blog/chatgpt-company-data-gdpr";
const EDPB_BASICS = "https://www.edpb.europa.eu/sme-data-protection-guide/data-protection-basics_en";
const EDPB_LAWFUL = "https://www.edpb.europa.eu/sme-data-protection-guide/process-personal-data-lawfully_en";
const EDPB_PROCESSOR = "https://www.edpb.europa.eu/sme-data-protection-guide/data-controller-data-processor_en";
const EDPB_AI = "https://www.edpb.europa.eu/news/news/2024/edpb-opinion-ai-models-gdpr-principles-support-responsible-ai_en";
const OPENAI_PRIVACY = "https://openai.com/enterprise-privacy/";
const EC_DPF = "https://ec.europa.eu/commission/presscorner/detail/en/ip_23_3721";
const TITLE = "ChatGPT and Company Data: GDPR Rules for EU Businesses | TurboSnail";
const DESCRIPTION = "Can employees use ChatGPT with company data? What the GDPR means for EU businesses: what can go in, business plans, contracts, transfers and team rules.";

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
  headline: "Can employees use ChatGPT with company data? GDPR rules for EU businesses",
  description: DESCRIPTION,
  url: URL,
  datePublished: "2026-12-10",
  dateModified: "2026-12-10",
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
      name: "Is ChatGPT GDPR compliant?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A tool is not compliant or non-compliant on its own; the way your company uses it is. With a business plan, a data processing agreement, a legal basis for the data you use and clear rules for your team, using an AI assistant can fit within the GDPR. Pasting customer data into a personal account usually cannot.",
      },
    },
    {
      "@type": "Question",
      name: "Can employees use their personal ChatGPT accounts for work?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "For public or non-personal information, many companies allow it. For anything that identifies customers, employees or suppliers, no: the company has no contract with the provider for those accounts and does not control their settings.",
      },
    },
    {
      "@type": "Question",
      name: "Can we use ChatGPT with health data or other sensitive data?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Treat it as off limits unless your data protection officer has approved a specific use. Sensitive data, such as health information, is generally prohibited from processing under the GDPR except in specific circumstances.",
      },
    },
    {
      "@type": "Question",
      name: "What should we do if someone pasted personal data into a personal account?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Treat it as an internal incident: delete the conversation, note what was shared and when, and ask your data protection officer whether it has to be reported. Then use the case to explain the policy to the team, without blame, so the next person asks first.",
      },
    },
    {
      "@type": "Question",
      name: "Do we need a data processing agreement to use ChatGPT?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "If personal data will go through the tool, yes. The GDPR requires the relationship between your company and a provider that processes personal data on your behalf to be governed by a contract. OpenAI says it signs a data processing addendum for its business plans and its API.",
      },
    },
  ],
};

export default function ChatGptCompanyDataGdpr() {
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
            AI · GDPR
          </div>
          <span style={{ marginLeft: 12, fontSize: 13, color: "#555566" }}>10 December 2026</span>
          <h1 className="hd" style={{ fontSize: 40, fontWeight: 900, lineHeight: 1.12, letterSpacing: -1, marginBottom: 24 }}>
            Can employees use ChatGPT with company data? GDPR rules for EU businesses
          </h1>
          <p style={{ fontSize: 18, color: "#a8a6a1", lineHeight: 1.65, maxWidth: 620 }}>
            Your team is probably already using <strong style={{ color: "#eae8e3" }}>ChatGPT with company data</strong>, whether or not you have a policy. The GDPR does not ban that, but it sets conditions. This guide explains, from official sources, which data can go into an AI assistant, why a personal account is not the same as a business plan, what contract you need and what rules to give your team.
          </p>
        </div>
      </section>

      {/* CONTENT */}
      <article className="prose mx" style={{ paddingBottom: 60 }}>

        <h2>What an AI assistant does with what you type</h2>
        <p>
          An AI assistant such as ChatGPT, Gemini, Copilot or Claude is a program that reads the text you give it and writes a reply, based on a language model trained on very large amounts of text. Everything you paste in, from a customer email to a spreadsheet, is sent to the provider&apos;s servers to be processed.
        </p>
        <p>
          What happens next depends on the plan and its settings. For its business products, OpenAI states on its <a href={OPENAI_PRIVACY} target="_blank" rel="noopener noreferrer">enterprise privacy page</a> that it does not train its models on business data by default, and that workspace administrators of ChatGPT Enterprise control how long data is kept. A personal account is a different arrangement, managed by the employee, not by your company.
        </p>

        <h2>The GDPR basics that apply to ChatGPT and company data</h2>
        <p>
          Three ideas from the European Data Protection Board&apos;s <a href={EDPB_BASICS} target="_blank" rel="noopener noreferrer">data protection guide for small businesses</a> cover most situations:
        </p>
        <ul>
          <li><strong>Personal data is broad.</strong> It is any information relating to an identified or identifiable person: names, phone numbers, email addresses, client numbers, booking references.</li>
          <li><strong>Some data is sensitive.</strong> Information about health, sex life or sexual orientation, racial or ethnic origin, political opinions, religious or philosophical beliefs, biometric and genetic data or trade union membership belongs to special categories, and processing it is generally prohibited except in specific circumstances.</li>
          <li><strong>You need a legal basis.</strong> A company can process personal data only on one of the legal bases the GDPR lists, such as a contract, a legal obligation or its legitimate interests, as the EDPB explains in its guide to <a href={EDPB_LAWFUL} target="_blank" rel="noopener noreferrer">processing personal data lawfully</a>.</li>
        </ul>
        <p>
          Your company is the controller: it decides why and how the data is used. The AI provider usually acts as a processor, on your instructions. According to the EDPB&apos;s page on <a href={EDPB_PROCESSOR} target="_blank" rel="noopener noreferrer">controllers and processors</a>, that relationship must be governed by a contract, and the overall responsibility generally stays with the controller.
        </p>

        <h2>Company data in ChatGPT: what can go in and what should not</h2>
        <p>
          A practical way to brief your team is to sort data into three groups:
        </p>
        <ul>
          <li><strong>Usually fine:</strong> public information, your own marketing texts, internal documents that do not identify anyone, and data that has genuinely been anonymised.</li>
          <li><strong>Only in an approved business tool, with a contract and a legal basis:</strong> customer names and emails, supplier contacts, employee information and anything else that identifies a person.</li>
          <li><strong>Keep out unless your data protection officer approves a specific use:</strong> health data and the other special categories, passwords and access keys, and trade secrets such as unpublished financials or contract terms.</li>
        </ul>
        <p>
          Removing names is not always enough. A detailed description of a single customer complaint can still identify the person, and then it is personal data.
        </p>

        <h2>Personal accounts versus business plans</h2>
        <p>
          The biggest risk in most companies is not the tool but the account. With personal accounts, your company has no contract with the provider, cannot see what was shared and cannot enforce settings. Business plans change that: OpenAI says it can sign a data processing addendum for ChatGPT Business, ChatGPT Enterprise and its API, and that ChatGPT Enterprise has completed a SOC 2 Type 2 audit. Other providers offer similar terms; read them before you choose.
        </p>
        <blockquote>
          <p style={{ fontStyle: "italic", fontSize: 17, color: "#c8c6c1", marginBottom: 12 }}>
            “AI technologies may bring many opportunities and benefits to different industries and areas of life. We need to ensure these innovations are done ethically, safely, and in a way that benefits everyone.”
          </p>
          <p style={{ fontSize: 14, color: "#666677", marginBottom: 0 }}>
            <strong style={{ color: "#888899" }}>Anu Talus</strong>, Chair of the European Data Protection Board, in the <a href={EDPB_AI} target="_blank" rel="noopener noreferrer">EDPB statement on AI models of December 2024</a>
          </p>
        </blockquote>

        <h2>Data transfers outside the EU</h2>
        <p>
          Many AI providers process data in the United States. Personal data can leave the EU only under the GDPR&apos;s transfer rules. In July 2023, the European Commission adopted an <a href={EC_DPF} target="_blank" rel="noopener noreferrer">adequacy decision for the EU-US Data Privacy Framework</a>, under which personal data can flow to US companies that participate in the framework without additional safeguards. Before you rely on it, check that your provider participates, what its contract says about where data is stored, and the current status of the framework with your adviser.
        </p>

        <h2>A one-page AI policy for your team</h2>
        <ol>
          <li><strong>Approved tools.</strong> Name the AI tools and plans the company pays for; personal accounts are for public information only.</li>
          <li><strong>Data rules.</strong> Copy the three groups above, with two or three examples from your own business.</li>
          <li><strong>Human check.</strong> Nothing written by an AI tool goes to a customer, a supplier or an authority without a person reading it.</li>
          <li><strong>Who to ask.</strong> One name for questions and for reporting a mistake, such as personal data pasted into the wrong tool.</li>
          <li><strong>Review date.</strong> Tools and terms change quickly, so the policy gets a review every six months.</li>
        </ol>

        <h2>What to check before you sign up a provider</h2>
        <ul>
          <li>a data processing agreement you can sign, and its list of sub-processors;</li>
          <li>whether your data is used to train models, and how to switch that off;</li>
          <li>where data is stored and how long it is kept;</li>
          <li>admin controls: who has access, what is logged, how accounts are removed when someone leaves.</li>
        </ul>
        <p>
          This article explains the general rules; it is not legal advice. For a specific case, ask your data protection officer or a lawyer.
        </p>
        <p>
          When AI moves from a chat window into your processes, the same questions apply to every tool that touches the data. That is part of every project in our <Link href="/en/ai-consulting-romania">AI consulting in Romania</Link>, and it matters even more when you hand tasks to <Link href="/en/blog/ai-agents-small-business">AI agents for small businesses</Link>, which act on your systems instead of only answering.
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
        <h2 className="hd" style={{ fontSize: 28, fontWeight: 900, letterSpacing: -0.6, marginBottom: 14 }}>Want AI in your processes without the data risk?</h2>
        <p style={{ fontSize: 16, color: "#a8a6a1", marginBottom: 32, lineHeight: 1.65 }}>
          Tell us about one process and we will tell you which tool fits it and what data it should never see. We reply within two business days.
        </p>
        <Link href="/en/ai-consulting-romania#contact" style={{ background: "linear-gradient(135deg, #ff8c33, #ff6a00)", color: "#fff", borderRadius: 10, fontFamily: "'Outfit', sans-serif", fontWeight: 700, padding: "15px 32px", fontSize: 15, textDecoration: "none", display: "inline-block" }}>
          Tell us about one process →
        </Link>
      </section>
    </main>
  );
}
