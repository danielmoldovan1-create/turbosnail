import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Blog - Automatizări AI pentru Afaceri | TurboSnail",
  description: "Articole practice despre automatizări AI, inteligență artificială și digitalizare pentru antreprenori din România. Fără jargon, cu exemple concrete.",
  openGraph: {
    title: "Blog - Automatizări AI pentru Afaceri | TurboSnail",
    description: "Articole practice despre automatizări AI, inteligență artificială și digitalizare pentru antreprenori din România.",
    url: "https://turbosnail.ro/blog",
    siteName: "TurboSnail",
    locale: "ro_RO",
    type: "website",
  },
};

const ARTICLES = [
  {
    slug: "automatizare-procese-hr",
    title: "Automatizare procese HR: ce preiei automat, de la angajare la plecare, și ce rămâne la oameni",
    date: "22 decembrie 2026",
    excerpt: "Concedii, pontaj, adeverințe, angajări și plecări, datele pentru contabil și reminderele pentru termene: ce automatizezi întâi în HR, ce face REGES-ONLINE și ce decizii rămân la oameni.",
    tag: "Automatizare",
  },
  {
    slug: "integrare-crm-telefonie",
    title: "Integrare CRM telefonie: cum ajung apelurile singure în CRM și ce automatizezi întâi",
    date: "8 decembrie 2026",
    excerpt: "Apelurile pierdute devin sarcini, fiecare convorbire apare în fișa clientului, iar agentul sună direct din CRM. Ce automatizezi întâi și ce verifici la înregistrarea convorbirilor.",
    tag: "Automatizare",
  },
  {
    slug: "automatizarea-fortei-de-vanzari",
    title: "Automatizarea forței de vânzări: ce face un soft pentru agenții de teren și ce automatizezi întâi",
    date: "1 decembrie 2026",
    excerpt: "Comenzi de pe telefon direct în facturare, stocuri și prețuri la zi pe teren, istoricul clientului și rapoarte: ce automatizezi întâi, unde ajută AI-ul și ce rămâne la agent.",
    tag: "Automatizare",
  },
  {
    slug: "integrare-procese-interne",
    title: "Integrare procese interne: cum faci ca datele să circule singure prin firmă",
    date: "28 noiembrie 2026",
    excerpt: "Cum legi vânzările, facturarea, stocurile și HR-ul ca datele să circule singure, în ce ordine faci legăturile, ce verifici înainte și cum măsori dacă a meritat.",
    tag: "Automatizare",
  },
  {
    slug: "automatizare-procese-contabile",
    title: "Automatizare procese contabile: ce automatizezi în contabilitatea firmei",
    date: "17 noiembrie 2026",
    excerpt: "Facturile primite, plățile, încasările, extrasul de cont și actele pentru contabil: în ce ordine le automatizezi, cum ajută e-Factura și ce rămâne la contabil.",
    tag: "Automatizare",
  },
  {
    slug: "vizibilitate-ai",
    title: "Vizibilitate AI: cum apare firma ta în răspunsurile ChatGPT, Gemini și Copilot",
    date: "12 noiembrie 2026",
    excerpt: "De unde își iau asistenții AI informațiile, ce poate face o firmă ca să apară în răspunsuri, cum îți verifici singur vizibilitatea și ce promisiuni să eviți.",
    tag: "AI",
  },
  {
    slug: "automatizare-crm",
    title: "Automatizare CRM: ce automatizezi în CRM-ul firmei și de unde începi",
    date: "10 noiembrie 2026",
    excerpt: "Șapte automatizări CRM în ordinea în care merită făcute, unde ajută AI-ul, reguli în CRM sau o platformă separată, greșelile care strică totul și cum măsori rezultatul.",
    tag: "Automatizare",
  },
  {
    slug: "platforme-de-automatizare",
    title: "Platforme de automatizare: cum alegi între Make, n8n, Zapier și Power Automate",
    date: "5 noiembrie 2026",
    excerpt: "Ce face o platformă de automatizare, ce verifici înainte să alegi (aplicații, cine o întreține, unde stau datele) și când se potrivesc Make, n8n, Zapier sau Power Automate.",
    tag: "Automatizare",
  },
  {
    slug: "ce-inseamna-crm",
    title: "Ce înseamnă CRM și ce poți automatiza în el",
    date: "3 noiembrie 2026",
    excerpt: "Ce face un CRM, semnele că firma ta are nevoie de unul, de ce eșuează multe proiecte CRM și ce poți automatiza în el ca să nu mai introduci date de mână.",
    tag: "Vânzări",
  },
  {
    slug: "gdpr-ai-firma",
    title: "GDPR și AI în firmă: ce ai voie să faci cu datele clienților",
    date: "29 octombrie 2026",
    excerpt: "Ce date poți pune într-un instrument AI, pe ce bază legală, ce contract îți trebuie cu furnizorul, ce scrii în politica internă și când ai nevoie de avocat sau de DPO.",
    tag: "AI",
  },
  {
    slug: "ai-act-chatbot-firme",
    title: "AI Act: ce trebuie să facă firma ta dacă are chatbot",
    date: "27 octombrie 2026",
    excerpt: "De la 2 august 2026, oamenii trebuie să afle că vorbesc cu un AI. Cine răspunde când chatbotul e făcut de altcineva, ce s-a amânat și ce pași faci.",
    tag: "AI",
  },
  {
    slug: "agenti-ai-reguli-siguranta",
    title: "Agenți AI în firmă: reguli ca să nu-ți scape de sub control",
    date: "22 octombrie 2026",
    excerpt: "Cinci reguli pentru o firmă mică: aprobare umană la acțiunile riscante, plafoane de volum și buget, jurnal, test pe date de probă și oprire de urgență.",
    tag: "AI",
  },
  {
    slug: "automatizare-documente",
    title: "Automatizare documente: facturi, contracte și acte citite automat",
    date: "19 octombrie 2026",
    excerpt: "Ce documente merită automatizate primele, cum citește AI-ul facturile și contractele, unde rămâne nevoie de om și cum pornești cu un singur flux.",
    tag: "Automatizare",
  },
  {
    slug: "ce-este-un-agent-ai",
    title: "Ce este un agent AI și prin ce diferă de un chatbot sau de o automatizare",
    date: "15 octombrie 2026",
    excerpt: "Explicat simplu: ce face un agent AI, prin ce diferă de un chatbot și de o automatizare clasică și cum îți dai seama dacă firma ta are nevoie de unul.",
    tag: "AI",
  },
  {
    slug: "automatizare-date",
    title: "Automatizare date: cum scapi de introducerea manuală și de copy-paste",
    date: "15 octombrie 2026",
    excerpt: "Ce înseamnă automatizarea datelor, ce fluxuri merită făcute primele și ce trebuie pregătit ca să nu muți haosul dintr-o aplicație în alta.",
    tag: "Automatizare",
  },
  {
    slug: "intreaba-inteligenta-artificiala",
    title: "Întreabă inteligența artificială: unde, cum și ce să nu-i spui niciodată",
    date: "10 octombrie 2026",
    excerpt: "Ce asistent AI poți folosi în română, cum formulezi întrebarea ca să primești un răspuns util și ce date nu trebuie să ajungă într-un chat cu AI.",
    tag: "Ghid",
  },
  {
    slug: "cum-sa-automatizezi-emailurile-firmei",
    title: "Cum să automatizezi emailurile firmei: ce preiei automat și ce rămâne personal",
    date: "7 octombrie 2026",
    excerpt: "Ce emailuri merită automatizate primele, ce trebuie să rămână scris de un om și cum pornești în 4 pași, fără să riști relația cu clienții.",
    tag: "Automatizare",
  },
  {
    slug: "agent-ai-pentru-vanzari-romania",
    title: "Agent AI pentru vânzări în România: ce face concret și când merită",
    date: "7 octombrie 2026",
    excerpt: "Ce face un agent AI pentru echipa de vânzări, ce nu poate face încă și cum îl implementezi pas cu pas, fără să strici procesul care funcționează.",
    tag: "Vânzări",
  },
  {
    slug: "cold-email-b2b-romania-ghid-complet",
    title: "Cold Email B2B în România: ghid complet pentru 2026",
    date: "12 august 2026",
    excerpt: "Cum configurezi infrastructura de email, cum scrii secvențe care primesc răspuns și ce instrumente funcționează pentru prospectare B2B în România.",
    tag: "Outbound",
  },
  {
    slug: "automatizare-rapoarte-saptamanale-lunare",
    title: "Cum automatizezi rapoartele săptămânale și lunare ale firmei",
    date: "29 aprilie 2026",
    excerpt: "Ce rapoarte automatizezi primele, ce instrumente folosești și pașii concreți de implementare pentru raportarea periodică.",
    tag: "Automatizare",
  },
  {
    slug: "consultanta-ai-ce-include-cum-alegi",
    title: "Consultanță AI pentru firme: ce include și cum alegi consultantul potrivit",
    date: "29 aprilie 2026",
    excerpt: "Ce include un angajament real de consultanță AI, cum evaluezi un consultant și ce greșeli fac frecvent antreprenorii.",
    tag: "Consultanță",
  },
  {
    slug: "automatizare-completa-afacere",
    title: "Automatizarea completă a unei afaceri: de unde începi",
    date: "22 aprilie 2026",
    excerpt: "Cum treci pas cu pas de la procese manuale la sisteme conectate și cum măsori impactul real, fără teorie și fără hype.",
    tag: "Ghid",
  },
  {
    slug: "automatizare-procese-firme",
    title: "Automatizare procese pentru firme: ghid pentru IMM-uri din România",
    date: "22 aprilie 2026",
    excerpt: "Cum automatizezi procesele din contabilitate, HR și vânzări într-un IMM, cu pași clari de implementare.",
    tag: "Automatizare",
  },
  {
    slug: "sisteme-control-procese-afaceri",
    title: "Sisteme de control pentru procesele critice de business",
    date: "22 aprilie 2026",
    excerpt: "Monitorizare, alerte și audit automat pentru procesele de care depinde firma: cum le implementezi ca manager.",
    tag: "Ghid",
  },
  {
    slug: "chatbot-ai-pentru-site-romania",
    title: "Chatbot AI pentru site România: ce face concret și cum alegi unul care funcționează",
    date: "23 aprilie 2026",
    excerpt: "Cum funcționează un chatbot AI pe site, ce procese preia, ce întrebări pui unui furnizor și cum măsori rezultatele.",
    tag: "AI",
  },
  {
    slug: "automatizare-procese-afaceri-romania",
    title: "Automatizare Procese Afaceri România: Ghid Practic pentru Firme în 2026",
    date: "19 aprilie 2026",
    excerpt: "Cum identifici procesele repetitive din firma ta, ce instrumente funcționează cu adevărat și cât timp economisești concret prin automatizare. Fără teorie, fără promisiuni.",
    tag: "Automatizare",
  },
  {
    slug: "automatizari-ai-pentru-afaceri-romania",
    title: "Automatizări AI pentru Afaceri: Ghid Complet România 2026",
    date: "13 aprilie 2026",
    excerpt: "Ce procese poți automatiza cu AI, de unde începi și cât durează implementarea, cu exemple concrete pentru afaceri din România.",
    tag: "AI",
  },
  {
    slug: "ce-este-inteligenta-artificiala",
    title: "Ce este Inteligența Artificială și Cum Transformă Afacerile în 2026",
    date: "13 aprilie 2026",
    excerpt: "Ghid complet despre inteligența artificială pentru antreprenori din România. Cum funcționează AI-ul, ce poate face pentru afacerea ta și cum începi implementarea.",
    tag: "Ghid",
  },
];

