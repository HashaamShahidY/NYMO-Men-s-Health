// NYMO Men's Health: site settings, menus, page data and approved copy.
// Homepage copy is from the handover brief. Inner pages are written from the brief's sitemap and
// feature notes until their own copy arrives (brief: "Copy for the other 14 pages follows separately").
// Content rules (brief): software only, never treatment. The homepage, header, footer and adverts say
// "hormone clinic", "men's health" and "prescribed treatment": no TRT, no testosterone, no medicine
// names. TRT and testosterone appear only on the pages that need them, factually, for clinicians.
// No promises about energy, muscle, sex drive or performance, no treatment prices. Never suggest that
// GPs miss, dismiss or under-test patients. `npm run check:words` tests all of this on the built pages.
import type { PhotoRef } from "@/components/site/Photo";
import type { IconName } from "@/components/core/icons";

export type Card = { icon?: IconName; t: string; p: string; l: [string, string]; img?: PhotoRef };
export type Feature = [icon: IconName, title: string, text: string];
export type NavItem = [label: string, href: string, desc: string];
export type NavGroup = { id: string; label: string; promo: { title: string; text: string; href: string; cta: string }; items: NavItem[] };
export type MockName =
  | "results" | "trend" | "dash" | "report" | "intake" | "online" | "lab" | "prescribe" | "register" | "assess"
  | "reviews" | "schedule" | "member" | "payments" | "pharmacy" | "stock" | "portal" | "brand" | "ai";
export type Block = { h2: string; p: string[]; ticks?: string[]; callout?: string; mock: MockName };
export type InnerPage = {
  slug: string; group: string | null; h1: string; title: string; meta: string; lead: string; step: number;
  main: Block; features: { h2: string; items: Feature[] }; second?: Block; related: string[]; faqs: number[];
};

export const SITE = {
  name: "NYMO Men’s Health",
  origin: process.env.NEXT_PUBLIC_SITE_ORIGIN || "https://menshealth.nymoclinic.co.uk",
  phone: "0330 088 7169",
  tel: "+443300887169",
  email: "", // to be confirmed by NYMO
  login: "https://app.nymoclinic.co.uk/login", // existing NYMO login: brief says URL to be confirmed
  company: "Nymo Health Ltd",
  // Companies House record; the address is also on NYMO's own Neuro policy pages
  companyNo: "16492528",
  address: "The Exchange, 26 Haslucks Green Road, Shirley, B90 2EL",
  year: 2026,
  topline: "For clinics, pharmacies and healthcare providers",
  strap: "Software for hormone and men’s health clinics.",
  notice: "NYMO provides software to healthcare organisations. We do not prescribe or supply medicines, or provide blood tests to the public. If you are a patient, please contact your clinic or GP.",
};

// Footer column 6. No link yet = the site is not confirmed as live, so there is never a dead link.
export const SUITE: [string, string | null][] = [
  ["NYMO Clinic", "https://www.nymoclinic.co.uk/"],
  ["NYMO Rx", null],
  ["NYMO PMR", null],
  ["NYMO PGD", null],
  ["NYMO Care", "https://www.nymocare.co.uk/"],
];

export const ASSURANCE: string[] = ["Cyber Essentials", "DSP Toolkit", "DTAC", "DCB0129", "Independently penetration tested"];

// Header menu, in the order the brief sets. No "TRT" or "testosterone": it shows on the homepage too.
export const NAV: NavGroup[] = [
  {
    id: "clinics", label: "Clinics",
    promo: { title: "One record, whichever way you run", text: "In person, online or both. Every service works from the same booking system and patient record.", href: "/mens-health-clinic-software/", cta: "Explore the platform" },
    items: [
      ["Men’s health clinics", "/mens-health-clinic-software/", "Booking, records, forms, video, payments and reporting"],
      ["Hormone clinics", "/trt-clinic-software/", "The full pathway, from first blood test to yearly review"],
      ["Online clinics", "/online-trt-clinic-platform/", "Run a remote service, from sign-up to delivery"],
      ["Sexual health clinics", "/erectile-dysfunction-clinic-software/", "Private assessment, wider health checks and follow-up"],
    ],
  },
  {
    id: "clinical", label: "Clinical Work",
    promo: { title: "Every result beside the decision", text: "See each blood test, what was decided and what happens next, on one screen.", href: "/blood-tests-hormone-monitoring/", cta: "See blood tests and monitoring" },
    items: [
      ["Blood tests and monitoring", "/blood-tests-hormone-monitoring/", "Requests, sample tracking, results and clinical review"],
      ["Prescribing and medication", "/testosterone-prescribing-software/", "Prescriber checks, dose changes and controlled drug records"],
      ["Patient reviews", "/patient-monitoring-reviews/", "Review dates, symptom forms, side effects and repeat tests"],
      ["Pharmacy integration", "/pharmacy-integration/", "Sending prescriptions, dispensing and order status"],
      ["AI documentation", "/ai-clinical-documentation/", "Notes and letters drafted for your clinician to approve"],
    ],
  },
  {
    id: "growth", label: "Patients and Growth",
    promo: { title: "A private experience, under your own name", text: "Give patients a discreet way to start, ask questions and stay on track.", href: "/patient-portal-branded-websites/", cta: "See the patient portal" },
    items: [
      ["Memberships and subscriptions", "/memberships-subscriptions/", "Plans, renewals, failed payments, pauses and cancellations"],
      ["Patient portal and branded websites", "/patient-portal-branded-websites/", "What patients see, under your clinic’s own name"],
    ],
  },
];
export const NAV_LINKS: [string, string][] = [["Security", "/security-compliance-integrations/"], ["Pricing", "/pricing/"]];

