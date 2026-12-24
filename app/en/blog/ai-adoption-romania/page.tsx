import type { Metadata } from "next";
import Link from "next/link";

const URL = "https://turbosnail.ro/en/blog/ai-adoption-romania";
const EUROSTAT_AI = "https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20251211-2";
const EUROSTAT_EBUSINESS = "https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20260520-1";
const EC_EINVOICING = "https://ec.europa.eu/digital-building-blocks/sites/display/DIGITAL/eInvoicing+in+Romania";
const MULESOFT = "https://www.salesforce.com/news/stories/connectivity-report-announcement-2025/";
const TITLE = "AI Adoption in Romania: What the 2025 Data Shows | TurboSnail";
const DESCRIPTION = "AI adoption in Romania is the lowest in the EU: 5.2% of companies in 2025. What the Eurostat data means for firms operating here and where to start.";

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
  headline: "AI adoption in Romania: what the 2025 data shows and where companies should start",
  description: DESCRIPTION,
  url: URL,
  datePublished: "2026-12-07",
  dateModified: "2026-12-07",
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
      name: "How many companies in Romania use AI?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "According to Eurostat, 5.2% of companies in Romania with at least 10 employees used AI technologies in 2025, the lowest share in the EU. The EU average was 20.0%, up from 13.5% in 2024.",
      },
    },
    {
      "@type": "Question",
      name: "Why is AI adoption in Romania so low?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The statistics do not give a single reason. One visible factor is the step before AI: fewer companies in Romania use ERP, CRM or business intelligence software (32% in 2025, against an EU average of 53%), so the data an AI tool would work with is often spread across spreadsheets and email.",
      },
    },
    {
      "@type": "Question",
      name: "Do we need an ERP before we start using AI?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Most companies can start by connecting the applications they already use, either through their built-in integrations or through an automation platform, and add AI only where text or documents need to be understood.",
      },
    },
    {
      "@type": "Question",
      name: "What is a good first AI project for a company in Romania?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Usually the flow of supplier invoices or customer emails. Both repeat every day, the work is easy to measure and mistakes are caught quickly. Start with one flow, run it for a month and compare the hours and errors with the month before.",
      },
    },
    {
      "@type": "Question",
      name: "Can we work with an AI consultant in Romania in English?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. TurboSnail works in English or Romanian, remotely, with companies across Romania, including international teams whose processes run in both languages.",
      },
    },
  ],
};

