import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "../../components/ContactForm";

const URL = "https://turbosnail.ro/servicii/integrare-crm";
const IBM_CRM = "https://www.ibm.com/think/topics/crm-integration";
const OBLIO_API = "https://www.oblio.eu/api";
const SMARTBILL_API = "https://api.smartbill.ro/";
const TITLE = "Integrare CRM cu site-ul, emailul și facturarea | TurboSnail";
const DESCRIPTION = "Integrare CRM pentru firme: legăm CRM-ul de formularele de pe site, email, telefonie, facturare și magazinul online, ca datele să intre o singură dată.";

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
    locale: "ro_RO",
    type: "website",
  },
};

const FOR_WHO = [
  { type: "Firme de servicii care primesc cereri de ofertă", detail: "Cererile vin prin formularul de pe site, pe email și la telefon, iar cineva le copiază în CRM la sfârșitul zilei, dacă are timp." },
  { type: "Magazine online", detail: "Comenzile și datele clienților stau în platforma magazinului, iar discuțiile cu clienții în altă parte, așa că nimeni nu vede tot istoricul." },
  { type: "Echipe de vânzări B2B", detail: "Ofertele se fac în Excel, facturile în programul de facturare, iar CRM-ul rămâne în urmă cu câteva săptămâni." },
  { type: "Firme cu recepție sau call center", detail: "Apelurile nu ajung în fișa clientului, așa că următorul coleg nu știe ce s-a discutat data trecută." },
];

const PROBLEMS = [
  { problem: "Aceleași date, introduse de trei ori", detail: "Numele clientului, firma și telefonul se scriu o dată în formular, o dată în CRM și încă o dată în programul de facturare. Fiecare copiere e o nouă șansă de greșeală." },
  { problem: "Cereri pierdute între canale", detail: "O cerere venită pe email seara ajunge în CRM a doua zi sau deloc. Cu integrarea, contactul apare în CRM imediat, cu sursa și mesajul lui." },
  { problem: "Vânzările nu văd facturile", detail: "Omul de vânzări nu știe dacă clientul a plătit ultima factură. Legătura cu programul de facturare aduce facturile și plățile în fișa clientului." },
  { problem: "Rapoarte asamblate de mână", detail: "Câte cereri au venit, de unde și câte au devenit clienți: cifrele există, dar sunt în patru locuri. Când sistemele sunt legate, raportul se face direct din CRM." },
];

const STEPS = [
  "Audit inițial: vedem de unde vin datele despre clienți și unde le copiază cineva de mână",
  "Harta datelor: stabilim care sistem e sursa pentru fiecare informație, de exemplu CUI-ul din facturare și sursa cererii din formular",
  "Conectarea: prin API-urile programelor sau prin instrumente de automatizare precum Make sau n8n",
  "Testare pe date reale, inclusiv duplicate, câmpuri lipsă și cazuri neobișnuite",
  "Lansare supravegheată: urmărim primele zile și ajustăm unde apar probleme",
  "Documentare și predare: conturile și fluxurile rămân pe numele firmei tale",
];

const FAQ = [
  { q: "Ce este integrarea CRM?", a: "Legătura dintre CRM și celelalte programe ale firmei, cum ar fi site-ul, emailul, telefonia, programul de facturare sau magazinul online, prin care datele despre clienți circulă automat, fără copiere de mână." },
  { q: "Trebuie să schimbăm CRM-ul ca să facem integrarea?", a: "De obicei nu. Pornim de la CRM-ul pe care îl folosiți deja și verificăm ce API sau conectori are. Recomandăm schimbarea doar dacă CRM-ul actual nu permite legăturile de care aveți nevoie." },
  { q: "Se poate lega CRM-ul de programul de facturare?", a: "Da, dacă programul de facturare are API sau un conector. Unele programe de facturare din România își publică documentația API, iar noi verificăm documentația programului vostru înainte de a promite o legătură." },
  { q: "Ce se întâmplă cu datele clienților?", a: "Datele circulă doar între sistemele firmei, prin conturi pe numele firmei. De la început stabilim ce date se mută, în ce direcție și cine are acces la ele." },
];

const serviceLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Integrare CRM",
  description: DESCRIPTION,
  url: URL,
  provider: {
    "@type": "Organization",
    name: "TurboSnail",
    url: "https://turbosnail.ro",
  },
  areaServed: { "@type": "Country", name: "România" },
  inLanguage: "ro-RO",
};

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