// FAQs. 0-9: brief section 14, in order (the homepage shows these). 10 on: product pages only.
// Answers may contain links (trusted copy).
export const HOME_FAQS = 10;
export const FAQS: [question: string, answerHtml: string][] = [
  ["What is NYMO Men’s Health?", "It is software for UK hormone and men’s health clinics. It connects patient sign-up, blood tests, consultations, prescribing, reviews, memberships and pharmacy orders."],
  ["Does NYMO provide treatment or blood tests?", "No. NYMO is a software company. Our customers are responsible for testing, clinical decisions, prescribing and supply."],
  ["Can it connect to our laboratory?", "NYMO supports electronic requests and results. Where a lab cannot connect, results can be emailed in or uploaded. Tell us which lab you use and we will check."],
  ["Can we set our own testing and review schedule?", "Your clinical lead decides the schedule, and we help set it up. The software does not decide how often a patient should be tested."],
  ["Can it support controlled drug records?", "NYMO PMR includes a controlled drugs register for pharmacies. We will show you how prescribing and dispensing records fit together."],
  ["Can patients pay through a membership?", "Yes. You can set up regular payments and manage renewals, pauses and cancellations."],
  ["Can we launch an online clinic under our own brand?", "We can provide the software, website and patient sign-up. You will still need your own clinical team, registrations, lab and pharmacy arrangements."],
  ["Can one clinic run several services?", "Yes. You can manage different services, forms and review schedules from one system."],
  ["How is patient data protected?", "Data is held in the UK, access is controlled by role and activity is recorded in an audit trail. Our <a href=\"/security-compliance-integrations/\">security page</a> lists our current assurance."],
  ["How much does it cost?", "The price depends on your services, team size and the products you need. <a href=\"/book-a-demo/\" data-intent=\"quote\">Request a quote</a> and we will explain the options."],
  // product pages
  ["Does the software interpret blood results?", "No. It places each result beside the laboratory’s own reference range and the patient’s history. Your clinicians interpret it and record what they decide."],
  ["What happens when a result is outside the range?", "It is flagged with words and a symbol, never colour alone, and added to the list for a clinician to review. What happens next is their decision."],
  ["Does the AI make clinical decisions?", "No. NYMO Smart AI drafts notes, summaries and letters. A clinician checks, edits and approves each one before it is shared."],
  ["Can we share information with the patient’s GP?", "Yes. You can draft a letter to the GP from the record, and send it once your clinician has approved it and the patient has agreed."],
  ["Can we pause a membership when a review is overdue?", "Yes. Billing sits beside the clinical record, so your team can pause a plan when a review is overdue or treatment stops."],
  ["Can we use our own pharmacy?", "Tell us which pharmacy you work with. If it uses NYMO PMR, prescriptions and order updates can follow one trail. If not, we will talk through the options."],
  ["What do patients see on their own screens?", "Your clinic’s name and colours, plain wording and only what your team has chosen to share. Notifications can be kept discreet."],
];

// Clinic workflow (brief section 5): seven steps. Third value = who it involves.
export const WORKFLOW: [title: string, text: string, who: string][] = [
  ["Sign up", "Patients complete their history, symptoms and consent online.", "Patient"],
  ["Test", "Request blood tests and follow each sample to the lab.", "Clinic and lab"],
  ["Review", "A clinician checks the results beside the patient’s history.", "Clinician"],
  ["Consult", "Discuss findings and options in person or by video.", "Clinician and patient"],
  ["Prescribe", "Where treatment is appropriate, the prescriber issues it with a full audit trail.", "Prescriber"],
  ["Dispense", "The pharmacy prepares the order and updates its status.", "Pharmacy"],
  ["Monitor", "Repeat tests and reviews are planned from the start.", "Whole team"],
];

/* ---------- real-life photos ----------
   Brief: "Photos of men of different ages and backgrounds in normal conversations with clinicians".
   Avoid muscles, gyms, syringes, vials, pills, flexed arms, bedroom scenes, jokes and male symbols.
   Files: public/images, credits: public/images/CREDITS.md. A photo that is not there yet is left out. */