export default function AiAdoptionRomania() {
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
            AI · Romania
          </div>
          <span style={{ marginLeft: 12, fontSize: 13, color: "#555566" }}>7 December 2026</span>
          <h1 className="hd" style={{ fontSize: 40, fontWeight: 900, lineHeight: 1.12, letterSpacing: -1, marginBottom: 24 }}>
            AI adoption in Romania: what the 2025 data shows and where companies should start
          </h1>
          <p style={{ fontSize: 18, color: "#a8a6a1", lineHeight: 1.65, maxWidth: 620 }}>
            <strong style={{ color: "#eae8e3" }}>AI adoption in Romania</strong> is the lowest in the European Union. According to Eurostat, 5.2% of companies in Romania with at least 10 employees used AI technologies in 2025, against an EU average of 20.0%. For international companies with teams, suppliers or customers here, that gap shapes what is realistic to automate, and what needs fixing first.
          </p>
        </div>
      </section>

      {/* CONTENT */}
      <article className="prose mx" style={{ paddingBottom: 60 }}>

        <h2>AI adoption in Romania in numbers</h2>
        <p>
          <a href={EUROSTAT_AI} target="_blank" rel="noopener noreferrer">Eurostat&apos;s figures for 2025</a> show how fast the rest of the EU is moving. The share of EU companies using AI grew from 7.7% in 2021 and 8.1% in 2023 to 13.5% in 2024 and 20.0% in 2025. Denmark (42.0%), Finland (37.8%) and Sweden (35.0%) lead. At the other end are Romania (5.2%), Poland (8.4%) and Bulgaria (8.5%).
        </p>
        <p>
          The gap starts before AI. In 2025, 53% of EU companies used specialised business software (ERP, CRM or business intelligence), but only 32% in Romania, among the lowest in the EU, according to <a href={EUROSTAT_EBUSINESS} target="_blank" rel="noopener noreferrer">Eurostat&apos;s e-business data</a>. Company size matters too: across the EU, ERP software was used by 41% of small companies and 89% of large ones. An ERP keeps sales, purchasing, stock and finance in one system. Without one, the data an AI tool would work with usually sits in spreadsheets, inboxes and PDFs.
        </p>

        <h2>What counts as AI in these statistics</h2>
        <p>
          Eurostat counts a company as using AI if it uses at least one of these technologies: analysis of written language, speech recognition, generation of text, speech or code, generation of images, video or audio, image recognition, machine learning for data analysis, AI-based software that automates workflows or helps with decisions, and autonomous robots or vehicles.
        </p>
        <p>
          In plain terms, AI is software that can read, write, listen or recognise patterns, instead of only following fixed rules. Automation is the wider idea: a program does a repetitive step that a person used to do, with or without AI. Most useful projects combine the two, with simple rules doing most of the work and AI handling the parts that need understanding.
        </p>
        <p>
          The most common use among EU companies in 2025 was analysing written language (11.8%), followed by generating pictures, video or audio (9.5%), generating written or spoken language (8.8%) and converting speech into text (7.2%). Analysing written language also grew the most, by 4.9 percentage points. That is where the work sits in most companies: emails, invoices, contracts and reports.
        </p>

        <h2>What the gap means for companies operating in Romania</h2>
        <p>
          A low national figure does not mean your Romanian team cannot use AI. It usually means the work around it is still manual:
        </p>
        <ul>
          <li>Local processes, such as supplier invoices, Romanian-language customer emails and reports for the local accountant, often run outside the group&apos;s systems.</li>
          <li>Local suppliers and customers may not exchange structured data, so you should plan for PDFs, scans and email.</li>
          <li>Many teams work in two languages: Romanian with customers, suppliers and the authorities, English with headquarters. Drafting, summarising and translating that traffic by hand is work AI tools can take over, with a person checking the result. Agree first which data may go into those tools; our guide to <Link href="/en/blog/chatgpt-company-data-gdpr">ChatGPT with company data</Link> explains the GDPR side.</li>
          <li>The bottleneck is usually process clarity and data, not the technology itself.</li>
        </ul>
        <p>
          One local system works in your favour. Since 1 January 2024, B2B invoices in Romania go through the national RO e-Factura platform as XML files that the tax administration (ANAF) validates before the buyer receives them, according to the <a href={EC_EINVOICING} target="_blank" rel="noopener noreferrer">European Commission&apos;s eInvoicing country sheet for Romania</a>. For automation, that means supplier invoices arrive as structured data rather than only as PDFs. Who exactly is in scope, and the deadlines, are questions for your tax adviser, because the rules have been amended several times.
        </p>

        <h2>Where AI adoption in Romania should start</h2>
        <ol>
          <li><strong>Map one process end to end.</strong> Follow a single order, invoice or customer request and note every place where someone types the same data again. Typical processes for clinics, property agencies, accounting firms and distributors are on our page about <Link href="/en/sectors">AI automation by sector</Link>.</li>
          <li><strong>Connect the systems before adding AI.</strong> Decide where each type of data lives and link the applications the process uses, so information entered once reaches the others.</li>
          <li><strong>Add AI where text needs understanding.</strong> Emails written in free text, PDF invoices from foreign suppliers and scanned receipts are where AI saves the most time. Whether a task needs an agent or a simpler automation is covered in our guide to <Link href="/en/blog/ai-agents-small-business">AI agents for small businesses</Link>.</li>
          <li><strong>Keep a person on the exceptions.</strong> Anything the automation is not sure about goes to a short list that someone checks.</li>
        </ol>
        <p>
          Large companies face the same order of work, at a bigger scale:
        </p>
        <blockquote>
          <p style={{ fontStyle: "italic", fontSize: 17, color: "#c8c6c1", marginBottom: 12 }}>
            “Leading organizations must establish a proactive integration strategy for unifying the entire IT estate, encompassing apps and systems, automations, and APIs, all of which are vital for driving revenue growth and reducing operational costs.”
          </p>
          <p style={{ fontSize: 14, color: "#666677", marginBottom: 0 }}>
            <strong style={{ color: "#888899" }}>Beena Ammanath</strong>, Global Deloitte AI Institute Leader at Deloitte, in the <a href={MULESOFT} target="_blank" rel="noopener noreferrer">announcement of the MuleSoft Connectivity Benchmark Report 2025</a>
          </p>
        </blockquote>
        <p>
          For a mid-sized company, that strategy can fit on one page: which applications you use, where each type of data lives and which connections come first.
        </p>

        <h2>A first project that fits most companies</h2>
        <p>
          Supplier invoices are a good place to start. If your company is established in Romania, invoices from Romanian suppliers reach you through RO e-Factura as structured files, so a flow can download them, match them to purchase orders and pass them to the accountant without anyone retyping them. Invoices from foreign suppliers usually arrive as PDFs by email: AI reads the supplier, the amounts and the dates, and anything it is unsure about goes on a list for a person to check. If your company has only a Romanian VAT number or a branch here, our guide to <Link href="/en/blog/ro-e-factura-foreign-companies">RO e-Factura for foreign companies</Link> explains which rules apply to you.
        </p>
        <p>
          The result is easy to see: how many invoices were typed by hand last month, and how many this month.
        </p>

        <h2>How to measure whether it worked</h2>
        <p>
          Before the first project, write down three numbers for the last month: the hours the team spent on the process, as estimated by the people who do the work, the number of errors that reached customers or the accountant, and the delay between a request and its completion. After a month with the automation running, compare the same three numbers. If nothing changed, the problem is the process, not the tool. If you plan to bring in outside help, our guide on <Link href="/en/blog/how-to-choose-an-ai-consultant">how to choose an AI consultant</Link> covers what the work should include and the red flags to watch for.
        </p>
        <p>
          This is how we approach <Link href="/en/ai-consulting-romania">AI consulting in Romania</Link>: one process, one measurement, then the next. When the plan is clear, our <Link href="/en/ai-automation-services">AI automation services</Link> cover the build, in English or Romanian.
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
        <h2 className="hd" style={{ fontSize: 28, fontWeight: 900, letterSpacing: -0.6, marginBottom: 14 }}>Which process takes the most hours in your company?</h2>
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