export default function IntegrareCrmPage() {
  return (
    <main style={{ fontFamily: "'Instrument Sans', sans-serif", background: "#0a0c14", color: "#eae8e3", minHeight: "100vh" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceLd) }} />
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
        .prose ul { margin: 0 0 20px 24px; }
        .prose ul li { font-size: 16px; line-height: 1.7; color: #a8a6a1; margin-bottom: 10px; }
        .faq-item { border-bottom: 1px solid #1a1d2a; padding: 22px 0; }
        .faq-item:last-child { border-bottom: none; }
        .faq-q { font-family: 'Outfit', sans-serif; font-size: 17px; font-weight: 700; color: #eae8e3; margin-bottom: 10px; }
        .faq-a { font-size: 15px; line-height: 1.7; color: #a8a6a1; }
        .card-list { display: flex; flex-direction: column; gap: 16px; margin: 24px 0; }
        .card-item { background: #0f1119; border: 1px solid #1a1d2a; border-radius: 12px; padding: 20px 24px; }
        .card-item-title { font-family: 'Outfit', sans-serif; font-size: 15px; font-weight: 700; color: #eae8e3; margin-bottom: 6px; }
        .card-item-detail { font-size: 14px; line-height: 1.65; color: #888899; }
        .steps-list { list-style: none; display: flex; flex-direction: column; gap: 12px; margin: 24px 0; counter-reset: steps; }
        .steps-list li { display: flex; align-items: flex-start; gap: 14px; font-size: 15px; line-height: 1.6; color: #a8a6a1; }
        .step-num { flex-shrink: 0; width: 28px; height: 28px; border-radius: 50%; background: rgba(255,106,0,0.1); border: 1px solid rgba(255,106,0,0.25); display: flex; align-items: center; justify-content: center; font-family: 'Outfit', sans-serif; font-size: 12px; font-weight: 700; color: #ff6a00; margin-top: 1px; }
        .divider { height: 1px; background: linear-gradient(90deg, transparent, rgba(255,106,0,0.12), transparent); max-width: 760px; margin: 0 auto; }
      `}</style>

      {/* NAV */}
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, background: "rgba(10,12,20,0.92)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(26,29,42,0.7)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 20px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
          <Link href="/" style={{ textDecoration: "none" }}>
            <img src="/turbosnail-logo.png" alt="TurboSnail" style={{ height: 46, width: "auto" }} />
          </Link>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <Link href="/servicii" style={{ fontSize: 14, color: "#888899", textDecoration: "none" }}>Servicii</Link>
            <Link href="/blog" style={{ fontSize: 14, color: "#888899", textDecoration: "none" }}>Blog</Link>
            <Link href="/#contact" style={{ background: "linear-gradient(135deg, #ff8c33, #ff6a00)", color: "#fff", borderRadius: 10, fontFamily: "'Outfit', sans-serif", fontWeight: 700, padding: "10px 22px", fontSize: 13, textDecoration: "none" }}>
              Înscrie-te →
            </Link>
          </div>
        </div>
      </nav>

      {/* HEADER */}
      <section style={{ paddingTop: 120, paddingBottom: 60 }}>
        <div className="mx">
          <div style={{ display: "inline-block", background: "rgba(255,106,0,0.1)", border: "1px solid rgba(255,106,0,0.25)", borderRadius: 100, padding: "6px 16px", fontSize: 11, fontWeight: 700, color: "#ff6a00", letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 24, fontFamily: "'Outfit', sans-serif" }}>
            INTEGRARE CRM
          </div>
          <h1 className="hd" style={{ fontSize: 44, fontWeight: 900, lineHeight: 1.1, letterSpacing: -1, marginBottom: 24 }}>
            Integrare CRM cu site-ul, emailul, telefonia și facturarea
          </h1>
          <p style={{ fontSize: 19, color: "#a8a6a1", lineHeight: 1.65, maxWidth: 620, marginBottom: 36 }}>
            Integrare CRM înseamnă să legi CRM-ul de programele pe care firma le folosește deja, ca datele despre clienți să circule singure între ele. Un CRM este programul în care ții evidența clienților și a discuțiilor cu ei: cine sunt, ce au cerut, ce oferte au primit și ce urmează. Fără integrare, cineva copiază de mână datele din formulare, emailuri și facturi. Cu integrare, fiecare informație intră o singură dată.
          </p>
          <a href="#inscriere" style={{ background: "linear-gradient(135deg, #ff8c33, #ff6a00)", color: "#fff", borderRadius: 10, fontFamily: "'Outfit', sans-serif", fontWeight: 700, padding: "15px 32px", fontSize: 15, textDecoration: "none", display: "inline-block" }}>
            Înscrie-te pe lista de așteptare →
          </a>
        </div>
      </section>

      <div className="divider" />

      {/* FOR WHO */}
      <section style={{ paddingTop: 56, paddingBottom: 48 }}>
        <div className="mx">
          <h2 className="hd" style={{ fontSize: 26, fontWeight: 800, marginBottom: 24, letterSpacing: -0.5 }}>Pentru cine e potrivită integrarea CRM</h2>
          <div className="card-list">
            {FOR_WHO.map((item, i) => (
              <div key={i} className="card-item">
                <div className="card-item-title">{item.type}</div>
                <div className="card-item-detail">{item.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* PROBLEMS */}
      <section style={{ paddingTop: 56, paddingBottom: 48 }}>
        <div className="mx">
          <h2 className="hd" style={{ fontSize: 26, fontWeight: 800, marginBottom: 24, letterSpacing: -0.5 }}>Probleme pe care le rezolvă integrarea CRM</h2>
          <div className="card-list">
            {PROBLEMS.map((item, i) => (
              <div key={i} className="card-item">
                <div className="card-item-title">{item.problem}</div>
                <div className="card-item-detail">{item.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* CONTENT */}
      <article className="prose mx" style={{ paddingTop: 56, paddingBottom: 24 }}>
        <h2>Ce înseamnă integrarea CRM, pe scurt</h2>
        <p>
          Dacă nu folosiți încă un CRM, ghidul nostru despre <Link href="/blog/ce-inseamna-crm">ce înseamnă CRM</Link> explică ce face și când merită. <a href={IBM_CRM} target="_blank" rel="noopener noreferrer">IBM</a> descrie integrarea CRM ca legătura dintre CRM și alte platforme, aplicații și surse de date, pentru schimbul automat de date, făcută de obicei prin API-uri, platforme de integrare sau conectori gata făcuți. Un API este o interfață prin care un program poate trimite și citi date dintr-un alt program, fără ca un om să copieze ceva.
        </p>
        <p>
          Integrarea e baza pentru <Link href="/blog/automatizare-crm">automatizarea CRM-ului</Link>: întâi datele ajung singure în CRM, apoi CRM-ul poate trimite singur remindere, follow-up și rapoarte.
        </p>

        <h2>Ce integrăm</h2>
        <ul>
          <li><strong>Formularele de pe site.</strong> Fiecare cerere devine un contact nou în CRM, cu mesajul, pagina de pe care a venit și omul care o preia.</li>
          <li><strong>Emailul.</strong> Mesajele de la clienți ajung în fișa lor, iar cererile noi pot crea singure un contact sau o oportunitate.</li>
          <li><strong>Telefonia.</strong> Apelurile, durata lor și, unde e cazul, înregistrările ajung în fișa clientului. Detaliile sunt în articolul despre <Link href="/blog/integrare-crm-telefonie">integrarea CRM cu telefonia</Link>.</li>
          <li><strong>Programul de facturare.</strong> Facturile și plățile apar în fișa clientului, iar un client nou din CRM nu mai e scris încă o dată la facturare. Unele programe de facturare din România își publică documentația API: <a href={OBLIO_API} target="_blank" rel="noopener noreferrer">Oblio</a> descrie un API pentru emiterea și vizualizarea facturilor, iar <a href={SMARTBILL_API} target="_blank" rel="noopener noreferrer">SmartBill</a> are o referință API publică. Pentru programul vostru verificăm documentația înainte de a promite o legătură.</li>
          <li><strong>Magazinul online.</strong> Comenzile și clienții intră în CRM, ca echipa să vadă tot istoricul și să facă follow-up după cumpărare.</li>
        </ul>

        <h2>Cum lucrăm la o integrare CRM</h2>
        <ol className="steps-list">
          {STEPS.map((step, i) => (
            <li key={i}>
              <span className="step-num">{i + 1}</span>
              <span>{step}</span>
            </li>
          ))}
        </ol>

        <h2>Integrare CRM: ce nu promitem</h2>
        <p>
          Nu orice program se poate lega de orice CRM. Înainte de a începe, verificăm dacă sistemele voastre au API sau conectori și ce date lasă să iasă. Dacă o legătură nu se poate face, vă spunem de la început, nu după ce proiectul a pornit. Integrarea CRM face parte din serviciile noastre de <a href="https://turbosnail.ro">automatizări AI</a> pentru firme din România, iar pe pagina principală le găsești și pe celelalte.
        </p>
      </article>

      <div className="divider" />

      {/* FAQ */}
      <section style={{ paddingTop: 56, paddingBottom: 56 }}>
        <div className="mx">
          <h2 className="hd" style={{ fontSize: 28, fontWeight: 800, marginBottom: 32, letterSpacing: -0.5 }}>Întrebări frecvente</h2>
          <div>
            {FAQ.map((item, i) => (
              <div key={i} className="faq-item">
                <div className="faq-q">{item.q}</div>
                <div className="faq-a">{item.a}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* CTA */}
      <section id="inscriere" style={{ paddingTop: 72, paddingBottom: 96, textAlign: "center", scrollMarginTop: 80 }}>
        <div className="mx">
          <h2 className="hd" style={{ fontSize: 34, fontWeight: 900, letterSpacing: -0.8, marginBottom: 16 }}>Vrei datele clienților într-un singur loc?</h2>
          <p style={{ fontSize: 17, color: "#a8a6a1", marginBottom: 36, lineHeight: 1.65 }}>
            Preluăm un număr limitat de firme în fiecare lună. Înscrie-te pe lista de așteptare și îți scriem în cel mult 2 zile lucrătoare pentru auditul inițial de 30 de minute, fără obligații.
          </p>
          <div style={{ maxWidth: 520, margin: "0 auto" }}>
            <ContactForm formular="Listă de așteptare" serviciu="Integrare CRM" />
          </div>
        </div>
      </section>
    </main>
  );
}