const PH = {
  reception: ["clinic-check-in", "A man checks in at a warm, wood-panelled reception desk"],
  consult: ["desk-conversation", "Two men talk across a desk, one with a laptop open in front of him"],
  video: ["video-consultation", "A clinician talks to a man on a video call"],
  lab: ["laboratory-analyser", "A scientist in a white coat loads a sample into a laboratory analyser"],
  prescriber: ["checking-the-record", "A man in glasses reads through a clipboard at his desk"],
  private: ["private-conversation", "Two men talk quietly at a table beside a bright window"],
  review: ["review-from-home", "An older man in glasses smiles as he uses a laptop at home"],
  payment: ["front-desk-payment", "A man pays with his phone at a clinic front desk"],
  pharmacist: ["pharmacist-shelves", "A pharmacist takes a box from a dispensary shelf"],
  phone: ["portal-on-phone", "A man smiles as he reads his phone on a sofa"],
  writing: ["writing-notes", "A man in a shirt and tie writes notes beside his laptop"],
  colleagues: ["secure-workspace", "Two colleagues work at a laptop on a standing desk by a tall window"],
  planning: ["planning-session", "A man in glasses listens to a colleague across a dark table"],
} satisfies Record<string, PhotoRef>;

export const HERO_PHOTO: PhotoRef = ["hero-results", "A clinician shows a man his results on a tablet as they talk"];
export const HOME_PHOTO: PhotoRef = PH.planning;
export const PAGE_PHOTOS: Record<string, PhotoRef> = {
  "/mens-health-clinic-software/": PH.reception, "/trt-clinic-software/": PH.consult,
  "/online-trt-clinic-platform/": PH.video, "/blood-tests-hormone-monitoring/": PH.lab,
  "/testosterone-prescribing-software/": PH.prescriber, "/erectile-dysfunction-clinic-software/": PH.private,
  "/patient-monitoring-reviews/": PH.review, "/memberships-subscriptions/": PH.payment,
  "/pharmacy-integration/": PH.pharmacist, "/patient-portal-branded-websites/": PH.phone,
  "/ai-clinical-documentation/": PH.writing, "/security-compliance-integrations/": PH.colleagues,
};

// Connected platform diagram (brief section 3): four parts around one patient record
export const HUB: { id: string; icon: IconName; t: string; line: string }[] = [
  { id: "lab", icon: "clipboard", t: "Lab", line: "Result received this morning, waiting for review" },
  { id: "clinician", icon: "user", t: "Clinician", line: "Last decision: no change, repeat test in six weeks" },
  { id: "pharmacy", icon: "pharmacy", t: "Pharmacy", line: "Last order delivered, next one held until the review" },
  { id: "payments", icon: "card", t: "Payments", line: "Plan active, renews two days after the review" },
];

// Who we support (brief section 4): four equal cards, no icons
export const AUDIENCES: Card[] = [
  { t: "Men’s health clinics", p: "Run different services from one booking system and one patient record.", l: ["Men’s health clinics", "/mens-health-clinic-software/"], img: PH.reception },
  { t: "Hormone clinics", p: "Connect blood tests, consultations, prescribing and long-term reviews.", l: ["Hormone clinics", "/trt-clinic-software/"], img: PH.consult },
  { t: "Online providers", p: "Take patients from online sign-up to video consultation and delivery.", l: ["Online clinics", "/online-trt-clinic-platform/"], img: PH.video },
  { t: "Sexual health clinics", p: "Give patients a private way to share their history, get assessed and follow up.", l: ["Sexual health clinics", "/erectile-dysfunction-clinic-software/"], img: PH.private },
];

// Platform features (brief section 6): six cards, each with one line icon
export const FEATURES: Card[] = [
  { icon: "form", t: "Online forms and consent", p: "Collect medical history and consent before the first appointment.", l: ["Men’s health clinics", "/mens-health-clinic-software/"] },
  { icon: "search", t: "Lab requests and results", p: "Send requests, track samples and add results to the right patient’s record.", l: ["Blood tests and monitoring", "/blood-tests-hormone-monitoring/"] },
  { icon: "pen", t: "Private prescribing", p: "Create prescriptions from the patient record, with interaction alerts.", l: ["Prescribing and medication", "/testosterone-prescribing-software/"] },
  { icon: "calendar", t: "Reminders", p: "Prompt patients about appointments, tests and reviews.", l: ["Patient reviews", "/patient-monitoring-reviews/"] },
  { icon: "card", t: "Memberships", p: "Offer regular payment plans and see renewals and failed payments.", l: ["Memberships and subscriptions", "/memberships-subscriptions/"] },
  { icon: "chart", t: "Reports", p: "See active patients, reviews due and how your clinic is performing.", l: ["Men’s health clinics", "/mens-health-clinic-software/"] },
];

