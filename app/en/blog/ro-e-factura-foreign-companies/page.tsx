import type { Metadata } from "next";
import Link from "next/link";

const URL = "https://turbosnail.ro/en/blog/ro-e-factura-foreign-companies";
const EC_EINVOICING = "https://ec.europa.eu/digital-building-blocks/sites/display/DIGITAL/eInvoicing+in+Romania";
const MF_EFACTURA = "https://mfinante.gov.ro/en/web/efactura";
const MF_TECHNICAL = "https://mfinante.gov.ro/ro/web/efactura/informatii-tehnice";
const ANAF_GUIDE = "https://static.anaf.ro/static/10/Anaf/AsistentaContribuabili_r/Ghid_RO_eFactura.pdf";
const GEO_89_2025 = "https://static.anaf.ro/static/10/Anaf/legislatie/OUG_89_2025.pdf";
const FISCAL_CODE = "https://static.anaf.ro/static/10/Anaf/legislatie/L_227_2015.htm";
const SOCOLIUC = "https://sceco.ub.ro/SCECO/article/view/600";
const TITLE = "RO e-Factura for Foreign Companies: What Changes | TurboSnail";
const DESCRIPTION = "RO e-Factura for foreign companies: who must report invoices, how the XML moves through ANAF's system, what changed in 2026 and how to automate it.";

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
  headline: "RO e-Factura for foreign companies: what changes and how to automate invoice handling",
  description: DESCRIPTION,
  url: URL,
  datePublished: "2026-12-24",
  dateModified: "2026-12-24",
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
      name: "Does RO e-Factura apply to a foreign company with only a Romanian VAT number?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, for B2B invoices whose place of supply is Romania. According to ANAF's guide, non-established companies registered for VAT here have had to report them since 1 January 2024, and since 2026 Romanian suppliers also send their invoices to these companies through the system. Check your case with your accountant or tax adviser.",
      },
    },
    {
      "@type": "Question",
      name: "What is the deadline for sending an invoice to RO e-Factura?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Since 1 January 2026, 5 working days from the issue date, and no later than 5 working days after the legal deadline for issuing the invoice.",
      },
    },
    {
      "@type": "Question",
      name: "Is a PDF still a valid invoice in Romania?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Between companies established in Romania, since 1 July 2024 only invoices that meet the conditions of Emergency Ordinance 120/2021 count, and the original is the XML file with the Ministry of Finance's seal. A PDF generated from it is a copy for reading.",
      },
    },
    {
      "@type": "Question",
      name: "How long can you download an invoice from RO e-Factura?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "For 60 days after publication. After that, files are archived and released on request, so keep your own archive.",
      },
    },
    {
      "@type": "Question",
      name: "Can AI process RO e-Factura invoices on its own?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. The XML needs rules, not AI. AI helps with PDF invoices from foreign suppliers, and a person still decides the exceptions.",
      },
    },
  ],
};

