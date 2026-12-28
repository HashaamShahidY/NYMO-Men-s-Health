import { A } from "@/components/core/A";
import { Icon } from "@/components/core/Icon";
import {
  CardLink, CtaBand, Eyebrow, FaqBlock, Globe, IntegrationLogos, Net, Orbs, Page, ProductsBlock, SecHead,
  SecurityBlocks, Stage, Stepper, TrustStrip, faqSchema, vars,
} from "@/components/core/Sections";
import { AiLetters, HeroBoard, MemberScreen, PharmacyScreen, PlatformHub, Portal, ResultsPanel, ReviewsScreen } from "@/components/site/Mocks";
import { AUDIENCES, FEATURES, HERO_PHOTO, HOME_FAQS, HOME_PHOTO, PORTAL_LIST, SETUP, SITE } from "@/lib/site/content";
import { HeroBackdrop, Photo, hasHeroPhoto, hasPhoto } from "@/components/site/Photo";
import { pageMeta } from "@/lib/site/meta";

// Copy is from the brief, section by section. No "TRT", "testosterone" or medicine names on this page.
export const metadata = pageMeta({
  path: "/",
  title: "Men’s Health & Hormone Clinic Software UK | NYMO",
  description: "Software for UK men’s health and hormone clinics. Manage online sign-up, blood tests, prescribing, patient reviews, memberships and pharmacy orders together.",
});

const faqIdx = Array.from({ length: HOME_FAQS }, (_, i) => i);
const d1 = vars({ "--d": 1 });
const mt18 = { marginTop: 18 };

