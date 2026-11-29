import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "../components/ContactForm";

const TITLE = "Consultanță AI București: lucrăm online cu firma ta | TurboSnail";
const DESCRIPTION = "Consultanță AI București pentru IMM-uri: lucrăm online, pe aplicațiile pe care le ai deja, și primești un plan scris cu ce automatizezi întâi.";
const URL = "https://turbosnail.ro/consultanta-ai-bucuresti";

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

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Consultanță AI București",
  serviceType: "Consultanță AI",
  description: DESCRIPTION,
  url: URL,
  provider: {
    "@type": "Organization",
    "@id": "https://turbosnail.ro/#organization",
    name: "TurboSnail",
    url: "https://turbosnail.ro",
  },
  areaServed: { "@type": "City", name: "București" },
  inLanguage: "ro-RO",
};

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Trebuie să ne întâlnim la sediu?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Nu. Lucrăm de la distanță cu firme din București și din toată țara: discuțiile, analiza proceselor și discuția despre plan se fac online. Sediul nostru e în Timișoara.",
      },
    },
    {
      "@type": "Question",
      name: "Avem nevoie de anumite aplicații ca să începem?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Nu. Pornim de la ce folosiți deja: email, program de facturare, CRM, tabele. Dacă nu aveți încă instrumente pentru o parte din procese, vă recomandăm ce se potrivește firmei voastre.",
      },
    },
    {
      "@type": "Question",
      name: "Ce primim la final?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Un plan scris: ce procese automatizați, în ce ordine, cu ce instrumente și ce rămâne la oameni. Îl implementați cu echipa voastră sau preluăm noi implementarea. Nu aveți nicio obligație după audit.",
      },
    },
    {
      "@type": "Question",
      name: "Cum ne înscriem?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Completezi formularul de pe această pagină și intri pe lista de așteptare. Preluăm un număr limitat de firme în fiecare lună, iar în cel mult 2 zile lucrătoare îți scriem dacă putem prelua firma ta luna aceasta.",
      },
    },
  ],
};

const STEPS = [
  {
    n: 1,
    title: "Discuția inițială, online",
    detail: "Ne povestești cum circulă prin firmă o comandă, o factură sau o cerere de la un client: cine o primește, unde o notează și cui o trimite mai departe. Dacă vrei, ne arăți pe ecran aplicațiile în care lucrați.",
  },
  {
    n: 2,
    title: "Analiza proceselor",
    detail: "Notăm pașii care se repetă, cât timp iau, așa cum îl estimează oamenii care îi fac, și ce se poate lega sau automatiza cu aplicațiile pe care le aveți deja.",
  },
  {
    n: 3,
    title: "Planul scris",
    detail: "Primești un document cu ce automatizezi întâi, în ce ordine, cu ce instrumente și ce rămâne la oameni.",
  },
  {
    n: 4,
    title: "Discuția despre plan",
    detail: "Trecem împreună prin plan, tot online, și stabilim ce urmează: îl implementezi cu echipa ta sau preluăm noi implementarea.",
  },
];

const PREP = [
  {
    title: "Lista aplicațiilor",
    detail: "Emailul, programul de facturare, CRM-ul, tabelele și aplicațiile de mesagerie pe care le folosiți cu clienții.",
  },
  {
    title: "Două sau trei procese care vă iau cel mai mult timp",
    detail: "Și cine le face. Nu trebuie să fie descrise complet, doar sincer.",
  },
  {
    title: "Un exemplu real",
    detail: "O comandă, o factură sau o cerere de ofertă de săptămâna trecută, de la primul mesaj până la final.",
  },
  {
    title: "Ce ați încercat deja",
    detail: "Programe, abonamente la instrumente AI sau automatizări care n-au mers. Ne spun la fel de mult ca cele care merg.",
  },
];