export const SECURITY: { t: string; p: string }[] = [
  { t: "Controlled access", p: "Role-based permissions let you decide who sees clinical notes, results and payment details." },
  { t: "Clear audit trail", p: "See who reviewed a result, issued a prescription or changed a record, and when." },
  { t: "UK data hosting", p: "Patient data is held in secure UK cloud infrastructure and handled in line with UK GDPR." },
  { t: "Clinical safety", p: "DCB0129 clinical safety documentation, with support for your own DCB0160 duties." },
];

// Implementation (brief section 13)
export const SETUP: [title: string, text: string][] = [
  ["Plan", "We map your services, labs, prescribers, pharmacy and payment plans."],
  ["Configure", "We set up your forms, test schedules, letters, branding and user roles."],
  ["Move and train", "We help import patient records and train each team."],
  ["Go live", "You open with UK-based support on hand."],
];

// Trust strip (brief section 2): the marks alone, each linking to the Security page
export const TRUST: string[] = ["Cyber Essentials", "DSP Toolkit", "DTAC", "DCB0129 clinical safety", "Independently penetration tested"];

export const PRODUCTS: [name: string, text: string, badge: string, core: boolean][] = [
  ["NYMO Clinic", "Booking, records, lab requests and day-to-day clinic management.", "Cl", true],
  ["NYMO Rx", "Electronic private prescribing.", "Rx", true],
  ["NYMO PMR", "Pharmacy, dispensing, stock and controlled drug records.", "PMR", true],
  ["NYMO Smart AI", "Notes and letters drafted for clinician approval.", "AI", false],
  ["NYMO Pay", "One-off and regular patient payments.", "Pay", false],
];
// Name and logo (public/integrations/<logo>.svg, see CREDITS.md there)
export const INTEGRATIONS: [name: string, logo: string | null][] = [
  ["Google Calendar", "google-calendar"], ["Outlook", "outlook"], ["Zoom", "zoom"], ["WhatsApp Business", "whatsapp"],
  ["Stripe", "stripe"], ["Xero", "xero"], ["QuickBooks", "quickbooks"],
];

export const PORTAL_LIST = ["Complete forms in private", "Book and join appointments", "See shared results and clinician comments", "Send secure messages", "Manage their membership"];

/* Inner pages (sitemap 2-12). Built from the shared parts: short hero, problem, workflow with
   screens, feature cards, related pages, FAQs, final call to action.
   `step` = which workflow step opens first. `mock` = which interactive screen. */