export default function BlogIndex() {
  return (
    <main style={{ fontFamily: "'Instrument Sans', sans-serif", background: "#0a0c14", color: "#eae8e3", minHeight: "100vh" }}>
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
          <Link href="/" style={{ textDecoration: "none" }}>
            <img src="/turbosnail-logo.png" alt="TurboSnail" style={{ height: 48, width: "auto" }} />
          </Link>
          <Link href="/#contact" style={{ background: "linear-gradient(135deg, #ff6a00, #ff5500)", color: "#fff", border: "none", padding: "11px 24px", borderRadius: 12, fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 13, textDecoration: "none" }}>
            Înscrie-te →
          </Link>
        </div>
      </nav>

      {/* HEADER */}
      <section style={{ paddingTop: 120, paddingBottom: 64, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -100, left: "50%", transform: "translateX(-50%)", width: 700, height: 400, background: "radial-gradient(ellipse, rgba(255,106,0,0.07) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div style={{ maxWidth: 760, margin: "0 auto", padding: "0 20px", textAlign: "center", position: "relative", zIndex: 2 }}>
          <span className="tag">Resurse gratuite</span>
          <h1 className="hd" style={{ fontSize: 44, fontWeight: 900, marginTop: 20, marginBottom: 16, letterSpacing: "-1.5px", lineHeight: 1.1 }}>
            Blog: <span className="ac">Automatizări AI</span><br />pentru Afaceri
          </h1>
          <p style={{ fontSize: 17, lineHeight: 1.65, color: "#888899", maxWidth: 520, marginLeft: "auto", marginRight: "auto" }}>
            Articole practice despre automatizare, AI și digitalizare pentru antreprenori din România. Fără jargon, cu exemple concrete.
          </p>
        </div>
      </section>

      <div className="dv" />

      {/* ARTICLES */}
      <section style={{ paddingTop: 64, paddingBottom: 100 }}>
        <div style={{ maxWidth: 820, margin: "0 auto", padding: "0 20px", display: "flex", flexDirection: "column", gap: 24 }}>
          {ARTICLES.map((article) => (
            <Link key={article.slug} href={`/blog/${article.slug}`} className="card">
              <span className="tag">{article.tag}</span>
              <div className="card-title">{article.title}</div>
              <div className="card-excerpt">{article.excerpt}</div>
              <div className="card-date">{article.date}</div>
              <span className="read-more">Citește articolul →</span>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ paddingBottom: 100, textAlign: "center" }}>
        <div style={{ maxWidth: 560, margin: "0 auto", padding: "0 20px" }}>
          <div style={{ background: "linear-gradient(160deg, #0f1119, #0c0e15)", border: "1px solid #1a1d2a", borderRadius: 20, padding: "44px 36px" }}>
            <p className="hd" style={{ fontSize: 12, fontWeight: 700, color: "#ff6a00", letterSpacing: 2, textTransform: "uppercase", marginBottom: 16 }}>Gata să automatizezi?</p>
            <h2 className="hd" style={{ fontSize: 28, fontWeight: 800, marginBottom: 14, letterSpacing: "-0.5px", lineHeight: 1.2, color: "#eae8e3" }}>
              Vorbește cu echipa TurboSnail
            </h2>
            <p style={{ fontSize: 15, color: "#888899", lineHeight: 1.65, marginBottom: 28 }}>
              Audit gratuit, 30 de minute. Îți arătăm ce procese din firma ta pot fi automatizate și cu ce impact real.
            </p>
            <Link href="/#contact" style={{ display: "inline-block", background: "linear-gradient(135deg, #ff6a00, #ff5500)", color: "#fff", padding: "15px 30px", borderRadius: 12, fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 15, textDecoration: "none" }}>
              Înscrie-te pe lista de așteptare →
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