export default function ConsultantaAIBucurestiPage() {
  return (
    <main style={{ fontFamily: "'Instrument Sans', sans-serif", background: "#0a0c14", color: "#eae8e3", minHeight: "100vh" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=Instrument+Sans:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        .hd { font-family: 'Outfit', sans-serif; }
        .mx { max-width: 760px; margin: 0 auto; padding: 0 20px; }
        .prose p { font-size: 17px; line-height: 1.75; color: #a8a6a1; margin-bottom: 20px; }
        .prose strong { color: #eae8e3; font-weight: 600; }
        .prose a { color: #ff6a00; text-decoration: none; border-bottom: 1px solid rgba(255,106,0,0.3); }
        .prose a:hover { border-bottom-color: #ff6a00; }
        .prose ul { margin: 0 0 20px 24px; }
        .prose ul li { font-size: 16px; line-height: 1.7; color: #a8a6a1; margin-bottom: 8px; }
        .faq-item { border-bottom: 1px solid #1a1d2a; padding: 22px 0; }
        .faq-item:last-child { border-bottom: none; }
        .faq-q { font-family: 'Outfit', sans-serif; font-size: 17px; font-weight: 700; color: #eae8e3; margin-bottom: 10px; }
        .faq-a { font-size: 15px; line-height: 1.7; color: #a8a6a1; }
        .card-item { background: #0f1119; border: 1px solid #1a1d2a; border-radius: 12px; padding: 20px 24px; margin-bottom: 12px; }
        .card-item-title { font-family: 'Outfit', sans-serif; font-size: 15px; font-weight: 700; color: #eae8e3; margin-bottom: 6px; }
        .card-item-detail { font-size: 14px; line-height: 1.65; color: #888899; }
        .step-num { flex-shrink: 0; width: 32px; height: 32px; border-radius: 50%; background: rgba(255,106,0,0.1); border: 1px solid rgba(255,106,0,0.25); display: flex; align-items: center; justify-content: center; font-family: 'Outfit', sans-serif; font-size: 13px; font-weight: 700; color: #ff6a00; margin-top: 2px; }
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
            <a href="/blog" style={{ fontSize: 14, color: "#888899", textDecoration: "none" }}>Blog</a>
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
            CONSULTANȚĂ AI · BUCUREȘTI
          </div>
          <h1 className="hd" style={{ fontSize: 44, fontWeight: 900, lineHeight: 1.1, letterSpacing: -1, marginBottom: 24 }}>
            Consultanță AI București: află ce merită automatizat în firma ta
          </h1>
          <p style={{ fontSize: 19, color: "#a8a6a1", lineHeight: 1.65, maxWidth: 620, marginBottom: 36 }}>
            Consultanța AI pentru o firmă din București pornește de la o întrebare simplă: unde pierde echipa cel mai mult timp pe muncă repetitivă și ce se poate face, concret, cu aplicațiile pe care le aveți deja? Lucrăm de la distanță: sediul nostru e în Timișoara, iar discuțiile și analiza proceselor se fac online.
          </p>
          <a href="#lista-de-asteptare" style={{ background: "linear-gradient(135deg, #ff8c33, #ff6a00)", color: "#fff", borderRadius: 10, fontFamily: "'Outfit', sans-serif", fontWeight: 700, padding: "15px 32px", fontSize: 15, textDecoration: "none", display: "inline-block" }}>
            Înscrie-te pe lista de așteptare →
          </a>
        </div>
      </section>

      <div className="divider" />

      {/* CUM LUCRAM DE LA DISTANTA */}
      <section style={{ paddingTop: 56, paddingBottom: 48 }}>
        <div className="mx">
          <h2 className="hd" style={{ fontSize: 28, fontWeight: 800, marginBottom: 20, letterSpacing: -0.5 }}>Cum lucrăm cu firmele din București, de la distanță</h2>
          <article className="prose">
            <p>
              Pentru consultanță AI nu e nevoie să fim în aceeași clădire. Procesele unei firme trec prin aplicații care se deschid de oriunde: emailul, programul de facturare, CRM-ul (programul în care ții evidența clienților), tabelele partajate. Contează cum le folosește echipa în fiecare zi, nu unde e biroul.
            </p>
            <p>
              Inteligența artificială, în acest context, înseamnă programe care pot înțelege un text sau o imagine: citesc o factură, sortează un email, scriu o primă variantă de răspuns. Consultanța stabilește unde au sens aceste programe în firma ta și unde ajung regulile simple de automatizare.
            </p>
          </article>
          <div style={{ marginTop: 12 }}>
            {STEPS.map((step) => (
              <div key={step.n} style={{ display: "flex", gap: 16, marginBottom: 20 }}>
                <div className="step-num">{step.n}</div>
                <div className="card-item" style={{ flex: 1, marginBottom: 0 }}>
                  <div className="card-item-title">{step.title}</div>
                  <div className="card-item-detail">{step.detail}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* CE ACOPERA */}
      <section style={{ paddingTop: 56, paddingBottom: 48 }}>
        <div className="mx">
          <h2 className="hd" style={{ fontSize: 28, fontWeight: 800, marginBottom: 20, letterSpacing: -0.5 }}>Ce acoperă consultanța AI pentru o firmă din București</h2>
          <article className="prose">
            <p>
              Pe scurt: aflăm unde se pierde timpul, ce merită automatizat și în ce ordine, ce aplicații păstrezi și ce date pot trece prin ele. Etapele, livrabilele și exemplele pe departamente sunt pe pagina despre <Link href="/servicii/consultanta-ai">consultanță AI</Link>. Aici ne oprim la ce contează când lucrezi cu noi de la distanță.
            </p>
            <ul>
              <li><strong>Procesele care se repetă:</strong> cererile de la clienți, ofertele, facturile, rapoartele și mesajele care se trimit la fel de fiecare dată.</li>
              <li><strong>Legăturile dintre aplicații:</strong> locurile în care aceleași date se copiază de mână dintr-un program în altul. Despre asta am scris în ghidul despre <Link href="/blog/integrare-procese-interne">integrarea proceselor interne</Link>.</li>
              <li><strong>Datele:</strong> ce date despre clienți și angajați trec prin fiecare flux și ce trebuie să ceri furnizorilor, conform GDPR.</li>
              <li><strong>Ce rămâne la oameni:</strong> deciziile, relația cu clienții și verificarea cazurilor în care automatizarea nu e sigură.</li>
            </ul>
          </article>
        </div>
      </section>

      <div className="divider" />

      {/* PENTRU CE FIRME */}
      <section style={{ paddingTop: 56, paddingBottom: 48 }}>
        <div className="mx">
          <h2 className="hd" style={{ fontSize: 28, fontWeight: 800, marginBottom: 20, letterSpacing: -0.5 }}>Pentru ce firme din București are sens</h2>
          <article className="prose">
            <p>
              Consultanța AI are sens pentru firmele mici și mijlocii în care aceleași sarcini se repetă zilnic și trec prin mai mulți oameni sau prin mai multe aplicații. De exemplu:
            </p>
            <ul>
              <li>firmele de servicii, ca agențiile și birourile de contabilitate, care primesc multe cereri și documente;</li>
              <li>comerțul și distribuția, unde comenzile, stocurile și facturile stau în programe diferite;</li>
              <li>clinicile și cabinetele, cu programări, confirmări și mesaje către pacienți;</li>
              <li>firmele care au crescut repede și au adunat aplicații fără să le lege între ele.</li>
            </ul>
            <p>
              Nu are încă sens dacă un singur om face totul, dacă procesele se schimbă de la o săptămână la alta sau dacă nu există nimic care să se repete. Atunci primul pas e să ordonezi lucrurile, nu să le automatizezi. Ce automatizăm concret în fiecare domeniu găsești pe pagina despre <Link href="/domenii">automatizări pe domenii de activitate</Link>.
            </p>
          </article>
        </div>
      </section>

      <div className="divider" />

      {/* CE PREGATESTI */}
      <section style={{ paddingTop: 56, paddingBottom: 48 }}>
        <div className="mx">
          <h2 className="hd" style={{ fontSize: 28, fontWeight: 800, marginBottom: 8, letterSpacing: -0.5 }}>Ce pregătești înainte de prima discuție</h2>
          <p style={{ fontSize: 16, color: "#888899", marginBottom: 32, lineHeight: 1.6 }}>Nu e nevoie de date pregătite sau de sisteme speciale. Patru lucruri fac însă discuția mult mai utilă:</p>
          {PREP.map((item) => (
            <div key={item.title} className="card-item">
              <div className="card-item-title">{item.title}</div>
              <div className="card-item-detail">{item.detail}</div>
            </div>
          ))}
        </div>
      </section>

      <div className="divider" />

      {/* CUM ALEGI */}
      <section style={{ paddingTop: 56, paddingBottom: 48 }}>
        <div className="mx">
          <h2 className="hd" style={{ fontSize: 28, fontWeight: 800, marginBottom: 20, letterSpacing: -0.5 }}>Cum alegi un consultant AI, în București sau oriunde</h2>
          <article className="prose">
            <p>
              Distanța contează mai puțin decât felul în care lucrează consultantul. Câteva întrebări care separă un consultant serios de unul care vrea doar să-ți vândă un program:
            </p>
            <ul>
              <li>Îți dă un plan scris, cu ordinea pașilor, sau doar o prezentare despre potențialul AI?</li>
              <li>Îți spune și ce nu merită automatizat?</li>
              <li>Pornește de la aplicațiile pe care le ai deja sau îți propune din prima unele noi?</li>
              <li>Cine întreține automatizările după ce sunt făcute și ce se întâmplă când una se oprește?</li>
              <li>Cum tratează datele clienților și ale angajaților?</li>
            </ul>
            <p>
              Ce include un angajament și ce să eviți am explicat pe larg în ghidul despre <Link href="/blog/consultanta-ai-ce-include-cum-alegi">cum alegi un consultant AI</Link>. Din Timișoara, construim <a href="https://turbosnail.ro">automatizări AI</a> pentru firme din toată țara, inclusiv din București.
            </p>
          </article>
        </div>
      </section>

      <div className="divider" />

      {/* FAQ */}
      <section style={{ paddingTop: 56, paddingBottom: 56 }}>
        <div className="mx">
          <h2 className="hd" style={{ fontSize: 28, fontWeight: 800, marginBottom: 32, letterSpacing: -0.5 }}>Întrebări frecvente despre consultanța AI în București</h2>
          <div>
            {faqLd.mainEntity.map((item, i) => (
              <div key={i} className="faq-item">
                <div className="faq-q">{item.name}</div>
                <div className="faq-a">{item.acceptedAnswer.text}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* LISTA DE ASTEPTARE */}
      <section id="lista-de-asteptare" style={{ paddingTop: 72, paddingBottom: 96, textAlign: "center", scrollMarginTop: 64 }}>
        <div className="mx">
          <h2 className="hd" style={{ fontSize: 34, fontWeight: 900, letterSpacing: -0.8, marginBottom: 16 }}>Înscrie-te pe lista de așteptare</h2>
          <p style={{ fontSize: 17, color: "#a8a6a1", marginBottom: 36, lineHeight: 1.65 }}>
            Preluăm un număr limitat de firme în fiecare lună. Spune-ne pe scurt ce face firma ta și ce proces vă ia cel mai mult timp, iar noi îți scriem în cel mult 2 zile lucrătoare.
          </p>
          <div style={{ maxWidth: 520, margin: "0 auto" }}>
            <ContactForm formular="Listă de așteptare" serviciu="Consultanță AI București" />
          </div>
        </div>
      </section>
    </main>
  );
}