export default function Home() {
  const heroPhoto = hasHeroPhoto(HERO_PHOTO);
  return (
    <Page path="/" schema={[
      { "@type": "WebSite", "@id": SITE.origin + "/#site", url: SITE.origin, name: SITE.name, publisher: { "@id": SITE.origin + "/#org" }, inLanguage: "en-GB" },
      { "@type": "SoftwareApplication", name: SITE.name, applicationCategory: "BusinessApplication", operatingSystem: "Web", description: SITE.strap, publisher: { "@id": SITE.origin + "/#org" }, areaServed: "GB" },
      faqSchema(faqIdx),
    ]}>
      {/* 1. Hero: the results a clinician shows on the tablet become the results panel */}
      <section className={`hero on-dark${heroPhoto ? " has-photo" : ""}`} aria-labelledby="h1">
        {heroPhoto ? <HeroBackdrop src={HERO_PHOTO} /> : null}
        <Net density=".3" /><Orbs />
        <div className="wrap hero-grid">
          <div>
            <h1 id="h1" className="rise">Software for hormone and <em>men&rsquo;s health clinics</em></h1>
            <p className="lead rise r2">Follow each patient from sign-up and blood tests to consultation, prescribing and regular review, with every result and decision on one record.</p>
            <div className="btn-row rise r3"><a className="btn btn-primary" href="/book-a-demo/">Book a Demo<Icon name="arrow" /></a><A className="btn btn-ghost" href="/mens-health-clinic-software/">Explore the Platform</A></div>
            <p className="small rise r4">For UK clinics, online providers and pharmacies.</p>
          </div>
          <div className="hero-visual rise r3">
            {heroPhoto ? null : <Globe scale=".36" cx=".55" cy=".48" showLabels={false} />}
            <Stage rx={1.5} ry={-5} max={2}><HeroBoard /></Stage>
          </div>
        </div>
      </section>

      {/* 2. Trust strip */}
      <TrustStrip />

      {/* 3. Connected platform */}
      <section className="sec sec-pale" aria-labelledby="hub-h"><div className="wrap split">
        <div className="reveal"><Stage ry={3} max={2}><PlatformHub /></Stage></div>
        <div className="prose reveal" style={d1}><h2 id="hub-h">When results, reviews and payments live apart, things get missed</h2>
          <p className="lead" style={mt18}>A result arrives by email. The review date is in a spreadsheet. The membership renews in a payment system that knows nothing about either. As your clinic grows, your team spends more time matching up information than looking after patients.</p>
          <p className="lead">NYMO brings it together. Your clinicians can see the latest result, what was decided and what needs to happen before the next prescription.</p>
          <A className="link-arrow" href="/mens-health-clinic-software/">See the clinic platform<Icon name="arrow" /></A></div>
      </div></section>

      {/* 4. Who we support */}
      <section className="sec" aria-labelledby="who-h"><div className="wrap">
        <SecHead h2="For clinics in person, online or both" id="who-h" />
        <div className="g4">{AUDIENCES.map((c, i) => <CardLink key={c.t} c={c} i={i} />)}</div>
      </div></section>

      {/* 5. Clinic workflow */}
      <Stepper start={0} withCta />

      {/* 6. Platform features */}
      <section className="sec sec-pale" aria-labelledby="feat-h"><div className="wrap">
        <SecHead h2="The daily jobs, handled in one system" id="feat-h" />
        <div className="g3">{FEATURES.map((c, i) => <CardLink key={c.t} c={c} i={i % 3} />)}</div>
      </div></section>

      {/* 7. Specialist capabilities */}
      <section className="sec sec-dark on-dark" aria-labelledby="spec-h"><Orbs /><div className="wrap">
        <SecHead h2={<>Built for care that depends on <em>regular review</em></>} id="spec-h" />
        <div className="split"><div className="prose reveal"><h3>Results beside the decision</h3><p className="lead">See earlier and current blood results together, with the clinician&rsquo;s comments. A change is easier to spot, and the reason for each decision is easy to find.</p><A className="link-arrow" href="/blood-tests-hormone-monitoring/">Explore blood tests and monitoring<Icon name="arrow" /></A></div><div className="reveal" style={d1}><Stage><ResultsPanel id="home" /></Stage></div></div>
        <div className="split rev"><div className="prose reveal"><h3>Reviews planned before treatment begins</h3><p className="lead">Set a schedule of tests and appointments that follows your clinical policy. Your team can see who is due, who is overdue and who needs a clinician&rsquo;s attention.</p><A className="link-arrow" href="/patient-monitoring-reviews/">Explore patient reviews<Icon name="arrow" /></A></div><div className="reveal" style={d1}><Stage ry={4}><ReviewsScreen /></Stage></div></div>
        <div className="split"><div className="prose reveal"><h3>Prescribing and dispensing on the same trail</h3><p className="lead">Connect prescriptions with NYMO PMR, including controlled drug records, stock and expiry dates.</p><A className="link-arrow" href="/pharmacy-integration/">Explore pharmacy integration<Icon name="arrow" /></A></div><div className="reveal" style={d1}><Stage><PharmacyScreen /></Stage></div></div>
      </div></section>

      {/* 8. Patient portal and branded websites */}
      <section className="sec sec-sand" aria-labelledby="po-h"><div className="wrap split portal-split">
        <div className="reveal"><Portal /></div>
        <div className="prose reveal" style={d1}><h2 id="po-h">A private experience, under your own name</h2>
          <p className="lead" style={mt18}>Men&rsquo;s health can be hard to talk about. Give patients a discreet way to start, ask questions and stay on track, with your brand at every step.</p>
          <ul className="ticks">{PORTAL_LIST.map((t) => <li key={t}>{t}</li>)}</ul>
          <A className="link-arrow" href="/patient-portal-branded-websites/">Explore the portal and branded websites<Icon name="arrow" /></A></div>
      </div></section>

      {/* 9. Memberships and subscriptions */}
      <section className="sec" aria-labelledby="mem-h"><div className="wrap split">
        <div className="prose reveal"><Eyebrow>Memberships and subscriptions</Eyebrow><h2 id="mem-h">Regular income that never runs ahead of care</h2>
          <p className="lead" style={mt18}>Offer plans that cover appointments, tests and reviews. Keep billing beside the clinical record, so your team can pause a plan when a review is overdue or treatment stops.</p>
          <A className="link-arrow" href="/memberships-subscriptions/">Explore memberships and subscriptions<Icon name="arrow" /></A></div>
        <div className="reveal" style={d1}><Stage><MemberScreen /></Stage></div>
      </div></section>

      {/* 10. AI documentation */}
      <section className="sec sec-pale" aria-labelledby="ai-h"><div className="wrap split ai-split">
        <div className="prose reveal"><Eyebrow>AI documentation</Eyebrow><h2 id="ai-h">Keep patients and their GPs better informed</h2>
          <p className="lead" style={mt18}>NYMO Smart AI helps draft consultation notes, result summaries and GP letters. Your clinician checks, edits and approves each one before it is shared.</p>
          <p className="callout">The AI does not diagnose or decide treatment. Results always need a clinician&rsquo;s review.</p>
          <A className="link-arrow" href="/ai-clinical-documentation/">How NYMO Smart AI works<Icon name="arrow" /></A></div>
        <div className="reveal" style={d1}><AiLetters /></div>
      </div></section>

      {/* 11. Connected NYMO products and integrations */}
      <section className="sec" aria-labelledby="prod-h"><div className="wrap">
        <SecHead h2="Connect the clinic, lab and pharmacy" id="prod-h" />
        <ProductsBlock />
        <IntegrationLogos />
      </div></section>

      {/* 12. Security and governance */}
      <section className="sec sec-pale" aria-labelledby="sg-h"><div className="wrap">
        <SecHead h2="Keep personal information private" id="sg-h" />
        <SecurityBlocks />
        <p className="reveal center-link"><A className="link-arrow" href="/security-compliance-integrations/">Read about security and compliance<Icon name="arrow" /></A></p>
      </div></section>

      {/* 13. Implementation */}
      <section className="sec" aria-labelledby="impl-h"><div className="wrap">
        <SecHead h2="Get set up with help from a UK team" id="impl-h" />
        {hasPhoto(HOME_PHOTO) ? <figure className="group-photo reveal"><Photo src={HOME_PHOTO} sizes="(max-width: 1240px) 94vw, 1200px" /><figcaption>We start with how your clinic works today.</figcaption></figure> : null}
        <ol className="setup">{SETUP.map(([t, p], i) => <li key={t} className="reveal" style={vars({ "--d": i })}><span aria-hidden="true">{i + 1}</span><h3>{t}</h3><p>{p}</p></li>)}</ol>
        <div className="btn-row reveal"><a className="btn btn-outline" href="/book-a-demo/" data-intent="speak">Speak to Our Team<Icon name="arrow" /></a></div>
      </div></section>

      {/* 14. FAQs */}
      <FaqBlock idx={faqIdx} />
      {/* 15. Final call to action */}
      <CtaBand />
    </Page>
  );
}