export default function RoEFacturaForeignCompanies() {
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
            Automation · e-Invoicing
          </div>
          <span style={{ marginLeft: 12, fontSize: 13, color: "#555566" }}>24 December 2026</span>
          <h1 className="hd" style={{ fontSize: 40, fontWeight: 900, lineHeight: 1.12, letterSpacing: -1, marginBottom: 24 }}>
            RO e-Factura for foreign companies: what changes and how to automate invoice handling
          </h1>
          <p style={{ fontSize: 18, color: "#a8a6a1", lineHeight: 1.65, maxWidth: 620 }}>
            <strong style={{ color: "#eae8e3" }}>RO e-Factura for foreign companies</strong> works differently depending on which of three situations you are in: a Romanian subsidiary, a branch or other fixed establishment, or only a Romanian VAT number. This guide explains who is in scope and from when, how an invoice moves through the system, what changed on 1 January 2026, and how to automate invoice handling, with a person on the exceptions.
          </p>
        </div>
      </section>

      {/* CONTENT */}
      <article className="prose mx" style={{ paddingBottom: 60 }}>

        <p style={{ fontSize: 15, background: "#0f1119", border: "1px solid #1a1d2a", borderRadius: 12, padding: "16px 20px" }}>
          General information from the official sources linked below, not tax advice. For your case, check with your accountant or tax adviser.
        </p>

        <h2>What RO e-Factura is</h2>
        <p>
          RO e-Factura is Romania&apos;s national electronic invoicing system, run by the Ministry of Finance and ANAF, the tax administration. The invoice is not a PDF but an XML file, structured data that software can read, built on the European standard EN 16931 and the Romanian rules known as RO_CIUS. According to <a href={ANAF_GUIDE} target="_blank" rel="noopener noreferrer">ANAF&apos;s guide to the system</a>, the original is the XML file with the Ministry of Finance&apos;s electronic seal, and companies use the system through the Virtual Private Space (SPV), ANAF&apos;s online account.
        </p>
        <p>
          Automation here means software that takes over repetitive steps by rules you define, such as downloading files or checking an invoice against an order. AI helps where the input is not structured, such as a PDF from a foreign supplier.
        </p>
        <p>
          According to the <a href={MF_EFACTURA} target="_blank" rel="noopener noreferrer">Ministry of Finance</a>, reporting B2B invoices to the system became mandatory on 1 January 2024, invoicing through the system in B2B relationships on 1 July 2024, and reporting B2C invoices on 1 January 2025. Invoices to public authorities have gone through RO e-Factura since 1 July 2022, according to the <a href={EC_EINVOICING} target="_blank" rel="noopener noreferrer">European Commission&apos;s eInvoicing page for Romania</a>.
        </p>

        <h2>RO e-Factura for foreign companies: who is in scope</h2>
        <p>
          What matters is whether the Fiscal Code treats you as established in Romania. Under <a href={FISCAL_CODE} target="_blank" rel="noopener noreferrer">article 266(2) of the Fiscal Code</a>, a company based abroad is established here if it has a fixed establishment in Romania, meaning enough technical and human resources to make taxable supplies regularly, but only for the supplies that establishment takes part in.
        </p>
        <ul>
          <li><strong>A Romanian subsidiary</strong> is fully inside the system. According to ANAF&apos;s guide, since 1 July 2024 only invoices that meet the conditions of Emergency Ordinance 120/2021 count as invoices between companies established here, and recording a B2B invoice from a Romanian supplier that did not go through the system can lead to a fine equal to its VAT.</li>
          <li><strong>A branch or other fixed establishment</strong> that meets the test above follows the rules for established companies on the supplies it takes part in. Where the line falls is a question for your tax adviser.</li>
          <li><strong>A Romanian VAT number only:</strong> according to the same guide, non-established companies registered for VAT here have had to report in RO e-Factura, since 1 January 2024, all B2B invoices whose place of supply is Romania. The invoice must also be sent to the customer under the normal Fiscal Code rules, unless both of you are registered in the RO e-Factura Register.</li>
        </ul>
        <p>
          Exceptions include goods transported outside the European Union and intra-Community supplies of goods.
        </p>

        <h2>RO e-Factura for foreign companies: what changed in 2026</h2>
        <p>
          Two changes from <a href={GEO_89_2025} target="_blank" rel="noopener noreferrer">Emergency Ordinance 89/2025</a>, published by ANAF, took effect on 1 January 2026:
        </p>
        <ul>
          <li><strong>Romanian suppliers now transmit their invoices to you.</strong> Companies established here must send to RO e-Factura the invoices they issue to customers that are not established in Romania but are registered for VAT here, for supplies whose place of supply is Romania. Fiscal receipts that qualify as simplified invoices are excluded, and so are intra-Community supplies of goods where the customer gives a VAT number from another member state.</li>
          <li><strong>The deadline is 5 working days</strong> from the issue date, and no later than 5 working days after the legal deadline for issuing the invoice. Until the end of 2025, it was 5 calendar days.</li>
        </ul>
        <p>
          A company with only a Romanian VAT number now has invoices in the system on both sides, so find out who holds SPV access for that number.
        </p>

        <h2>How an invoice moves through RO e-Factura</h2>
        <ol>
          <li><strong>The seller&apos;s software creates the XML file</strong>, for example in UBL 2.1 or CII, two formats the European Commission lists as compliant with the European standard.</li>
          <li><strong>The file is uploaded</strong> through SPV or through the web services documented by the <a href={MF_TECHNICAL} target="_blank" rel="noopener noreferrer">Ministry of Finance</a>, which cover upload, status checks and download.</li>
          <li><strong>The system assigns an upload index</strong> for status checks and validates the file. According to the Commission, every e-invoice is validated and sealed by ANAF before the buyer receives it.</li>
          <li><strong>The buyer downloads the XML.</strong> The invoice counts as communicated on the date it becomes available for download.</li>
          <li><strong>Files stay available for 60 days</strong>, then they are archived and released on request. A Ministry of Finance tool turns the XML into a PDF for reading.</li>
        </ol>

        <h2>How to automate RO e-Factura invoice handling</h2>
        <p>
          A typical flow for incoming invoices:
        </p>
        <ol>
          <li><strong>Download.</strong> A scheduled job fetches new invoices with their seal several times a day and stores them in your own archive, so nothing depends on the 60-day window.</li>
          <li><strong>Read.</strong> The XML is structured, so the flow takes the supplier&apos;s tax ID, the lines, the amounts and the VAT directly, with no retyping.</li>
          <li><strong>Match.</strong> Each invoice is compared with the purchase order and, where you have one, the goods receipt. Matching invoices go to the accounting system or your accountant, with the XML and a PDF attached.</li>
          <li><strong>Escalate.</strong> A missing order, a different price, an unknown supplier or a duplicate goes to a named person, with the reason. That person decides, and the flow records the decision.</li>
        </ol>
        <p>
          Outgoing invoices need the reverse: check customer data and VAT categories before upload, follow each file until it is accepted, and alert someone before the deadline if it is rejected. A 2024 survey of 203 accounting professionals in Suceava County shows why:
        </p>
        <blockquote>
          <p style={{ fontStyle: "italic", fontSize: 17, color: "#c8c6c1", marginBottom: 12 }}>
            “[T]echnical errors in the functioning of the ANAF website, failure to complete the partner data, late transmission of invoices, VAT rates without standard e-invoice category or wrongly configured, as well as other categories of errors, are the most frequently encountered categories of errors in the process of receiving and transmitting invoices through the VPS.”
          </p>
          <p style={{ fontSize: 14, color: "#666677", marginBottom: 0 }}>
            <strong style={{ color: "#888899" }}>Marian Socoliuc</strong>, professor at Ștefan cel Mare University of Suceava, in <a href={SOCOLIUC} target="_blank" rel="noopener noreferrer">Studies and Scientific Researches. Economics Edition</a>
          </p>
        </blockquote>
        <p>
          VPS is the paper&apos;s term for SPV. Missing partner data, wrong VAT categories and late uploads can all be caught by software before a file is sent. For errors on the platform itself, a flow can retry and alert a person.
        </p>
        <p>
          AI has a narrower role than many vendors suggest. The XML needs rules. AI earns its place on documents outside the system, such as PDF invoices from foreign suppliers that arrive by email. Our <Link href="/en/ai-automation-services">AI automation services</Link> build flows like this, and the page on <Link href="/en/sectors/accounting-firms">AI automation for accounting firms</Link> shows the accountant&apos;s side.
        </p>

        <h2>Where to start</h2>
        <ol>
          <li><strong>Confirm your status</strong> with your accountant: subsidiary, fixed establishment or VAT registration only.</li>
          <li><strong>Find out who holds SPV access</strong> for each Romanian tax ID.</li>
          <li><strong>Count the invoices</strong> issued and received each month, and how many need a person.</li>
          <li><strong>List the exceptions</strong> from the last three months: rejected files, invoices without an order, late uploads.</li>
          <li><strong>Automate one flow first</strong>, usually incoming invoices, and compare the hours before and after.</li>
        </ol>
        <p>
          For the wider picture, see our article on <Link href="/en/blog/ai-adoption-romania">AI adoption in Romania</Link>. For several processes at once, start with <Link href="/en/ai-consulting-romania">AI consulting in Romania</Link>.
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
        <h2 className="hd" style={{ fontSize: 28, fontWeight: 900, letterSpacing: -0.6, marginBottom: 14 }}>Spending hours on invoice files?</h2>
        <p style={{ fontSize: 16, color: "#a8a6a1", marginBottom: 32, lineHeight: 1.65 }}>
          Tell us about one process, for example incoming supplier invoices, and we will tell you whether it is worth automating first. We reply within two business days.
        </p>
        <Link href="/en/ai-consulting-romania#contact" style={{ background: "linear-gradient(135deg, #ff8c33, #ff6a00)", color: "#fff", borderRadius: 10, fontFamily: "'Outfit', sans-serif", fontWeight: 700, padding: "15px 32px", fontSize: 15, textDecoration: "none", display: "inline-block" }}>
          Tell us about one process →
        </Link>
      </section>
    </main>
  );
}
