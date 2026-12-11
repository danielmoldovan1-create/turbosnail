// English sector pages. Each sector has a Romanian counterpart in app/domenii/data.ts (roSlug),
// used for hreflang. Figures only with a source opened when the page was written, and its URL.

export type SectorStat = {
  value: string;
  label: string;
  source: string;
  url: string;
};

export type SectorData = {
  slug: string;
  roSlug: string;
  name: string;
  tag: string;
  summary: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  answer: string;
  where: string;
  problems: { title: string; detail: string }[];
  flowsTitle: string;
  flowsIntro: string;
  flows: { name: string; before: string; after: string; tools: string }[];
  notes: { heading: string; body: string }[];
  stats: SectorStat[];
  process: [string, string, string, string];
  links: { pre: string; anchor: string; href: string; post: string }[];
  faq: { q: string; a: string }[];
};

export const SECTORS: SectorData[] = [
  {
    slug: "dental-clinics",
    roSlug: "clinici-stomatologice",
    name: "Dental clinics",
    tag: "DENTAL CLINICS",
    summary: "confirmations and reminders in the patient's language, follow-up on treatment plans, six-month recalls, review requests and replies outside opening hours.",
    metaTitle: "AI Automation for Dental Clinics in Romania | TurboSnail",
    metaDescription: "AI automation for dental clinics in Romania: reminders on WhatsApp or SMS, treatment plan follow-up and replies in English for patients from abroad.",
    h1: "AI automation for dental clinics: fewer missed appointments, faster replies to patients at home and abroad",
    answer: "In a dental clinic, automation can take over the repetitive conversations with patients: it confirms appointments and sends reminders on WhatsApp or SMS, offers a new slot when someone cancels, follows up on treatment plans, invites patients to their six-month check-up, asks for reviews after the visit and answers messages outside opening hours, in Romanian or English. The front desk stays free for the patients in the room.",
    where: "in a dental clinic",
    problems: [
      { title: "No-shows and last-minute cancellations", detail: "A patient who does not turn up leaves an empty hour in the dentist's schedule. Confirmations are made by phone when the front desk has time, which often means not at all." },
      { title: "Accepted treatment plans that never get booked", detail: "Patients leave with a treatment plan and promise to call back. Nobody has a clear list of the plans still open, so the treatment is lost along with the revenue." },
      { title: "Patients who write from another country", detail: "If your clinic treats patients who travel from abroad, their questions arrive in English or other languages, often in the evening and from another time zone. A reply the next afternoon is often too late." },
      { title: "Few recent reviews on Google", detail: "Satisfied patients rarely leave a review unless someone asks at the right moment. New patients, especially those choosing a clinic from abroad, compare reviews before they book." },
    ],
    flowsTitle: "What we automate in a dental clinic",
    flowsIntro: "Each flow below is an automation: a repetitive step the system does on its own, at the right time. AI comes in where a patient's message, written freely and in any language, has to be understood.",
    flows: [
      { name: "Confirmation and reminder before the appointment", before: "The front desk calls patients the day before, when they can, and those who do not answer stay unconfirmed.", after: "Each patient gets a confirmation and a reminder on WhatsApp or SMS, with a button to confirm or reschedule. In the morning, the front desk sees who confirmed and who still needs a call.", tools: "WhatsApp Business or SMS, connected to the clinic's scheduling software" },
      { name: "Follow-up on treatment plans", before: "Accepted plans sit in patient files and nobody checks who has not booked.", after: "A few days after the consultation, a patient without a booking gets a message inviting them to choose a time. If there is no reply, the name goes on a short list for the front desk to call.", tools: "practice software, a simple CRM or spreadsheet, WhatsApp or email" },
      { name: "Replies for patients abroad", before: "Questions from abroad wait until someone who speaks the language has time.", after: "An AI assistant answers the common questions about treatments, appointments, travel and aftercare in the patient's language, from information the clinic has approved, and passes the booking request to the front desk with the details already collected.", tools: "website chat, WhatsApp, email" },
      { name: "Six-month recall", before: "Check-ups depend on the patient's memory.", after: "Six months after the last visit, the patient receives an invitation with a booking link. Gaps in the schedule fill with patients the clinic already knows.", tools: "patient list from the practice software, SMS or email" },
      { name: "Review request after the visit", before: "Reviews are requested rarely and only from patients someone happened to talk to.", after: "After the visit, the patient gets a short thank-you message with a direct link to the clinic's Google profile, sent to everyone who agreed to receive messages.", tools: "Google Business Profile, WhatsApp or SMS" },
    ],
    notes: [
      { heading: "Patient data is health data", body: "Under the GDPR, health data is a special category with stricter rules. Automated messages therefore contain no diagnosis or treatment details, only the date, time and the clinic's name. Each flow uses only the data it needs, messages go only to patients who agreed to receive them, and data is processed on servers in the European Union." },
    ],
    stats: [
      { value: "2,700", label: "dental practices were added in Romania over the last ten years, which means more competition for every patient.", source: "Forbes România", url: "https://www.forbes.ro/?p=481903" },
      { value: "17,400+", label: "dental practices operate in Romania today, most of them in the private sector.", source: "Forbes România", url: "https://www.forbes.ro/?p=481903" },
    ],
    process: [
      "A 30-minute call in which you show us how appointments, confirmations and rescheduling work today and how long the front desk spends on the phone.",
      "We pick the first flow, usually confirmations, and agree on the messages, the channel, the languages and who approves them.",
      "We connect the flow to your practice software, test it on sample appointments and start with a small group of patients.",
      "Every month we track how many appointments were confirmed, how many were rescheduled and how many gaps remained in the schedule.",
    ],
    links: [
      { pre: "Confirmations, recalls and review requests connect to your scheduling software through our ", anchor: "AI automation services", href: "/en/ai-automation-services", post: "." },
      { pre: "If you are not sure which flow to start with, ", anchor: "AI consulting in Romania", href: "/en/ai-consulting-romania", post: " starts from how your front desk works today." },
      { pre: "Before patient data goes into any AI tool, read our guide on ", anchor: "using ChatGPT with company data under the GDPR", href: "/en/blog/chatgpt-company-data-gdpr", post: "." },
    ],
    faq: [
      { q: "Does it work with the practice software we use?", a: "It depends on the software. If it can export data, has an integration or offers API access, the flows read appointments directly from it. If not, we start from a synced calendar or a daily export. We check this on the first call." },
      { q: "Can messages go out in English or other languages?", a: "Yes. Each patient receives messages in the language recorded in their file, and the assistant replies in the language the patient writes in. All texts are approved by the clinic before they are used." },
      { q: "What happens to patient data?", a: "It stays with the clinic. Messages contain no diagnosis or treatment details, flows use only the data they need, such as name, phone number and appointment time, and data is processed on servers in the European Union." },
      { q: "Do we need to change our software?", a: "No. The automations are built around the software you already use. Your team works as before, without the confirmation calls." },
    ],
  },
  {
    slug: "real-estate-agencies",
    roSlug: "agentii-imobiliare",
    name: "Real estate agencies",
    tag: "REAL ESTATE AGENCIES",
    summary: "enquiries from portals, the website and WhatsApp in one place, a reply within minutes with qualifying questions, routing to the right agent and follow-up after viewings.",
    metaTitle: "AI Automation for Real Estate Agencies in Romania | TurboSnail",
    metaDescription: "AI automation for real estate agencies in Romania: enquiries from portals, website and WhatsApp in one place, answered and qualified within minutes.",
    h1: "AI automation for real estate agencies: every enquiry answered within minutes, in Romanian or English",
    answer: "In a real estate agency, automation can bring enquiries from portals, the website, Facebook and WhatsApp into one place, reply within minutes with questions about budget, area and financing, route each enquiry to the right agent and prepare a listing draft from the property file. With expats and foreign investors, the first reply can go out in English. Agents keep the viewings and the negotiation.",
    where: "in a real estate agency",
    problems: [
      { title: "Enquiries arrive from too many places", detail: "One client writes on a portal, another fills in the website form, a third sends a WhatsApp message. Each channel has its own notifications, and an enquiry left in an inbox nobody checks is a lost client." },
      { title: "The agent is at a viewing when the enquiry comes in", detail: "The best moment to reply is right after the client writes. The agent is at a viewing, at the notary or in traffic, and replies hours later, when the client has already spoken to another agency." },
      { title: "Time lost on unqualified enquiries", detail: "Some enquiries come from people without a clear budget or approved financing. Agents find out only after a long call or a viewing." },
      { title: "Foreign buyers and tenants", detail: "Expats, relocating employees and foreign investors write in English, often from another time zone, and expect the same speed as local clients." },
    ],
    flowsTitle: "What we automate in a real estate agency",
    flowsIntro: "An automation takes over a repetitive step and does it the same way every time. AI helps where an email from a portal has to be read, or a text has to be written from a property's data.",
    flows: [
      { name: "All enquiries in one place", before: "Agents check portal emails, the website form, Facebook and WhatsApp one by one.", after: "Portal emails are read automatically, and the client's details (name, phone, property, message) go into a CRM or a shared spreadsheet, next to the enquiries from the website and messaging apps.", tools: "real estate portals, Gmail or Outlook, the agency's CRM or Google Sheets" },
      { name: "Immediate reply with qualifying questions", before: "The client waits hours for a call.", after: "Within minutes, the client gets a message with the questions that matter: budget, area, financing and moving date, in Romanian or English, with a link to choose a viewing time.", tools: "WhatsApp Business or email, a booking calendar" },
      { name: "Routing to the right agent", before: "Enquiries are shared at the Monday meeting or taken by whoever gets there first.", after: "A qualified enquiry goes to the agent responsible for the area or property type, with a phone notification and the client's answers already filled in.", tools: "CRM, email or WhatsApp notifications" },
      { name: "Follow-up after the viewing", before: "The message after a viewing depends on how busy the agent's day is.", after: "The day after the viewing, the client is asked what they thought and whether they want to see similar properties. The agent can approve the message before it goes out.", tools: "CRM, WhatsApp or email" },
      { name: "Listing drafts in two languages", before: "Listings are written from scratch, once in Romanian and again in English.", after: "A draft listing in both languages is generated from the property file and checked by the agent before publication. Each Monday, the manager gets a report of enquiries by source.", tools: "property file, an AI model for drafts, CRM or Google Sheets for the report" },
    ],
    notes: [
      { heading: "For property developers", body: "On a residential project, the same questions come in every day: construction stage, available apartments, showroom hours. An AI assistant answers them around the clock on the website and WhatsApp, only from information you have approved, and books showroom visits directly into the sales team's calendar." },
    ],
    stats: [
      { value: "~7x", label: "Companies that contacted a lead within an hour were nearly seven times as likely to qualify it as those that tried an hour later. The study covered 1.25 million leads in the US.", source: "Harvard Business Review, 2011", url: "https://hbr.org/2011/03/the-short-life-of-online-sales-leads" },
      { value: "3", label: "potential buyers per new home in Timișoara on average in the fourth quarter of 2025, against four in Bucharest and two in Cluj-Napoca, according to Imobiliare.ro data.", source: "Economedia, Imobiliare.ro Market 360", url: "https://economedia.ro/?p=318973" },
    ],
    process: [
      "A 30-minute call in which you show us where enquiries come from, who answers them and how long the first contact takes.",
      "We usually start by bringing enquiries into one place with an automatic first reply, and agree on the qualifying questions and the wording.",
      "We connect the portals, the website and WhatsApp to your CRM or spreadsheet and test the flow on sample enquiries before it handles real ones.",
      "We track how fast clients get the first reply, how many enquiries reach a viewing and which sources bring the good ones.",
    ],
    links: [
      { pre: "Collecting, routing and follow-up connect to your CRM through our ", anchor: "AI automation services", href: "/en/ai-automation-services", post: "." },
      { pre: "How an agent works alongside your team, and where it should not act alone, is covered in our guide to ", anchor: "AI agents for small businesses", href: "/en/blog/ai-agents-small-business", post: "." },
      { pre: "If you want a map of the agency's processes first, start with ", anchor: "AI consulting in Romania", href: "/en/ai-consulting-romania", post: "." },
    ],
    faq: [
      { q: "Does it connect to the portals and our CRM?", a: "Portals send enquiries by email, and those emails can be read automatically, so no separate integration with each portal is needed. For the CRM, we check on the first call whether it has an integration or an API; if not, a shared spreadsheet works until you decide otherwise." },
      { q: "Will the automatic reply sound like a robot?", a: "Not if it is written well. The message goes out in the agent's name, in the agency's tone, and asks only what an agent would ask on the first call. You approve the text before it starts." },
      { q: "What about enquiries at the weekend?", a: "They get an immediate reply, and the client can pick a viewing time from the calendar. On Monday morning, agents find qualified enquiries instead of a list of unread messages." },
      { q: "Who sees client data?", a: "Only the agency's team, in your CRM or spreadsheet. Flows use only the data needed for replies and bookings, and processing takes place on servers in the European Union." },
    ],
  },
  {
    slug: "accounting-firms",
    roSlug: "firme-contabilitate",
    name: "Accounting firms",
    tag: "ACCOUNTING FIRMS",
    summary: "one channel for client documents, receipts and invoices read automatically, RO e-Factura invoices matched with payments, deadline reminders and monthly reports, also in English.",
    metaTitle: "AI Automation for Accounting Firms in Romania | TurboSnail",
    metaDescription: "AI automation for accounting firms in Romania: client documents in one channel, invoices read automatically, e-Factura matched with payments, reports in English.",
    h1: "AI automation for accounting firms: client documents collected, sorted and read without chasing",
    answer: "In an accounting firm, automation can collect client documents in a single channel, sort them by client and month, read receipts, invoices and bank statements and prepare them for import, download invoices from Romania's e-invoicing system and match them with payments. For foreign-owned clients, the monthly summary can go out in English. The accountant checks and books.",
    where: "in an accounting firm",
    problems: [
      { title: "Documents arrive from everywhere", detail: "Clients send receipts on WhatsApp, invoices by email and bank statements at the last minute. Someone in the office spends hours downloading, renaming and filing them." },
      { title: "Typing data that already exists", detail: "Amounts, dates and supplier names are typed by hand from PDFs and photos, although most of the information is already on the document." },
      { title: "Chasing clients before deadlines", detail: "The month closes slowly because missing documents are requested one client at a time, by phone or email." },
      { title: "Clients who need English", detail: "Foreign-owned companies and their headquarters want the monthly picture in English, which means translating the same figures every month." },
    ],
    flowsTitle: "What we automate in an accounting firm",
    flowsIntro: "Each flow takes a repetitive step off the team. AI reads what is not already structured, such as photos of receipts or PDF invoices from foreign suppliers, and anything uncertain goes to a person.",
    flows: [
      { name: "One collection channel, sorted automatically", before: "Documents arrive by email, WhatsApp and file transfer, and someone sorts them by hand.", after: "Clients send everything to one address or folder. Each document is filed by client and month with a standard name.", tools: "email, a shared folder, the firm's document storage" },
      { name: "Reading receipts, invoices and statements", before: "Data is typed from PDFs and photos.", after: "Supplier, date, amount and VAT are extracted into a table ready for import, and documents the system is unsure about go on a short list for review.", tools: "an AI document reader, spreadsheets or the import format of your accounting software" },
      { name: "e-Factura invoices matched with payments", before: "Invoices from the national e-invoicing system are downloaded and checked against bank statements by hand.", after: "Invoices are downloaded from the tax administration's online portal (SPV) every day and matched with payments by amount, invoice number or tax code. Only what has no match goes to a person.", tools: "RO e-Factura via SPV, bank statements, spreadsheets or accounting software" },
      { name: "Reminders before deadlines", before: "The team chases missing documents client by client.", after: "Each client gets a reminder with the list of what is missing, a few days before the firm's internal deadline, in Romanian or English.", tools: "email or WhatsApp, the client list" },
      { name: "Monthly summaries for clients", before: "Monthly figures are prepared and translated by hand.", after: "A short monthly summary with the main figures is prepared from the same data, in the client's language, and reviewed by the accountant before it is sent.", tools: "accounting software exports, a report template" },
    ],
    notes: [
      { heading: "Financial data, minimum access", body: "Each flow gets access only to what it needs, for example the documents folder rather than the whole mailbox. Client data is processed on servers in the European Union, and every rule that touches a tax question is decided by the accountant, not by the software." },
    ],
    stats: [],
    process: [
      "A 30-minute call in which you show us how documents arrive today, who sorts them and where the month gets stuck.",
      "We pick the first flow, usually the collection channel, and agree on the naming rules and who reviews exceptions.",
      "We connect the flow, test it on last month's documents for a few clients and then extend it.",
      "Every month we track how many documents were processed without typing and when each client's month was complete.",
    ],
    links: [
      { pre: "Document collection, reading and matching are built through our ", anchor: "AI automation services", href: "/en/ai-automation-services", post: "." },
      { pre: "For the data protection side of AI tools, see our guide on ", anchor: "using ChatGPT with company data under the GDPR", href: "/en/blog/chatgpt-company-data-gdpr", post: "." },
      { pre: "To decide which processes to automate first, start with ", anchor: "AI consulting in Romania", href: "/en/ai-consulting-romania", post: "." },
    ],
    faq: [
      { q: "Does it work with our accounting software?", a: "Many accounting programs can import data from a spreadsheet or a standard file. We prepare the data in the format your software accepts, so nothing changes in how you book." },
      { q: "Can AI read photos of receipts?", a: "Yes, in most cases. When a photo is blurry or a document is unusual, the system marks it for review instead of guessing." },
      { q: "Can clients receive reports in English?", a: "Yes. The summary is generated in the client's language from the same figures, and the accountant reviews it before it goes out." },
      { q: "Who is responsible for the bookkeeping?", a: "The accountant, as always. Automation collects, reads and matches documents; booking, tax treatment and filings stay with your team." },
    ],
  },
  {
    slug: "manufacturers-distributors",
    roSlug: "producatori-distribuitori",
    name: "Manufacturers and distributors",
    tag: "MANUFACTURERS AND DISTRIBUTORS",
    summary: "pages international buyers can find in Google and in AI assistants, product specifications and certifications in English, and RFQs that qualify themselves.",
    metaTitle: "B2B Visibility and RFQ Automation for Manufacturers | TurboSnail",
    metaDescription: "For manufacturers and distributors in Romania: pages international buyers find in Google and AI assistants, and quote requests qualified automatically.",
    h1: "Manufacturers and distributors in Romania: found by international buyers, with requests for quotation that qualify themselves",
    answer: "For a manufacturer or distributor, AI helps in two places. It makes the company visible to buyers who search for suppliers in Google and in assistants such as ChatGPT, through clear pages in English with products, specifications and certifications. And it takes over requests for quotation: it reads them, asks for missing details such as volume, country and deadline, and passes qualified requests to sales.",
    where: "for a manufacturer or distributor",
    problems: [
      { title: "Buyers cannot find you in English", detail: "Many Romanian manufacturers have a website only in Romanian, or a short English page without products, capacity or certifications. A buyer searching for a supplier never reaches it." },
      { title: "AI assistants do not know you exist", detail: "Buyers now ask AI assistants for supplier shortlists. If your website does not state clearly what you make, in what volumes and to what standards, the shortlist names someone else." },
      { title: "Requests for quotation with missing details", detail: "Requests arrive without quantities, specifications or delivery country, and the sales team spends days going back and forth before a quote is possible." },
      { title: "No measure of what works", detail: "Nobody knows which channel brings serious requests, so marketing decisions rely on impressions rather than qualified requests." },
    ],
    flowsTitle: "What we build for manufacturers and distributors",
    flowsIntro: "Part of the work is content that buyers and AI assistants can read; part is automation of the request flow. Both are measured by the number of qualified requests, not by traffic.",
    flows: [
      { name: "OEM and private label pages in English", before: "Your capabilities are explained only on calls and in PDFs.", after: "Clear pages in English describe what you produce for other brands, minimum quantities, lead times and how a project starts.", tools: "your website, product data, our content templates" },
      { name: "Product category pages with specifications", before: "The catalogue is a PDF that search engines and AI assistants cannot read well.", after: "Each product category has a page with specifications, materials, standards and typical applications, written so both buyers and AI assistants can understand it.", tools: "your website, product data sheets" },
      { name: "Certifications and capacity page", before: "Certificates are mentioned in passing, if at all.", after: "One page lists certifications, capacity, equipment and export experience, with documents available on request.", tools: "your website, certificates" },
      { name: "Requests for quotation that qualify themselves", before: "Requests arrive by email without the key details.", after: "The request form and an AI assistant ask for product, quantity, country, deadline and specifications before the request reaches sales, which then answers complete requests only.", tools: "website form, email, CRM or spreadsheet" },
      { name: "Measuring qualified requests", before: "Success is judged by visits.", after: "Each month you see how many requests came in, from which country and channel, and how many were qualified.", tools: "analytics, CRM or spreadsheet" },
    ],
    notes: [
      { heading: "A realistic timeline", body: "New pages need time to be indexed and to earn trust in search. Request automation works from the first week; visibility in Google and in AI assistants builds over months, so we measure both separately." },
    ],
    stats: [
      { value: "89%", label: "of B2B buyers in Forrester's 2024 Buyers' Journey Survey used generative AI in at least one area of their purchasing process.", source: "Forrester, 2024", url: "https://www.forrester.com/blogs/the-future-of-b2b-buying-will-come-slowly-and-then-all-at-once" },
      { value: "51%", label: "of B2B software buyers now start their research with an AI chatbot more often than with Google, up from 29% a year earlier.", source: "G2, The Answer Economy", url: "https://company.g2.com/news/g2-research-the-answer-economy" },
    ],
    process: [
      "A 30-minute call in which you show us what you produce, who your buyers are and how requests arrive today.",
      "We agree on the first pages and on the questions a request must answer before it reaches sales.",
      "We publish the pages, connect the request form to your CRM or spreadsheet and test it with sample requests.",
      "Every month we track requests by country and channel, and how many were qualified.",
    ],
    links: [
      { pre: "Request forms, qualification and CRM updates are built through our ", anchor: "AI automation services", href: "/en/ai-automation-services", post: "." },
      { pre: "For context on how companies in Romania use AI, see our article on ", anchor: "AI adoption in Romania", href: "/en/blog/ai-adoption-romania", post: "." },
      { pre: "To plan the order of work, start with ", anchor: "AI consulting in Romania", href: "/en/ai-consulting-romania", post: "." },
    ],
    faq: [
      { q: "Do we need a new website?", a: "Usually not. Most of the work is new pages and clearer content on the site you have, plus a better request form." },
      { q: "How do AI assistants decide which suppliers to mention?", a: "They rely on information they can find and understand, such as clear pages that state what a company makes, for whom and to which standards. There is no guarantee of being mentioned, but without such pages the chances are low." },
      { q: "Which languages do you write in?", a: "English for international buyers, Romanian for the local market. Other languages can be added for specific markets." },
      { q: "How soon will we see results?", a: "Request automation helps from the first week. Search visibility takes months, which is why we report qualified requests every month rather than promising rankings." },
    ],
  },
  {
    slug: "auto-parts-service",
    roSlug: "piese-auto-service",
    name: "Auto parts shops and car service",
    tag: "AUTO PARTS AND CAR SERVICE",
    summary: "WhatsApp parts requests with the VIN collected automatically, quotes from templates, online service booking, reminders for inspections and tyres, and a message when the car is ready.",
    metaTitle: "AI Automation for Auto Parts Shops and Car Service | TurboSnail",
    metaDescription: "AI automation for auto parts shops and car service in Romania: WhatsApp requests with the VIN, quotes in minutes, online booking and inspection reminders.",
    h1: "AI automation for auto parts shops and car service: WhatsApp requests turned into quotes in minutes",
    answer: "In an auto parts shop or a car service, automation can take requests from WhatsApp, ask for the VIN or a photo of the registration certificate and prepare the request for the salesperson, who checks the part in the catalogue. Quotes, follow-ups, reminders for the periodic technical inspection (ITP), servicing and tyre changes, and the message that the car is ready, all go out automatically, in Romanian or English.",
    where: "in an auto parts shop or car service",
    problems: [
      { title: "Requests without the details", detail: "Customers ask for a part by describing the car, and the salesperson has to call back for the VIN, the engine code or a photo before checking the catalogue." },
      { title: "Quotes typed by hand", detail: "Every quote is written from scratch, and quotes without a reply are rarely followed up." },
      { title: "The phone rings while the team works", detail: "Booking a service slot takes calls that interrupt the work in the shop, and missed calls go to the competition." },
      { title: "Reminders that depend on memory", detail: "Customers forget inspection dates, servicing and seasonal tyre changes, and so does the shop." },
    ],
    flowsTitle: "What we automate in an auto parts shop or car service",
    flowsIntro: "Each flow takes a repetitive step off the counter. AI reads free-text messages and photos, such as a picture of the registration certificate, and the salesperson always confirms the part.",
    flows: [
      { name: "WhatsApp assistant for parts requests", before: "The salesperson asks for the VIN and car details in several messages.", after: "The assistant asks for the VIN or a photo of the registration certificate, collects the details and passes a complete request to the salesperson, who checks the catalogue.", tools: "WhatsApp Business, the parts catalogue" },
      { name: "Quote from a template and follow-up", before: "Quotes are typed by hand and forgotten.", after: "The salesperson fills in the part and price in a template, the quote goes out in seconds, and an unanswered quote gets a polite follow-up the next day.", tools: "WhatsApp or email, a quote template" },
      { name: "Online service booking", before: "Every booking is a phone call.", after: "Customers choose a free slot online or on WhatsApp, and the calendar updates for the team.", tools: "a booking calendar, WhatsApp" },
      { name: "Reminders for ITP, servicing and tyres", before: "Customers come back when they remember.", after: "A reminder goes out before the inspection date, the service interval or the tyre season, with a link to book.", tools: "the customer list, SMS or WhatsApp" },
      { name: "\"Your car is ready\" and the review request", before: "Customers call to ask whether the car is ready.", after: "When the job is closed, the customer gets a message that the car is ready and, after pickup, a link to leave a review.", tools: "the workshop software or a spreadsheet, WhatsApp, Google Business Profile" },
    ],
    notes: [
      { heading: "Fleets and foreign customers", body: "Companies with vehicle fleets and drivers who do not speak Romanian need the same speed. Messages and reminders can go out in English, and fleet managers can receive one summary per vehicle instead of separate calls." },
    ],
    stats: [
      { value: "69%", label: "of car registrations in Romania between January and October 2024 were used cars, and 65% of those were older than ten years. Older cars mean more parts and more repairs.", source: "APIA, via Economedia", url: "https://economedia.ro/apia-trage-un-semnal-de-alarma-pentru-piata-auto-din-romania-in-pragul-anului-2025-si-al-alegerilor-parlamentare-cresterea-alarmanta-a-importurilor-de-autoturisme-rulate-vechi-si-declinul-v.html" },
    ],
    process: [
      "A 30-minute call in which you show us how requests arrive, how quotes are made and how bookings work today.",
      "We pick the first flow, usually the WhatsApp assistant for parts requests, and agree on the questions and the wording.",
      "We connect it to WhatsApp and your calendar or software and test it on sample requests before it talks to customers.",
      "Every month we track response times, quotes sent, quotes accepted and bookings made online.",
    ],
    links: [
      { pre: "The WhatsApp assistant, quotes and reminders are built through our ", anchor: "AI automation services", href: "/en/ai-automation-services", post: "." },
      { pre: "Where an assistant should act on its own and where a person must confirm is covered in our guide to ", anchor: "AI agents for small businesses", href: "/en/blog/ai-agents-small-business", post: "." },
      { pre: "To decide where to start, see ", anchor: "AI consulting in Romania", href: "/en/ai-consulting-romania", post: "." },
    ],
    faq: [
      { q: "Does the assistant choose the part?", a: "No. It collects the VIN and the details; the salesperson checks the catalogue and confirms the part. A wrong part costs more than the time saved." },
      { q: "Does it work with our parts catalogue or workshop software?", a: "The assistant prepares the request; the catalogue check stays with your team. For the workshop software, we check on the first call whether it can export data or connect directly." },
      { q: "Can customers write in English?", a: "Yes. The assistant replies in the language the customer writes in, and quotes and reminders can be sent in English." },
      { q: "Do customers need to install anything?", a: "No. Everything happens in WhatsApp or by SMS, which customers already use." },
    ],
  },
];
