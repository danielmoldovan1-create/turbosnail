import type { Metadata } from "next";
import Link from "next/link";
import { SECTORS } from "./data";

const URL = "https://turbosnail.ro/en/sectors";
const TITLE = "AI Automation by Sector: What We Automate | TurboSnail";
const DESCRIPTION = "AI automation by sector for companies in Romania: dental clinics, real estate, accounting firms, manufacturers and auto parts. What we automate in each one.";
const EUROSTAT_AI = "https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20251211-2";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: URL,
    languages: {
      en: URL,
      "ro-RO": "https://turbosnail.ro/domenii",
    },
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    siteName: "TurboSnail",
    locale: "en_GB",
    alternateLocale: ["ro_RO"],
    type: "website",
  },
};

export default function SectorsIndex() {
  return (
    <main lang="en" style={{ fontFamily: "'Instrument Sans', sans-serif", background: "#0a0c14", color: "#eae8e3", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=Instrument+Sans:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        .hd { font-family: 'Outfit', sans-serif; }
        .mx { max-width: 1100px; margin: 0 auto; padding: 0 20px; }
        .intro a { color: #ff6a00; text-decoration: none; border-bottom: 1px solid rgba(255,106,0,0.3); }
        .grid { display: grid; grid-template-columns: 1fr; gap: 16px; }
        .sector { display: block; background: linear-gradient(160deg, #0f1119 0%, #0c0e15 100%); border: 1px solid #1a1d2a; border-radius: 18px; padding: 26px 24px; text-decoration: none; transition: border-color 0.3s, transform 0.3s; }
        .sector:hover { border-color: rgba(255,106,0,0.3); transform: translateY(-3px); }
        .sector-n { font-family: 'Outfit', sans-serif; font-size: 20px; font-weight: 800; color: #eae8e3; margin-bottom: 10px; letter-spacing: -0.3px; }
        .sector-s { font-size: 15px; line-height: 1.65; color: #888899; }
        .sector-m { display: inline-block; margin-top: 16px; font-family: 'Outfit', sans-serif; font-size: 13px; font-weight: 600; color: #ff6a00; }
        .ctas { display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; margin-top: 22px; }
        .btn-p { display: inline-flex; align-items: center; justify-content: center; background: linear-gradient(135deg, #ff8c33, #ff6a00); color: #fff; border-radius: 10px; font-family: 'Outfit', sans-serif; font-weight: 700; padding: 14px 24px; font-size: 15px; text-decoration: none; }
        .btn-s { display: inline-flex; align-items: center; justify-content: center; color: #ff6a00; border: 1px solid rgba(255,106,0,0.35); background: rgba(255,255,255,0.03); border-radius: 10px; font-family: 'Outfit', sans-serif; font-weight: 600; padding: 13px 22px; font-size: 15px; text-decoration: none; }
        .btn-p:focus-visible, .btn-s:focus-visible, .sector:focus-visible, .intro a:focus-visible { outline: 2px solid #ff6a00; outline-offset: 2px; }
        @media (min-width: 720px) { .grid { grid-template-columns: 1fr 1fr; } }
        @media (min-width: 1040px) { .grid { grid-template-columns: 1fr 1fr 1fr; } }
      `}</style>

      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, background: "rgba(10,12,20,0.92)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(26,29,42,0.7)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 20px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
          <Link href="/en" style={{ textDecoration: "none" }}>
            <img src="/turbosnail-logo.png" alt="TurboSnail" style={{ height: 46, width: "auto" }} />
          </Link>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <Link href="/en/blog" style={{ fontSize: 14, color: "#888899", textDecoration: "none" }}>Blog</Link>
            <Link href="/domenii" hrefLang="ro" lang="ro" style={{ fontSize: 14, color: "#888899", textDecoration: "none" }}>Română</Link>
            <Link href="/en/ai-consulting-romania#contact" style={{ background: "linear-gradient(135deg, #ff8c33, #ff6a00)", color: "#fff", borderRadius: 10, fontFamily: "'Outfit', sans-serif", fontWeight: 700, padding: "10px 22px", fontSize: 13, textDecoration: "none" }}>
              Contact →
            </Link>
          </div>
        </div>
      </nav>

      <section style={{ paddingTop: 112, paddingBottom: 88 }}>
        <div className="mx">
          <div style={{ textAlign: "center", maxWidth: 680, margin: "0 auto 44px" }}>
            <p style={{ fontSize: 11, fontWeight: 700, color: "#ff6a00", letterSpacing: 2, textTransform: "uppercase", fontFamily: "'Outfit', sans-serif", marginBottom: 16 }}>SECTORS</p>
            <h1 className="hd" style={{ fontSize: "clamp(30px, 7vw, 46px)", fontWeight: 900, letterSpacing: -1, lineHeight: 1.12, marginBottom: 20 }}>
              AI automation by sector: what it looks like in a company like yours
            </h1>
            <p className="intro" style={{ fontSize: 17, color: "#a8a6a1", lineHeight: 1.65 }}>
              Only 5.2% of companies in Romania with at least 10 employees used AI in 2025, the lowest share in the EU, against an EU average of 20.0% (<a href={EUROSTAT_AI} target="_blank" rel="noopener noreferrer">Eurostat</a>). &ldquo;AI&rdquo; means little until you see an example from your own sector. Below are five sectors, each with its problems, the flows we automate and the details that matter, including for teams that work with clients from abroad.
            </p>
          </div>

          <div className="grid">
            {SECTORS.map((s) => (
              <Link key={s.slug} href={`/en/sectors/${s.slug}`} className="sector">
                <div className="sector-n">{s.name}</div>
                <p className="sector-s">{s.summary.charAt(0).toUpperCase() + s.summary.slice(1)}</p>
                <span className="sector-m">See what we automate →</span>
              </Link>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: 56, padding: "32px 24px", borderRadius: 20, border: "1px solid rgba(255,106,0,0.25)", background: "linear-gradient(180deg, rgba(255,106,0,0.06), rgba(255,106,0,0.02))" }}>
            <h2 className="hd" style={{ fontSize: 26, fontWeight: 800, letterSpacing: -0.5, marginBottom: 10 }}>Your sector is not on the list?</h2>
            <p style={{ fontSize: 16, color: "#a8a6a1", lineHeight: 1.65, maxWidth: 560, margin: "0 auto" }}>
              The same problems appear in almost every company: requests that wait, data typed twice, clients forgotten after the first conversation. Tell us about one process, or check first how visible your company is in AI assistants.
            </p>
            <div className="ctas">
              <Link href="/en/ai-consulting-romania#contact" className="btn-p">Tell us about one process →</Link>
              <Link href="/en/visibility-test" className="btn-s">Take the visibility test</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
