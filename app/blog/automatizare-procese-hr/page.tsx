import type { Metadata } from "next";
import Link from "next/link";
import AuthorBox, { AUTHOR_LD } from "../../components/AuthorBox";

const ITM_REGES = "https://www.inspectiamuncii.ro/documents/66402/268210/Comunicat+de+pres%C4%83+REGES+ONLINE.pdf/35c9b08a-626b-43b8-9677-00a986d8080e";
const EC_AI_ACT = "https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai";
const SHRM = "https://www.shrm.org/about/press-room/ai-s-wake-up-call--new-shrm-research-reveals-23-2-million-americ";
const TITLE = "Automatizare procese HR: pontaj, concedii, documente | TurboSnail";
const DESCRIPTION = "Automatizare procese HR pe înțeles: concedii, pontaj, adeverințe, angajări și plecări, datele pentru salarizare. Ce automatizezi întâi și ce rămâne la oameni.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "https://turbosnail.ro/blog/automatizare-procese-hr",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://turbosnail.ro/blog/automatizare-procese-hr",
    type: "article",
    locale: "ro_RO",
    siteName: "TurboSnail",
  },
};

const articleLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Automatizare procese HR: ce preiei automat, de la angajare la plecare, și ce rămâne la oameni",
  description: DESCRIPTION,
  url: "https://turbosnail.ro/blog/automatizare-procese-hr",
  datePublished: "2026-12-22",
  dateModified: "2026-12-22",
  author: AUTHOR_LD,
  publisher: {
    "@type": "Organization",
    name: "TurboSnail",
    url: "https://turbosnail.ro",
    logo: { "@type": "ImageObject", url: "https://turbosnail.ro/turbosnail-logo.png" },
  },
  inLanguage: "ro-RO",
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://turbosnail.ro/blog/automatizare-procese-hr",
  },
};

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Ce înseamnă automatizare procese HR?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Pașii repetitivi din resurse umane, cum sunt cererile de concediu, pontajul, adeverințele sau datele trimise la salarizare, se fac singuri, după reguli stabilite de firmă. Omul de HR verifică rezultatul și ia deciziile despre oameni.",
      },
    },
    {
      "@type": "Question",
      name: "Are sens dacă salarizarea o face firma de contabilitate?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Da. Automatizezi strângerea datelor din firmă: orele lucrate, concediile, sporurile, angajările și plecările. Contabilul le primește la o dată fixă, în același format, în loc de mai multe emailuri pe parcursul lunii.",
      },
    },
    {
      "@type": "Question",
      name: "Se poate lega programul de HR de REGES-ONLINE?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Potrivit Inspecției Muncii, REGES-ONLINE are un API securizat pentru integrarea cu programele de resurse umane. Întreabă furnizorul programului tău dacă are această integrare. Datele se verifică înainte de fiecare transmitere.",
      },
    },
    {
      "@type": "Question",
      name: "Pot folosi AI ca să aleg candidații?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Pentru partea mecanică, da: confirmări către candidați și programarea interviurilor. Alegerea rămâne la om. AI Act încadrează instrumentele AI folosite la angajare, de exemplu sortarea CV-urilor, la risc ridicat, cu reguli care se aplică de la 2 decembrie 2027.",
      },
    },
  ],
};

