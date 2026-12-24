import type { Metadata } from "next";
import Link from "next/link";

const URL = "https://turbosnail.ro/en/blog";
const TITLE = "Blog: AI and Automation for Companies in Romania | TurboSnail";
const DESCRIPTION = "Practical articles in English for international companies operating in Romania: AI adoption data, local systems and where process automation pays off first.";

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
    siteName: "TurboSnail",
    locale: "en_GB",
    type: "website",
  },
};

// Newest first. Each entry is a folder in app/en/blog/.
const ARTICLES = [
  {
    slug: "ro-e-factura-foreign-companies",
    title: "RO e-Factura for foreign companies: what changes and how to automate invoice handling",
    date: "24 December 2026",
    excerpt: "Who is in scope (subsidiary, fixed establishment or VAT number only), how an invoice moves through ANAF's system, what changed on 1 January 2026 and how to automate the download, matching and exceptions.",
    tag: "e-Invoicing",
  },
  {
    slug: "how-to-choose-an-ai-consultant",
    title: "How to choose an AI consultant: what the work includes and what to ask",
    date: "23 December 2026",
    excerpt: "What an AI consultant does, the four things you should receive, questions to ask before you sign, red flags, how to measure the result and what should stay with your team.",
    tag: "AI consulting",
  },
  {
    slug: "chatgpt-company-data-gdpr",
    title: "Can employees use ChatGPT with company data? GDPR rules for EU businesses",
    date: "10 December 2026",
    excerpt: "Which data can go into an AI assistant, why a personal account is not a business plan, the contract you need, transfers outside the EU and a one-page policy for your team.",
    tag: "GDPR",
  },
  {
    slug: "ai-agents-small-business",
    title: "AI agents for small businesses: what actually works and what does not yet",
    date: "9 December 2026",
    excerpt: "What an AI agent is compared with a chatbot or an automation, the tasks that work today, where agents still fail, the risks and how to test one safely.",
    tag: "AI agents",
  },
  {
    slug: "ai-adoption-romania",
    title: "AI adoption in Romania: what the 2025 data shows and where companies should start",
    date: "7 December 2026",
    excerpt: "Romania has the lowest share of companies using AI in the EU. What the Eurostat data means for firms operating here, what counts as AI, and why integration comes first.",
    tag: "AI",
  },
];

export default function EnglishBlogIndex() {
  return (
    <main lang="en" style={{ fontFamily: "'Instrument Sans', sans-serif", background: "#0a0c14", color: "#eae8e3", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=Instrument+Sans:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        .hd { font-family: 'Outfit', sans-serif; }
        .ac { background: linear-gradient(135deg, #ff8c33, #ff6a00, #ff5500); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
        .tag { display: inline-block; padding: 5px 14px; border-radius: 100px; font-family: 'Outfit', sans-serif; font-size: 10px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; background: rgba(255,106,0,0.08); color: #ff6a00; border: 1px solid rgba(255,106,0,0.18); }
        .card { background: linear-gradient(160deg, #0f1119 0%, #0c0e15 100%); border: 1px solid #1a1d2a; border-radius: 20px; padding: 32px 28px; transition: all 0.4s cubic-bezier(0.22,1,0.36,1); text-decoration: none; display: block; }
        .card:hover { border-color: rgba(255,106,0,0.3); transform: translateY(-4px); box-shadow: 0 24px 60px rgba(255,106,0,0.1); }
        .card-title { font-family: 'Outfit', sans-serif; font-size: 22px; font-weight: 800; color: #eae8e3; margin: 14px 0 12px; line-height: 1.25; letter-spacing: -0.4px; }
        .card-excerpt { font-size: 15px; line-height: 1.7; color: #888899; }
        .card-date { font-size: 12px; color: #555566; margin-top: 20px; font-family: 'Outfit', sans-serif; }
        .read-more { display: inline-block; margin-top: 20px; font-size: 13px; color: #ff6a00; font-family: 'Outfit', sans-serif; font-weight: 600; }
        .dv { height: 1px; background: linear-gradient(90deg, transparent, rgba(255,106,0,0.15), transparent); max-width: 600px; margin: 0 auto; }
      `}</style>

      {/* NAV */}
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, background: "rgba(10,12,20,0.88)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(26,29,42,0.7)" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "0 20px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 68 }}>
          <Link href="/en" style={{ textDecoration: "none" }}>
            <img src="/turbosnail-logo.png" alt="TurboSnail" style={{ height: 48, width: "auto" }} />
          </Link>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <Link href="/en/ai-automation-services" style={{ fontSize: 14, color: "#888899", textDecoration: "none" }}>Services</Link>
            <Link href="/en/ai-consulting-romania#contact" style={{ background: "linear-gradient(135deg, #ff6a00, #ff5500)", color: "#fff", border: "none", padding: "11px 24px", borderRadius: 12, fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 13, textDecoration: "none" }}>
              Contact →
            </Link>
          </div>
        </div>
      </nav>

      {/* HEADER */}
      <section style={{ paddingTop: 120, paddingBottom: 64, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -100, left: "50%", transform: "translateX(-50%)", width: 700, height: 400, background: "radial-gradient(ellipse, rgba(255,106,0,0.07) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div style={{ maxWidth: 760, margin: "0 auto", padding: "0 20px", textAlign: "center", position: "relative", zIndex: 2 }}>
          <span className="tag">Blog</span>
          <h1 className="hd" style={{ fontSize: 44, fontWeight: 900, marginTop: 20, marginBottom: 16, letterSpacing: "-1.5px", lineHeight: 1.1 }}>
            <span className="ac">AI and automation</span><br />for companies in Romania
          </h1>
          <p style={{ fontSize: 17, lineHeight: 1.65, color: "#888899", maxWidth: 560, marginLeft: "auto", marginRight: "auto" }}>
            Practical articles in English for international teams with operations in Romania: what the data says, how local systems work and where automation pays off first.
          </p>
        </div>
      </section>

      <div className="dv" />

      {/* ARTICLES */}
      <section style={{ paddingTop: 64, paddingBottom: 100 }}>
        <div style={{ maxWidth: 820, margin: "0 auto", padding: "0 20px", display: "flex", flexDirection: "column", gap: 24 }}>
          {ARTICLES.map((article) => (
            <Link key={article.slug} href={`/en/blog/${article.slug}`} className="card">
              <span className="tag">{article.tag}</span>
              <div className="card-title">{article.title}</div>
              <div className="card-excerpt">{article.excerpt}</div>
              <div className="card-date">{article.date}</div>
              <span className="read-more">Read the article →</span>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ paddingBottom: 100, textAlign: "center" }}>
        <div style={{ maxWidth: 560, margin: "0 auto", padding: "0 20px" }}>
          <div style={{ background: "linear-gradient(160deg, #0f1119, #0c0e15)", border: "1px solid #1a1d2a", borderRadius: 20, padding: "44px 36px" }}>
            <h2 className="hd" style={{ fontSize: 28, fontWeight: 800, marginBottom: 14, letterSpacing: "-0.5px", lineHeight: 1.2, color: "#eae8e3" }}>
              Which process takes the most hours in your company?
            </h2>
            <p style={{ fontSize: 15, color: "#888899", lineHeight: 1.65, marginBottom: 28 }}>
              Tell us about one process and we will tell you whether it is worth automating first. We reply within two business days.
            </p>
            <Link href="/en/ai-consulting-romania#contact" style={{ display: "inline-block", background: "linear-gradient(135deg, #ff6a00, #ff5500)", color: "#fff", padding: "15px 30px", borderRadius: 12, fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 15, textDecoration: "none" }}>
              Tell us about one process →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