export const INNER: InnerPage[] = [
  {
    slug: "/mens-health-clinic-software/", group: "Clinics", h1: "Men’s health clinic software",
    title: "Men’s Health Clinic Software UK | NYMO Men’s Health",
    meta: "Men’s health clinic software for the UK: online forms, booking, records, video, lab results, payments and reports for every service you run.",
    lead: "Booking, records, forms, video, payments and reporting for every service you run, in one system.",
    step: 0,
    main: {
      h2: "Start the day knowing what needs attention",
      p: ["A men’s health clinic rarely offers one service. Each has its own forms, tests and follow-up, and it is easy for them to end up in separate tools.", "NYMO brings them together. Your team can see today’s appointments, results waiting for a clinician, reviews that are due and payments that failed, all from one screen."],
      ticks: ["Several services, one booking system", "In-person and video appointments", "Results, reviews and payments beside each patient"],
      mock: "dash",
    },
    features: {
      h2: "The daily jobs, handled in one system", items: [
        ["form", "Online forms and consent", "Collect medical history, symptoms and consent before the first appointment."],
        ["calendar", "Booking and reminders", "Set up clinics, rooms and video slots, with reminders patients can act on."],
        ["record", "One patient record", "Notes, results, prescriptions, letters and messages in date order."],
        ["video", "Video consultations", "Start the call from the appointment and write notes beside it."],
        ["card", "Payments", "Take one-off payments and run regular plans with NYMO Pay."],
        ["chart", "Reports", "Active patients, reviews due and how each service is performing."],
      ],
    },
    second: {
      h2: "Reports your clinic lead can use", p: ["See how many patients are active, how many reviews are on time and which services are growing, without building a spreadsheet each month."],
      mock: "report",
    },
    related: ["/trt-clinic-software/", "/erectile-dysfunction-clinic-software/", "/pricing/"], faqs: [0, 7, 5, 9],
  },
  {
    slug: "/trt-clinic-software/", group: "Clinics", h1: "TRT clinic software",
    title: "TRT Clinic Software for UK Providers | NYMO Men’s Health",
    meta: "TRT clinic software for UK providers. Connect blood tests, consultations, prescribing, pharmacy orders and long-term reviews on one patient record.",
    lead: "The full pathway for hormone clinics, from the first blood test to the yearly review, on one patient record.",
    step: 2,
    main: {
      h2: "Each blood test beside the decision that followed",
      p: ["Testosterone replacement therapy (TRT) depends on regular testing and review. When results are in an inbox and review dates are in a spreadsheet, it is hard to see why a decision was made.", "NYMO keeps each result next to the clinician’s comment, the decision and the date of the next test, so the whole story is there for the next appointment."],
      ticks: ["Earlier and current results side by side", "The clinician’s reason recorded with each decision", "The next test and review booked before the patient leaves"],
      callout: "Your clinicians decide who is suitable for treatment, and what happens next. NYMO keeps the record.",
      mock: "results",
    },
    features: {
      h2: "Built around long-term care", items: [
        ["clipboard", "First assessment", "Symptoms, history, current medicines and repeat blood tests before any decision."],
        ["search", "Laboratory results", "Results filed to the right patient, with the laboratory’s own reference ranges."],
        ["pen", "Prescribing", "Where treatment is appropriate, prescribe from the record with checks and alerts."],
        ["pharmacy", "Pharmacy orders", "Follow each prescription from the prescriber to dispensing and delivery."],
        ["repeat", "Planned reviews", "Tests and reviews scheduled from the start, following your clinical policy."],
        ["mail", "Letters to the GP", "Keep the patient’s GP informed, with letters your clinician approves."],
      ],
    },
    second: {
      h2: "See the picture over time", p: ["Look at one test across a year, with the reference range behind it and each decision marked along the bottom. A change is easier to spot, and easier to explain to the patient."],
      mock: "trend",
    },
    related: ["/blood-tests-hormone-monitoring/", "/testosterone-prescribing-software/", "/patient-monitoring-reviews/"], faqs: [3, 2, 4, 13],
  },
  {
    slug: "/online-trt-clinic-platform/", group: "Clinics", h1: "Online TRT clinic platform",
    title: "Online TRT Clinic Platform for UK Providers | NYMO",
    meta: "An online TRT clinic platform for UK providers: identity checks, home test kits, video consultations, prescribing and delivery under your own brand.",
    lead: "Run a remote service from sign-up to delivery, with a clinician’s decision at the centre of every step.",
    step: 0,
    main: {
      h2: "A remote service patients can follow",
      p: ["Online patients cannot ask at the front desk. They need to know what they have done, what is next and who is looking at their information.", "NYMO shows each person a clear path, and shows your team exactly where everyone is. Nobody moves on to a prescription without a clinician’s review."],
      ticks: ["Identity and age checks before a consultation", "Test kits and samples tracked both ways", "Video consultation before a prescribing decision"],
      callout: "You still need your own clinical team, registrations, laboratory and pharmacy arrangements.",
      mock: "online",
    },
    features: {
      h2: "Everything a remote clinic needs", items: [
        ["user", "Sign-up and identity", "Collect details, history and consent, and record how identity was checked."],
        ["box", "Home test kits", "Track kits out and samples in, so nothing goes quiet."],
        ["video", "Video consultations", "Join from the portal, with notes written beside the call."],
        ["shield", "Clinical review first", "A clinician sees the history and results before any prescribing decision."],
        ["pharmacy", "Pharmacy and delivery", "See when an order is received, dispensed and on its way."],
        ["layout", "Your own brand", "Your website, patient sign-up and portal, in your name."],
      ],
    },
    second: {
      h2: "Forms that ask the right questions once", p: ["Build your sign-up form from sections your clinical lead approves. Answers that need a closer look are marked for the clinician, and the patient never has to repeat themselves."],
      mock: "intake",
    },
    related: ["/patient-portal-branded-websites/", "/pharmacy-integration/", "/trt-clinic-software/"], faqs: [6, 1, 2, 8],
  },
  {
    slug: "/erectile-dysfunction-clinic-software/", group: "Clinics", h1: "Erectile dysfunction clinic software",
    title: "Erectile Dysfunction Clinic Software UK | NYMO",
    meta: "Erectile dysfunction clinic software for UK providers: private assessment forms, wider health checks, consultations, prescribing and follow-up.",
    lead: "Private assessment, wider health checks and follow-up for sexual health clinics.",
    step: 0,
    main: {
      h2: "A private assessment that looks wider",
      p: ["Erectile dysfunction can be linked to other health conditions, including heart health, diabetes and mental health. A good assessment looks beyond the first question.", "NYMO helps your clinicians collect a full history in private, record wider health checks and note what was discussed, before they decide on treatment or a referral."],
      ticks: ["Sensitive questions answered in the patient’s own time", "Heart health, medicines and wellbeing in the same assessment", "A clear record of advice, referral or treatment"],
      mock: "assess",
    },
    features: {
      h2: "Respectful at every step", items: [
        ["lock", "Private by design", "Patients share their history from home, and only the right roles can open it."],
        ["pulse", "Wider health checks", "Record blood pressure, medicines and conditions as part of every assessment."],
        ["alert", "Alerts for the clinician", "Interactions and answers that need a closer look are shown clearly."],
        ["mail", "Referrals and GP letters", "Refer on or write to the patient’s GP, with the patient’s agreement."],
        ["repeat", "Follow-up", "Check in after treatment starts, and record side effects or concerns."],
        ["chat", "Secure messages", "Give patients a discreet place to ask what they did not ask in the room."],
      ],
    },
    related: ["/mens-health-clinic-software/", "/patient-monitoring-reviews/", "/patient-portal-branded-websites/"], faqs: [8, 16, 13, 7],
  },
  {
    slug: "/blood-tests-hormone-monitoring/", group: "Clinical Work", h1: "Blood tests and hormone monitoring",
    title: "Hormone Monitoring and Blood Test Software | NYMO",
    meta: "Hormone monitoring software for UK clinics. Send blood test requests, track samples, file results and record the clinical decision beside each one.",
    lead: "Requests, sample tracking, results and clinical review, joined up from the clinic to the lab and back.",
    step: 1,
    main: {
      h2: "Results beside the decision",
      p: ["A result on its own is only a number. What matters is who looked at it, what they decided and what happens next.", "NYMO puts the result, the laboratory’s range, the clinician’s comment and the next step on one line. Step back through earlier reviews to see how the picture has changed."],
      ticks: ["Earlier and current results together", "The clinician’s comment and decision with each one", "Results outside the range shown in words, not just colour"],
      callout: "NYMO does not interpret results. A clinician reviews every one.",
      mock: "results",
    },
    features: {
      h2: "From request to review", items: [
        ["clipboard", "Test panels", "Set up the panels your clinical lead chooses and request them in a few clicks."],
        ["link", "Electronic requests", "Send requests to laboratories that connect, or print a form for those that do not."],
        ["box", "Sample tracking", "See which samples are due, sent, received or need repeating."],
        ["folder", "Results filed safely", "Results are matched to the right patient and wait for a clinician to review them."],
        ["mail", "Other ways in", "Where a lab cannot connect, results can be emailed in or uploaded."],
        ["mobile", "Shared with the patient", "Release a result with the clinician’s comment, so it never arrives without context."],
      ],
    },
    second: {
      h2: "Know where every sample is", p: ["Follow each sample from the request to the reviewed result. If one is late or cannot be processed, your team sees it and can arrange a repeat."],
      mock: "lab",
    },
    related: ["/patient-monitoring-reviews/", "/trt-clinic-software/", "/testosterone-prescribing-software/"], faqs: [2, 10, 11, 3],
  },
  {
    slug: "/testosterone-prescribing-software/", group: "Clinical Work", h1: "Testosterone prescribing and medication management",
    title: "Testosterone Prescribing Software for UK Clinics | NYMO",
    meta: "Testosterone prescribing software for UK clinics: prescriber checks, dose changes with reasons, controlled drug records and links to your pharmacy.",
    lead: "Prescriber checks, dose changes and controlled drug records, kept with the results they were based on.",
    step: 4,
    main: {
      h2: "The checks come before the prescription",
      p: ["Testosterone is a prescription-only medicine and a Schedule 4 controlled drug in the UK. Prescribers need the latest results, the full medicines list and the reason for the decision in view.", "NYMO brings those together on the prescribing screen, and records who checked what before a prescription is issued."],
      ticks: ["Latest results and review date shown before prescribing", "Interaction and allergy alerts", "Every dose change recorded with its reason"],
      callout: "NYMO supports the prescriber. It does not recommend a medicine or a dose.",
      mock: "prescribe",
    },
    features: {
      h2: "Safer steps, clearly recorded", items: [
        ["clipboard", "Prescriber checks", "A short list your clinical lead sets, completed before each prescription."],
        ["pen", "Private prescriptions", "Create and sign electronic private prescriptions with NYMO Rx."],
        ["history", "Dose history", "See what changed, when, by whom and why."],
        ["alert", "Interaction alerts", "Alerts for interactions and allergies while you prescribe."],
        ["lock", "Controlled drug records", "Prescribing and pharmacy records that can be checked against each other."],
        ["calendar", "Review before repeat", "See an overdue review before another prescription is written."],
      ],
    },
    second: {
      h2: "Controlled drug records that agree", p: ["See each supply with the prescriber, the pharmacy and the quantity. The audit trail shows who viewed or changed an entry, and when."],
      mock: "register",
    },
    related: ["/pharmacy-integration/", "/blood-tests-hormone-monitoring/", "/security-compliance-integrations/"], faqs: [4, 15, 10, 8],
  },
  {
    slug: "/patient-monitoring-reviews/", group: "Clinical Work", h1: "Patient monitoring and clinical reviews",
    title: "Patient Monitoring and Clinical Review Software | NYMO",
    meta: "Patient monitoring software for men’s health clinics. Plan review dates, symptom forms, side effect checks and repeat tests, and see who is overdue.",
    lead: "Review dates, symptom forms, side effects and repeat tests, planned from the first day.",
    step: 6,
    main: {
      h2: "See who is due, and who is overdue",
      p: ["Long-term care depends on reviews that happen on time. When the dates are kept by hand, the patients who need a call are the easiest to lose sight of.", "NYMO gives your team one list of who is due, who is overdue and who needs a clinician’s attention, with a reminder one click away."],
      ticks: ["Due, overdue and needs attention in one list", "Reminders by text, email or WhatsApp", "Symptom forms completed before the review"],
      mock: "reviews",
    },
    features: {
      h2: "Reviews that start prepared", items: [
        ["calendar", "Review dates", "Every patient has a next date, from the first appointment."],
        ["form", "Symptom forms", "The same questions each time, so answers can be compared."],
        ["alert", "Side effects", "Patients can report a concern between reviews, and a clinician is told."],
        ["search", "Repeat tests", "Blood tests are requested in time for the review, not after it."],
        ["chart", "Change over time", "Results and symptom scores in date order, beside each decision."],
        ["mail", "Follow-up", "Missed reviews go back on the list with a note of who has been in touch."],
      ],
    },
    second: {
      h2: "A schedule your clinical lead controls", p: ["Choose the review points for each service and what happens at each one. New patients follow the schedule from the start, and a clinician can change it for one person at any time."],
      callout: "Your clinical lead decides the schedule. The software does not decide how often a patient should be tested.",
      mock: "schedule",
    },
    related: ["/blood-tests-hormone-monitoring/", "/memberships-subscriptions/", "/ai-clinical-documentation/"], faqs: [3, 11, 14, 13],
  },
  {
    slug: "/pharmacy-integration/", group: "Clinical Work", h1: "Pharmacy integration",
    title: "Pharmacy Integration for Men’s Health Clinics | NYMO",
    meta: "Pharmacy integration for men’s health clinics. Send prescriptions to NYMO PMR, follow dispensing and delivery, and keep controlled drug records in step.",
    lead: "Send prescriptions, follow dispensing and see each order’s status without another phone call.",
    step: 5,
    main: {
      h2: "Prescribing and dispensing on the same trail",
      p: ["“Has it been sent yet?” is one of the most common questions a clinic hears. The answer often sits in the pharmacy’s system, a phone call away.", "With NYMO PMR, the prescription, the pharmacist’s checks and the delivery follow one trail. Your team and the pharmacy see the same status."],
      ticks: ["Prescriptions sent electronically to the pharmacy", "Queries answered on the order, not by phone", "Dispensed, sent and delivered shown to the clinic"],
      mock: "pharmacy",
    },
    features: {
      h2: "For the clinic and the pharmacy", items: [
        ["link", "Electronic orders", "A signed prescription goes straight to the pharmacy’s queue."],
        ["clipboard", "Pharmacist checks", "Clinical and accuracy checks recorded on the order."],
        ["chat", "Queries in one place", "The pharmacist asks, the prescriber answers and both are kept."],
        ["lock", "Controlled drugs register", "NYMO PMR includes a register for controlled drugs."],
        ["box", "Stock and expiry dates", "See what is on the shelf and what is close to its date."],
        ["mobile", "Updates for the patient", "Patients see their order’s progress in the portal."],
      ],
    },
    second: {
      h2: "Stock, expiry dates and controlled drugs", p: ["Pharmacy teams can check stock and expiry dates beside the register, so a count is quicker and differences are easier to find."],
      mock: "stock",
    },
    related: ["/testosterone-prescribing-software/", "/online-trt-clinic-platform/", "/patient-portal-branded-websites/"], faqs: [15, 4, 1, 8],
  },
  {
    slug: "/ai-clinical-documentation/", group: "Clinical Work", h1: "AI clinical documentation",
    title: "AI Clinical Documentation for Clinics | NYMO Smart AI",
    meta: "AI clinical documentation for men’s health clinics. NYMO Smart AI drafts notes, result summaries and GP letters for your clinician to approve.",
    lead: "NYMO Smart AI drafts notes, result summaries and letters. Your clinician checks, edits and approves each one.",
    step: 3,
    main: {
      h2: "A first draft, never the final word",
      p: ["Clear letters help patients and their GPs. They also take time at the end of a long clinic.", "NYMO Smart AI prepares a draft from the consultation. Your clinician corrects it, removes anything that should stay private and approves it. Both versions stay on the record."],
      callout: "The AI does not diagnose or decide treatment. Results always need a clinician’s review.",
      mock: "ai",
    },
    features: {
      h2: "Less typing, the same control", items: [
        ["sparkle", "Consultation notes", "A structured draft from the appointment, ready to correct."],
        ["chart", "Result summaries", "Plain-English summaries of results the clinician has already reviewed."],
        ["mail", "GP letters", "Letters that set out findings, decisions and what happens next."],
        ["pen", "You edit every word", "Change the wording, or take out details that should not be shared."],
        ["shield", "Approval on record", "Nothing is sent until a clinician approves it, with their name and the time."],
        ["history", "Both versions kept", "The draft and the approved version stay together in the audit trail."],
      ],
    },
    related: ["/patient-monitoring-reviews/", "/mens-health-clinic-software/", "/security-compliance-integrations/"], faqs: [12, 13, 8, 10],
  },
  {
    slug: "/memberships-subscriptions/", group: "Patients and Growth", h1: "Memberships and subscriptions",
    title: "Membership Software for Men’s Health Clinics | NYMO",
    meta: "Membership software for men’s health clinics. Run plans, renewals, failed payments, pauses and cancellations beside each patient’s clinical record.",
    lead: "Plans, renewals, failed payments, pauses and cancellations, beside the clinical record.",
    step: 6,
    main: {
      h2: "Regular income that never runs ahead of care",
      p: ["A payment system on its own will keep charging, whether or not a review has happened. That is unfair to patients and uncomfortable for your clinic.", "NYMO shows the plan, the next payment and the next clinical review side by side. Your team can pause a plan when a review is overdue or treatment stops."],
      ticks: ["Plans that cover appointments, tests and reviews", "Next payment and next review shown together", "Pause, restart or cancel with a recorded reason"],
      mock: "member",
    },
    features: {
      h2: "Fair, clear and easy to run", items: [
        ["card", "Your own plans", "Decide what each plan covers, how often it renews and what costs extra."],
        ["repeat", "Renewals", "See what renews this week, and which patients need a review first."],
        ["alert", "Failed payments", "Retry a payment or contact the patient, with every attempt recorded."],
        ["history", "Pauses", "Stop payments when care stops, and restart when the clinician is ready."],
        ["x", "Cancellations", "Patients can see how to cancel, and your team sees why they did."],
        ["link", "Accounts", "Works with Stripe, Xero and QuickBooks."],
      ],
    },
    second: {
      h2: "Failed payments, handled quietly", p: ["Cards expire. NYMO shows which payments failed and why, so your team can send a polite message or offer another way to pay."],
      mock: "payments",
    },
    related: ["/patient-monitoring-reviews/", "/patient-portal-branded-websites/", "/pricing/"], faqs: [5, 14, 9, 7],
  },
  {
    slug: "/patient-portal-branded-websites/", group: "Patients and Growth", h1: "Patient portal and branded websites",
    title: "Patient Portal and Branded Clinic Websites | NYMO",
    meta: "A patient portal and branded website for men’s health clinics. Patients complete forms, book, see shared results and send messages in private.",
    lead: "What patients see, under your clinic’s own name: a website, a sign-up form and a private portal.",
    step: 0,
    main: {
      h2: "A private place to start",
      p: ["Men’s health can be hard to talk about. Many people would rather begin with a form at home than a phone call at work.", "Give patients a discreet way to start, ask questions and stay on track, with your brand at every step."],
      ticks: PORTAL_LIST,
      mock: "portal",
    },
    features: {
      h2: "One experience, from website to review", items: [
        ["layout", "Your website", "Clear pages about your services, your team and how to start, in your colours."],
        ["form", "Private sign-up", "Patients answer in their own time and can finish later."],
        ["calendar", "Booking", "Choose a time, in person or by video, without calling."],
        ["chart", "Shared results", "Results appear with the clinician’s comment once they are released."],
        ["chat", "Secure messages", "Questions and answers kept with the record, not in an inbox."],
        ["lock", "Discreet by default", "Notifications can say only that there is something new to read."],
      ],
    },
    second: {
      h2: "Your name, colours and tone", p: ["Choose your colours and wording once and they carry through the website, the forms, the portal and the messages patients receive. Try a few on this example clinic."],
      mock: "brand",
    },
    related: ["/online-trt-clinic-platform/", "/memberships-subscriptions/", "/mens-health-clinic-software/"], faqs: [6, 16, 8, 5],
  },
];

// Sitemap 13: its own layout (app/security-compliance-integrations/page.tsx)
export const SECURITY_PAGE = {
  slug: "/security-compliance-integrations/", h1: "Compliance, security and integrations",
  title: "Security, Compliance and Integrations | NYMO Men’s Health",
  meta: "Security and integrations for men’s health clinics: UK data hosting, role-based access, audit trails, clinical safety and connected systems.",
  lead: "Assurance, data protection, access controls and connected systems for clinics that hold sensitive information.",
};

export const ALL_PAGES: [path: string, name: string][] = [
  ["/", "Homepage"], ...INNER.map((p): [string, string] => [p.slug, p.h1]),
  [SECURITY_PAGE.slug, SECURITY_PAGE.h1], ["/pricing/", "Pricing"], ["/book-a-demo/", "Book a demo"],
  ["/privacy-policy/", "Privacy policy"], ["/cookie-policy/", "Cookie policy"], ["/terms/", "Terms and conditions"], ["/accessibility/", "Accessibility"],
];