export default function AutomatizareProceseHr() {
  return (
    <main style={{ fontFamily: "'Instrument Sans', sans-serif", background: "#0a0c14", color: "#eae8e3", minHeight: "100vh" }}>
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
      <section style={{ paddingTop: 120, paddingBottom: 56 }}>
        <div className="mx">
          <div style={{ display: "inline-block", background: "rgba(255,106,0,0.1)", border: "1px solid rgba(255,106,0,0.25)", borderRadius: 100, padding: "6px 16px", fontSize: 11, fontWeight: 700, color: "#ff6a00", letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 24, fontFamily: "'Outfit', sans-serif" }}>
            HR · Automatizare
          </div>
          <span style={{ marginLeft: 12, fontSize: 13, color: "#555566" }}>22 decembrie 2026</span>
          <h1 className="hd" style={{ fontSize: 40, fontWeight: 900, lineHeight: 1.12, letterSpacing: -1, marginBottom: 24 }}>
            Automatizare procese HR: ce preiei automat, de la angajare la plecare, și ce rămâne la oameni
          </h1>
          <p style={{ fontSize: 18, color: "#a8a6a1", lineHeight: 1.65, maxWidth: 620 }}>
            <strong style={{ color: "#eae8e3" }}>Automatizare procese HR</strong> înseamnă că pașii repetitivi din resurse umane se fac singuri, după reguli stabilite de tine: cererile de concediu ajung la manager, adeverințele se completează din fișa angajatului, iar datele pentru salarizare pleacă la contabil în același format, în fiecare lună. Mai jos găsești ce merită automatizat într-o firmă mică sau mijlocie, în ce ordine și ce decizii rămân la oameni.
          </p>
        </div>
      </section>

      {/* CONTENT */}
      <article className="prose mx" style={{ paddingBottom: 60 }}>

        <h2>Ce înseamnă automatizare procese HR, pe scurt</h2>
        <p>
          Un proces HR este un șir de pași care se repetă: cineva cere un concediu, managerul îl aprobă, soldul de zile se actualizează, iar la final de lună contabilul află câte zile s-au luat. Automatizarea înseamnă că un program face acești pași în locul omului. Are un <strong>declanșator</strong> (o cerere nouă de concediu), o <strong>regulă</strong> (dacă mai sunt zile în sold) și o <strong>acțiune</strong> (cererea ajunge la manager, iar după aprobare apare în calendarul echipei).
        </p>
        <p>
          Inteligența artificială, adică programele care pot citi și înțelege text, intră doar acolo unde datele nu vin într-un format fix: un certificat medical scanat sau o cerere scrisă liber într-un email. Când se vorbește despre automatizare HR, de cele mai multe ori e vorba de pași simpli ca aceștia, nu de programe care iau decizii despre oameni.
        </p>
        <p>
          Ghidul despre <Link href="/blog/automatizare-procese-firme">automatizarea proceselor pe departamente</Link> trece pe scurt prin vânzări, contabilitate și HR. Aici intrăm în detaliile HR-ului. Documentele în general, de la facturi la contracte, sunt în ghidul despre <Link href="/blog/automatizare-documente">automatizare documente</Link>.
        </p>

        <h2>Unde se pierde timpul în HR-ul unei firme mici</h2>
        <p>
          Într-o firmă mică, HR-ul e rar un departament. De obicei e o persoană care face și altceva, administratorul firmei sau firma de contabilitate care se ocupă și de salarizare. Timpul se pierde în aceleași locuri:
        </p>
        <ul>
          <li><strong>Cererile de concediu</strong> vin pe email, pe WhatsApp sau pe hârtie, iar soldul de zile se ține într-un tabel actualizat de mână.</li>
          <li><strong>Pontajul</strong> se adună la final de lună din foi, din mesaje sau din tabelele fiecărei echipe.</li>
          <li><strong>Adeverințele și actele adiționale</strong> se scriu una câte una, cu aceleași date copiate din dosarul angajatului.</li>
          <li><strong>Termenele</strong>, de la expirarea unui contract pe perioadă determinată la controlul medical periodic, se țin minte sau într-un calendar personal.</li>
        </ul>
        <p>
          Niciuna dintre aceste sarcini nu cere judecată. Toate cer însă atenție, iar o greșeală ajunge direct în salariul cuiva.
        </p>

        <h2>Automatizare procese HR: ce preiei automat, proces cu proces</h2>
        <ol>
          <li><strong>Concediile.</strong> Angajatul completează un formular, managerul primește cererea și o aprobă cu un click, iar soldul de zile și calendarul echipei se actualizează singure. Dacă doi oameni din aceeași echipă cer aceleași zile, managerul vede asta înainte să aprobe.</li>
          <li><strong>Pontajul.</strong> Orele intră dintr-o aplicație de pontaj sau dintr-un formular zilnic. Programul semnalează zilele lipsă în timpul lunii, nu în ultima zi, iar la final de lună tabelul e gata de verificat.</li>
          <li><strong>Documentele HR.</strong> Adeverințele de salariat, actele adiționale și deciziile se completează din șablon, cu datele din fișa angajatului. Omul de HR verifică documentul și îl semnează. Nimeni nu mai copiază de mână numele, CNP-ul și funcția.</li>
          <li><strong>Angajarea unui om nou.</strong> Datele se introduc o singură dată, într-un formular. De acolo se pregătește contractul din șablon, se cer conturile și echipamentul, iar noul coleg primește lista pentru prima zi. Cum ajung aceleași date și în pontaj sau în calendarul echipei am explicat în ghidul despre <Link href="/blog/integrare-procese-interne">integrarea proceselor interne</Link>.</li>
          <li><strong>Plecarea din firmă.</strong> Când se încheie un contract, pornește o listă fixă: conturile se închid, echipamentul se predă, documentele de final se pregătesc, iar registrul salariaților se actualizează. Nimic nu depinde de memoria cuiva.</li>
          <li><strong>Reminderele.</strong> Expirarea contractelor pe perioadă determinată, sfârșitul perioadei de probă, controalele medicale periodice și instruirile au date cunoscute dinainte. Programul trimite alerta cu câteva săptămâni înainte, omului care trebuie să se ocupe.</li>
        </ol>
        <aside style={{ margin: "8px 0 40px", padding: "22px 22px 24px", borderRadius: 14, border: "1px solid rgba(255,106,0,0.25)", background: "rgba(255,106,0,0.05)" }}>
          <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", color: "#ff6a00", marginBottom: 10 }}>
            Test de automatizare · 3 minute
          </p>
          <p style={{ fontSize: 16, lineHeight: 1.65, color: "#eae8e3", marginBottom: 18 }}>
            Vrei să vezi cât timp pierde firma ta pe muncă repetitivă? Răspunde la 9 întrebări despre facturi, cereri, emailuri și rapoarte și afli de unde merită să începi.
          </p>
          <Link href="/test-automatizare" style={{ display: "inline-flex", alignItems: "center", color: "#ff6a00", border: "1px solid rgba(255,106,0,0.35)", background: "rgba(255,255,255,0.03)", borderRadius: 10, fontFamily: "'Outfit', sans-serif", fontWeight: 600, padding: "12px 22px", fontSize: 15, textDecoration: "none" }}>
            Fă testul de automatizare →
          </Link>
        </aside>

        <h2>Datele pentru salarizare, mai ales când salarizarea e externalizată</h2>
        <p>
          Multe firme mici nu fac salarizarea în casă, ci o dau unei firme de contabilitate. În fiecare lună, contabilul are nevoie de aceleași date: orele lucrate, concediile de odihnă și medicale, orele suplimentare, sporurile, bonusurile, angajările și plecările. De obicei le primește în mai multe emailuri, în formate diferite, uneori după termen.
        </p>
        <p>
          Automatizarea nu mută salarizarea înapoi în firmă. Strânge datele într-un singur loc pe parcursul lunii și le trimite contabilului la o dată fixă, în același tabel, cu documentele atașate. Înainte de prima lună stabiliți împreună trei lucruri: formatul tabelului, data de trimitere și cine din firmă validează cifrele.
        </p>
        <p>
          Dacă ești de partea cealaltă, o firmă de contabilitate care face salarizarea pentru clienți, fluxurile tipice sunt pe pagina despre <Link href="/domenii/firme-contabilitate">automatizări pentru firme de contabilitate</Link>.
        </p>

        <h2>REGES-ONLINE și programul de HR</h2>
        <p>
          Registrul general de evidență a salariaților se ține acum în REGES-ONLINE, platforma <a href={ITM_REGES} target="_blank" rel="noopener noreferrer">Inspecției Muncii</a> care a înlocuit aplicația Revisal. Contractele de muncă se înregistrează, se modifică, se suspendă și se încetează direct din browser.
        </p>
        <p>
          Același comunicat spune că platforma are un API securizat, adică o legătură prin care programele de resurse umane pot transmite și consulta automat datele. Dacă programul vostru de HR are această legătură, datele unui contract nou ajung în registru fără să fie tastate a doua oară. Verifici cu furnizorul programului dacă integrarea există, iar înainte de fiecare transmitere un om verifică datele. Obligația de a ține registrul la zi rămâne a firmei, chiar dacă datele pleacă automat.
        </p>

        <h2>Ce rămâne la oameni</h2>
        <p>
          Automatizarea preia pașii, nu deciziile despre oameni. Pe cine angajezi, cine primește o mărire, cum se rezolvă un conflict sau cum se poartă o discuție despre plecare rămân la manager și la omul de HR. La fel și verificarea finală a fiecărui document care se semnează.
        </p>
        <p>
          Pentru recrutare există și o regulă europeană. <a href={EC_AI_ACT} target="_blank" rel="noopener noreferrer">Comisia Europeană</a> include instrumentele AI folosite la angajare și la gestionarea angajaților, de exemplu programele care sortează CV-urile, printre sistemele cu risc ridicat din <Link href="/blog/ai-act-chatbot-firme">AI Act</Link>. Regulile pentru aceste sisteme se aplică de la 2 decembrie 2027. Un program poate trimite confirmări candidaților și poate programa interviuri, dar alegerea o face un om.
        </p>
        <p>
          Nici datele din alte piețe nu arată o înlocuire completă. Un studiu <a href={SHRM} target="_blank" rel="noopener noreferrer">SHRM</a>, asociația profesională de resurse umane din SUA, pe 20.262 de angajați americani, a găsit în 63,3% dintre joburi bariere care împiedică automatizarea completă, altele decât cele tehnice: clienții preferă un om, legea cere anumite lucruri sau automatizarea nu se justifică financiar.
        </p>
        <blockquote>
          <p style={{ fontStyle: "italic", fontSize: 17, color: "#c8c6c1", marginBottom: 12 }}>
            „Ce găsim este că viitorul nu înseamnă pur și simplu înlocuire, ci felul în care organizațiile și angajații se adaptează, se transformă și depășesc împreună barierele.”
          </p>
          <p style={{ fontSize: 14, color: "#666677" }}>
            <strong style={{ color: "#888899" }}>Alex Alonso</strong>, director de date și analiză (Chief Data &amp; Analytics Officer) la SHRM, în <a href={SHRM} target="_blank" rel="noopener noreferrer">comunicatul SHRM despre automatizare și AI</a> (octombrie 2025)
          </p>
        </blockquote>

        <h2>Datele angajaților sunt date personale</h2>
        <p>
          CNP-ul, adresa, salariul și concediile medicale ale angajaților sunt date personale, iar unele cer grijă în plus. Înainte să le treci printr-un program nou sau printr-un instrument AI, stabilește cine are acces la ele, unde sunt stocate și ce scrie în contractul cu furnizorul. Pașii generali sunt în ghidul despre <Link href="/blog/gdpr-ai-firma">GDPR și AI</Link>, iar regulile exacte pentru firma ta le stabilești cu un specialist.
        </p>

        <h2>Automatizare procese HR: de unde începi</h2>
        <ol>
          <li><strong>Notează o lună de HR.</strong> Ce sarcini apar, de câte ori și cât durează fiecare. Include și ce trimiți la contabil.</li>
          <li><strong>Alege procesul cel mai des întâlnit.</strong> De obicei concediile sau adeverințele.</li>
          <li><strong>Scrie regulile cu omul care face azi treaba.</strong> Cine aprobă, ce se întâmplă când aprobarea întârzie și ce excepții apar.</li>
          <li><strong>Lasă fluxul să ruleze o lună.</strong> Apoi compari timpul, greșelile și cererile rămase fără răspuns cu luna dinainte.</li>
          <li><strong>Abia apoi treci la următorul.</strong> Pontajul și datele pentru salarizare vin firesc după concedii.</li>
        </ol>
        <p>
          Așa lucrăm și noi când construim <a href="https://turbosnail.ro">automatizări AI</a> pentru firme mici: un flux, o măsurătoare, apoi următorul.
        </p>

        <div className="divider" />

        <h2>Întrebări frecvente despre automatizarea proceselor HR</h2>
      </article>

      <section style={{ padding: "0 20px 60px", maxWidth: 760, margin: "0 auto" }}>
        {faqLd.mainEntity.map((item, i) => (
          <div key={i} className="faq-item">
            <div className="faq-q">{item.name}</div>
            <div className="faq-a">{item.acceptedAnswer.text}</div>
          </div>
        ))}
      </section>

      <div className="mx" style={{ paddingBottom: 56 }}>
        <AuthorBox />
      </div>

      <div style={{ height: 1, background: "linear-gradient(90deg, transparent, rgba(255,106,0,0.12), transparent)", maxWidth: 760, margin: "0 auto" }} />

      {/* CTA */}
      <section style={{ padding: "60px 20px 96px", textAlign: "center", maxWidth: 760, margin: "0 auto" }}>
        <h2 className="hd" style={{ fontSize: 28, fontWeight: 900, letterSpacing: -0.6, marginBottom: 14 }}>Vrei să știi ce poate rula singur în HR-ul firmei tale?</h2>
        <p style={{ fontSize: 16, color: "#a8a6a1", marginBottom: 32, lineHeight: 1.65 }}>
          Înscrie-te pe lista de așteptare și trecem împreună printr-o lună de HR din firma ta: concediile, pontajul, actele și datele pentru salarizare, ca să vedem ce poate rula singur.
        </p>
        <Link href="/programare" style={{ background: "linear-gradient(135deg, #ff8c33, #ff6a00)", color: "#fff", borderRadius: 10, fontFamily: "'Outfit', sans-serif", fontWeight: 700, padding: "15px 32px", fontSize: 15, textDecoration: "none", display: "inline-block" }}>
          Înscrie-te pe lista de așteptare →
        </Link>
      </section>
    </main>
  );
}
