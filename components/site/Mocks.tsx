// NYMO Men's Health: interactive product screens with made-up patients.
// Behaviour lives in lib/site/behaviour.js (each block is found by its data-attribute).
// Brief rules for screens: made-up patients, no medicine names anywhere, and whether a result is in
// range is always written in words with a symbol, never shown by colour alone. Values are examples.
import type { CSSProperties, ReactNode } from "react";
import { Icon } from "@/components/core/Icon";
import type { IconName } from "@/components/core/icons";
import { HUB, type MockName } from "@/lib/site/content";

const CLINIC = "Alder House Clinic";
const DR = "Dr N. Adeyemi";
const PATIENT = "Daniel Hart";
const css = (o: Record<string, string | number>) => o as CSSProperties;

const Bar = ({ app, meta }: { app: string; meta: string }) => (
  <div className="scr-bar">
    <span className="app"><i aria-hidden="true">N</i>{app}</span>
    <span className="meta">{meta}</span>
  </div>
);
type Tone = "ok" | "warn" | "info" | "grey";
const Pill = ({ tone, children }: { tone: Tone; children: ReactNode }) => <span className={`pill pill-${tone}`}>{children}</span>;

/** Tabs: buttons and panels are paired by position (behaviour: data-tabset) */
const TabBar = ({ id, label, items }: { id: string; label: string; items: string[] }) => (
  <div className="seg" role="tablist" aria-label={label}>
    {items.map((t, i) => <button key={t} type="button" role="tab" id={`${id}-t${i}`} aria-controls={`${id}-p${i}`} aria-selected={i === 0} tabIndex={i === 0 ? 0 : -1}>{t}</button>)}
  </div>
);
const Panel = ({ id, i, children }: { id: string; i: number; children: ReactNode }) => (
  <div role="tabpanel" id={`${id}-p${i}`} aria-labelledby={`${id}-t${i}`} hidden={i !== 0}>{children}</div>
);
/** A line that can be ticked (behaviour: data-tick) */
const Tick = ({ on = false, children }: { on?: boolean; children: ReactNode }) => (
  <button type="button" className="tick-row" data-tick="" aria-pressed={on}><i aria-hidden="true"><Icon name="check" /></i><span>{children}</span></button>
);
/** A button with its confirmation beside it (behaviour: data-do) */
const Do = ({ say, icon, ghost = false, children }: { say: string; icon: IconName; ghost?: boolean; children: ReactNode }) => (
  <div className="scr-foot"><button type="button" className={`mini-btn${ghost ? " ghost" : ""}`} data-do={say}><Icon name={icon} /><span>{children}</span></button><p className="done-msg" role="status" hidden><Icon name="check" /><span></span></p></div>
);
const Phone = ({ className = "", children }: { className?: string; children: ReactNode }) => (
  <div className={`phone ${className}`}><div className="phone-in"><div className="phone-notch" aria-hidden="true"></div>{children}</div></div>
);

/* ---------------- 1. Results and review panel: the signature element ----------------
   Each blood test sits beside the clinical decision that followed it. Choosing a review date moves
   every marker along its range bar; earlier results stay behind as open rings. */
export const REVIEWS = ["Start", "3 months", "6 months", "12 months"];
const WHEN = ["14 January", "16 April", "9 July", "13 January"];
const START = 2;
type Test = { k: string; unit: string; lo: number; hi: number; min: number; max: number; dp: number; vals: number[]; dec: string[] };
export const TESTS: Test[] = [
  { k: "Hormone level", unit: "nmol/L", lo: 9, hi: 29, min: 0, max: 38, dp: 1, vals: [7.4, 14.6, 17.2, 16.8], dec: ["Repeat morning test before any decision", "No change", "No change", "No change, yearly review"] },
  { k: "Haematocrit", unit: "L/L", lo: 0.4, hi: 0.5, min: 0.34, max: 0.58, dp: 2, vals: [0.44, 0.47, 0.52, 0.48], dec: ["No action needed", "No action needed", "Repeat in six weeks, patient called", "Back in range, keep watching"] },
  { k: "Prostate test (PSA)", unit: "µg/L", lo: 0, hi: 3.5, min: 0, max: 5.5, dp: 1, vals: [0.8, 0.9, 1.0, 1.0], dec: ["Discussed, no action", "Steady, no action", "Steady, no action", "Steady, repeat in a year"] },
  { k: "Cholesterol", unit: "mmol/L", lo: 0, hi: 5, min: 0, max: 8, dp: 1, vals: [5.6, 5.2, 4.9, 4.8], dec: ["Diet advice, GP informed", "Repeat at six months", "In range, no action", "In range, no action"] },
];
const COMMENT = [
  "Two morning tests are needed before we discuss options.",
  "Feeling well. Side effects checked, none reported.",
  "One result is a little high. We talked it through by phone and agreed an extra test.",
  "All results reviewed together. Yearly review booked.",
];
const NEXT = ["Second blood test, 21 January", "Blood test, 2 July", "Extra blood test, 20 August", "Yearly review, January"];
export const pos = (t: Test, v: number) => Math.round(((v - t.min) / (t.max - t.min)) * 1000) / 10;
const state = (t: Test, v: number) => (v < t.lo ? "Below range" : v > t.hi ? "Above range" : "In range");

export function ResultsPanel({ id = "rs", compact = false }: { id?: string; compact?: boolean }) {
  const tests = compact ? TESTS.slice(0, 3) : TESTS;
  return (
    <div className={`screen rs${compact ? " compact" : ""}`} data-results="" data-start={START} data-comment={JSON.stringify(COMMENT)} data-next={JSON.stringify(NEXT)} data-when={JSON.stringify(WHEN)}>
      <Bar app="Results and review" meta={`${PATIENT}, 46`} />
      <div className="scr-body">
        <div className="seg rs-seg" role="group" aria-label="Review date">
          {REVIEWS.map((r, i) => <button key={r} type="button" data-review={i} aria-pressed={i === START}>{r}</button>)}
        </div>
        <div className="rs-head" aria-hidden="true"><span>Blood test</span><span>What was decided</span></div>
        <ul className="rs-list">
          {tests.map((t) => {
            const s = state(t, t.vals[START]);
            return (
              <li key={t.k} data-test={JSON.stringify({ v: t.vals.map((v) => v.toFixed(t.dp)), p: t.vals.map((v) => pos(t, v)), s: t.vals.map((v) => state(t, v)), d: t.dec })}>
                <div className="rs-res">
                  <div className="rs-top"><b>{t.k}</b><span className="rs-val"><strong data-val="">{t.vals[START].toFixed(t.dp)}</strong> {t.unit}</span></div>
                  <div className="rs-bar" aria-hidden="true">
                    <span className="rs-range" style={css({ left: `${pos(t, t.lo)}%`, width: `${pos(t, t.hi) - pos(t, t.lo)}%` })}></span>
                    {t.vals.map((v, i) => <i key={i} data-dot={i} className={i === START ? "now" : i < START ? "was" : "next"} style={css({ left: `${pos(t, i > START ? t.vals[START] : v)}%` })}></i>)}
                  </div>
                  <span className={`rs-state${s === "In range" ? "" : " out"}`} data-state=""><Icon name="check" className="in" /><Icon name="alert" className="al" /><span>{s}</span></span>
                </div>
                <div className="rs-dec"><span className="sr">Decision: </span><span data-dec="">{t.dec[START]}</span></div>
              </li>
            );
          })}
        </ul>
        <div className="rs-note"><p data-comment-out="">{COMMENT[START]}</p><small>{DR}, <span data-when-out="">{WHEN[START]}</span></small></div>
        <p className="rs-next" aria-live="polite"><Icon name="calendar" /><span><b>Next:</b> <span data-next-out="">{NEXT[START]}</span></span></p>
        {compact ? null : <p className="redact-note" id={`${id}-n`}>Made-up patient. Values and ranges are examples: each laboratory sets its own.</p>}
      </div>
    </div>
  );
}
/** Homepage hero: the panel in front of the photo, with the patient's plan behind it */
export function HeroBoard() {
  return (
    <div className="hero-board">
      <ResultsPanel id="hero" compact />
      <dl className="sum-card">
        <div><dt>Plan</dt><dd>Active</dd></div>
        <div><dt>Next prescription</dt><dd>Held until the extra test</dd></div>
        <div><dt>GP letter</dt><dd>Approved</dd></div>
      </dl>
    </div>
  );
}

/* ---------------- 2. One test across a year, with the reference range behind it ---------------- */
const TM = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan"];
type Trend = { k: string; unit: string; lo: number; hi: number; min: number; max: number; dp: number; pts: [number, number][] };
const TREND: Trend[] = [
  { k: "Haematocrit", unit: "L/L", lo: 0.4, hi: 0.5, min: 0.36, max: 0.56, dp: 2, pts: [[0, 0.44], [3, 0.47], [6, 0.52], [7, 0.49], [12, 0.48]] },
  { k: "Hormone level", unit: "nmol/L", lo: 9, hi: 29, min: 0, max: 36, dp: 1, pts: [[0, 7.4], [3, 14.6], [6, 17.2], [7, 16.5], [12, 16.8]] },
  { k: "PSA", unit: "µg/L", lo: 0, hi: 3.5, min: 0, max: 5, dp: 1, pts: [[0, 0.8], [3, 0.9], [6, 1.0], [7, 1.0], [12, 1.0]] },
];
const TDEC = ["Repeat morning test before any decision", "Reviewed, no change", "Extra test arranged, patient called", "Back in range, no change", "Yearly review booked"];
export function TrendScreen() {
  const x = (m: number) => (m / 12) * 100;
  const y = (t: Trend, v: number) => 100 - ((v - t.min) / (t.max - t.min)) * 100;
  const S = 2, t0 = TREND[0];
  return (
    <div className="screen tr" data-trend="" data-start={S} data-dec={JSON.stringify(TDEC)} data-months={JSON.stringify(["January", "April", "July", "August", "January"])}>
      <Bar app="Change over time" meta={`${PATIENT}, 46`} />
      <div className="scr-body">
        <div className="oc-top">
          <div className="seg" role="group" aria-label="Blood test">{TREND.map((t, i) => <button key={t.k} type="button" data-series-btn={i} aria-pressed={i === 0}>{t.k}</button>)}</div>
          <div className="tr-read" aria-live="polite"><b data-tr-val="">{t0.pts[S][1].toFixed(t0.dp)}</b><span><span data-tr-unit="">{t0.unit}</span>, <span data-tr-month="">July</span><br /><span data-tr-state="">Above range</span></span></div>
        </div>
        <div className="tr-plot" data-tr-plot="">
          {TREND.map((t, i) => (
            <div key={t.k} className={`tr-series${i === 0 ? " on" : ""}`} data-tr-series={JSON.stringify({ u: t.unit, v: t.pts.map((p) => p[1].toFixed(t.dp)), x: t.pts.map((p) => x(p[0])), y: t.pts.map((p) => y(t, p[1])), s: t.pts.map((p) => (p[1] < t.lo ? "Below range" : p[1] > t.hi ? "Above range" : "In range")) })}>
              <span className="tr-band" style={css({ top: `${y(t, t.hi)}%`, height: `${y(t, t.lo) - y(t, t.hi)}%` })}><small>Laboratory range {t.lo ? `${t.lo.toFixed(t.dp)} to ${t.hi.toFixed(t.dp)}` : `up to ${t.hi.toFixed(t.dp)}`}</small></span>
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline points={t.pts.map((p) => `${x(p[0]).toFixed(1)},${y(t, p[1]).toFixed(1)}`).join(" ")} /></svg>
              {t.pts.map((p, k) => <i key={k} className={p[1] < t.lo || p[1] > t.hi ? "out" : undefined} style={css({ left: `${x(p[0])}%`, top: `${y(t, p[1])}%` })}></i>)}
            </div>
          ))}
          <span className="oc-cross" data-tr-cross="" style={css({ left: `${x(6)}%` })}></span>
        </div>
        <div className="tr-months" aria-hidden="true">{TM.map((m, i) => (i % 3 ? null : <span key={i} style={css({ left: `${x(i)}%` })}>{m}</span>))}</div>
        <div className="tr-steps" role="group" aria-label="Decision">{t0.pts.map((p, i) => <button key={i} type="button" data-tr-pt={i} aria-pressed={i === S} style={css({ left: `${x(p[0])}%` })} aria-label={["January", "April", "July", "August", "January, a year later"][i]}><i></i></button>)}</div>
        <div className="rs-note"><p data-tr-dec="">{TDEC[S]}</p><small>Recorded by {DR}</small></div>
        <p className="redact-note">Made-up patient. A diamond marks a result outside the range.</p>
      </div>
    </div>
  );
}

/* ---------------- 3. Connected platform: four parts around one patient record ---------------- */
export function PlatformHub() {
  return (
    <div className="plat" data-hub="">
      <svg className="plat-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {[[18, 16], [82, 16], [18, 84], [82, 84]].map(([a, b], i) => <path key={i} data-wire={i} className={i === 0 ? "on" : undefined} d={`M${a} ${b} C${a} 50 50 ${b} 50 50`} />)}
      </svg>
      {HUB.map((h, i) => <button key={h.id} type="button" className={`plat-node n${i}`} data-node={i} data-line={h.line} aria-pressed={i === 0}><span className="ic"><Icon name={h.icon} /></span>{h.t}</button>)}
      <div className="plat-core">
        <span className="plat-tag">One patient record</span><b>{PATIENT}, 46</b>
        <p aria-live="polite" data-hub-line="">{HUB[0].line}</p>
        <span className="plat-next"><Icon name="calendar" />Six-month review today</span>
      </div>
    </div>
  );
}

/* ---------------- 4. Clinic dashboard + report ---------------- */
const DASH: [string, [string, string, string][]][] = [
  ["Appointments", [["09:20", "Owen Price", "New assessment, room 2"], ["10:00", "Samir Patel", "Video review"], ["10:40", "Keith Lawson", "Yearly review"], ["11:30", "Marcus Bell", "Follow-up, room 1"]]],
  ["Results to review", [["Today", PATIENT, "One result above range"], ["Today", "Tom Reid", "All in range"], ["Yesterday", "Joseph Grant", "Sample to repeat"]]],
  ["Reviews due", [["Today", "Keith Lawson", "Yearly review booked"], ["3 days late", "Ivor Lloyd", "Reminder sent"], ["9 days late", "Aled Morris", "Reminder sent"]]],
  ["Payments to check", [["Today", "Aled Morris", "Card expired"]]],
];
export function Dashboard() {
  return (
    <div className="screen" data-tabset="">
      <Bar app="Today" meta={CLINIC} />
      <div className="scr-body">
        <div className="dash-tiles" role="tablist" aria-label="Show">{DASH.map(([l, r], i) => <button key={l} type="button" role="tab" id={`ds-t${i}`} aria-controls={`ds-p${i}`} aria-selected={i === 0} tabIndex={i === 0 ? 0 : -1}><b>{r.length}</b><span>{l}</span></button>)}</div>
        {DASH.map(([l, r], i) => <Panel key={l} id="ds" i={i}><table className="tbl"><caption className="sr">{l}</caption><thead className="sr"><tr><th scope="col">When</th><th scope="col">Patient</th><th scope="col">Note</th></tr></thead><tbody>{r.map((c) => <tr key={c[1]}><td>{c[0]}</td><td><b>{c[1]}</b></td><td>{c[2]}</td></tr>)}</tbody></table></Panel>)}
        <p className="redact-note">Example patients.</p>
      </div>
    </div>
  );
}
const REPORT: [string, string, string, [string, number][]][] = [
  ["Active patients", "Patients with an open plan, by month", "", [["Aug", 212], ["Sep", 226], ["Oct", 241], ["Nov", 249], ["Dec", 263]]],
  ["Reviews on time", "Share of reviews completed by their due date", "%", [["Aug", 84], ["Sep", 86], ["Oct", 91], ["Nov", 90], ["Dec", 94]]],
  ["Video", "Share of appointments held by video", "%", [["Aug", 38], ["Sep", 41], ["Oct", 40], ["Nov", 44], ["Dec", 47]]],
];
export function ReportScreen() {
  return (
    <div className="screen" data-tabset="">
      <Bar app="Clinic report" meta={`${CLINIC} · example`} />
      <div className="scr-body">
        <TabBar id="rp" label="Report" items={REPORT.map((r) => r[0])} />
        {REPORT.map(([k, cap, unit, rows], i) => {
          const max = Math.max(...rows.map((r) => r[1])) * 1.15;
          return <Panel key={k} id="rp" i={i}><div className="scr-sub" style={{ marginTop: 10 }}>{cap}</div>
            <ul className="bars">{rows.map(([m, v]) => <li key={m} style={css({ "--v": `${(v / max) * 100}%` })}><b>{v}{unit}</b><i aria-hidden="true"></i><span>{m}</span></li>)}</ul></Panel>;
        })}
        <Do say="Report ready to download." icon="doc" ghost>Prepare monthly report</Do>
      </div>
    </div>
  );
}

/* ---------------- 5. Online sign-up form ---------------- */
export function IntakeScreen() {
  return (
    <div className="screen" data-tabset="">
      <Bar app="Online sign-up" meta="Owen Price, 51" />
      <div className="scr-body">
        <TabBar id="in" label="Sign-up form" items={["History", "Symptoms", "Consent"]} />
        <Panel id="in" i={0}>
          <dl className="kv rows"><div><dt>Conditions</dt><dd>High blood pressure</dd></div><div><dt>Medicines</dt><dd>One regular medicine, listed</dd></div><div><dt>Allergies</dt><dd>None known</dd></div><div><dt>GP</dt><dd>Millbrook Surgery, happy to share</dd></div></dl>
          <p className="flag"><Icon name="alert" />For the clinician: blood pressure to be discussed at the first appointment.</p>
        </Panel>
        <Panel id="in" i={1}>
          <dl className="kv rows"><div><dt>Tiredness</dt><dd>Most days, for six months</dd></div><div><dt>Sleep</dt><dd>Wakes two or three times</dd></div><div><dt>Mood</dt><dd>Lower than usual</dd></div><div><dt>In his words</dt><dd>&ldquo;I would like to know what is going on.&rdquo;</dd></div></dl>
        </Panel>
        <Panel id="in" i={2}>
          <div className="tick-list" data-consent=""><p className="as-h"><span className="scr-title">Consent</span><span className="pill pill-info" data-count="">2 of 4 recorded</span></p>
            <Tick on>Use of information explained</Tick><Tick on>Blood tests explained</Tick><Tick>Share information with the GP</Tick><Tick>Video consultation agreed</Tick></div>
        </Panel>
        <p className="redact-note">Made-up patient.</p>
      </div>
    </div>
  );
}

/* ---------------- 6. Status trails: online journey, lab sample, pharmacy order ----------------
   One pattern: a list of steps and a button that moves to the next one (behaviour: data-trail) */
type Step = [title: string, when: string];
function Trail({ steps, at, cta, note }: { steps: Step[]; at: number; cta: string; note?: ReactNode }) {
  return (
    <div data-trail="">
      <ol className="tl">{steps.map(([t, w], i) => <li key={t} className={i < at ? "done" : i === at ? "now" : undefined}><span>{t}<small>{w}</small></span></li>)}</ol>
      {note}
      <div className="scr-foot"><button type="button" className="mini-btn" data-trail-next=""><span>{cta}</span><Icon name="arrow" /></button><span className="scr-sub" aria-live="polite" data-trail-live="">Step {at + 1} of {steps.length}</span></div>
    </div>
  );
}
export function OnlineScreen() {
  return (
    <div className="screen" data-filter="">
      <Bar app="Online clinic" meta="Samir Patel, 38" />
      <div className="scr-body">
        <div className="as-h"><div className="scr-title">Where this patient is</div><Pill tone="info">Clinician review first</Pill></div>
        <Trail at={3} cta="Move to the next step" steps={[["Signed up, identity checked", "Mon, 19:42"], ["Test kit delivered", "Wed"], ["Sample received by the lab", "Fri"], ["Clinician reviews results", "Before any consultation"], ["Video consultation", "Booked after the review"], ["Prescription, if appropriate", "Prescriber decides"], ["Order sent to the pharmacy", "Tracked to the door"]]} />
      </div>
    </div>
  );
}
const SAMPLES: [string, string, string, Tone, string, string][] = [
  [PATIENT, "Hormone review panel", "To review", "warn", "r", "Result in 08:14"], ["Aled Morris", "Yearly review panel", "At the lab", "info", "l", "Received yesterday"],
  ["Joseph Grant", "First assessment panel", "Repeat needed", "warn", "r", "Sample too small"], ["Owen Price", "First assessment panel", "Sent", "info", "l", "Posted Tuesday"], ["Keith Lawson", "Yearly review panel", "Reviewed", "ok", "d", DR],
];
export function LabScreen() {
  return (
    <div className="screen" data-filter="">
      <Bar app="Lab requests" meta={CLINIC} />
      <div className="scr-body">
        <div className="as-h"><div className="scr-title">Samples this week</div>
          <div className="seg" role="group" aria-label="Show">{[["all", "All"], ["r", "Needs action"], ["l", "On the way"]].map(([f, t], i) => <button key={f} type="button" data-f={f} aria-pressed={i === 0}>{t}</button>)}</div></div>
        <table className="tbl"><thead><tr><th scope="col">Patient</th><th scope="col">Tests</th><th scope="col">Status</th></tr></thead>
          <tbody>{SAMPLES.map(([n, t, s, tone, f, w]) => <tr key={n} data-s={f}><td><b>{n}</b></td><td>{t}<small>{w}</small></td><td><Pill tone={tone}>{s}</Pill></td></tr>)}</tbody></table>
        <Do say="Repeat kit requested for Joseph Grant." icon="repeat">Arrange the repeat test</Do>
      </div>
    </div>
  );
}
export function PharmacyScreen() {
  return (
    <div className="screen" data-tabset="">
      <Bar app="Order 20418" meta="NYMO Rx to NYMO PMR" />
      <div className="scr-body">
        <TabBar id="ph" label="Order" items={["Status", "Pharmacist query"]} />
        <Panel id="ph" i={0}>
          <Trail at={2} cta="Update the status" steps={[["Prescription signed", `${DR}, Mon 11:05`], ["Received by the pharmacy", "Mon 11:06"], ["Clinical check", "Pharmacist, Mon 14:20"], ["Dispensed and checked", "Two staff recorded"], ["Sent to the patient", "Tracked delivery"], ["Delivered", "Shown to the clinic and patient"]]} />
        </Panel>
        <Panel id="ph" i={1}>
          <div className="chat"><p><b>Pharmacist</b>Please confirm the date of the last blood test.</p><p className="me"><b>{DR}</b>6 July. Reviewed the same day, all in range.</p><p><b>Pharmacist</b>Thank you. Clinical check complete.</p></div>
          <p className="scr-sub">The question and the answer stay with the order.</p>
        </Panel>
      </div>
    </div>
  );
}
const STOCK: [string, string, string, Tone, string][] = [["Item A, 30 pack", "24 on the shelf", "Mar 2028", "ok", "a"], ["Item B, 30 pack", "6 on the shelf", "Low, order due", "warn", "x"], ["Item C, 28 pack", "11 on the shelf", "Expires next month", "warn", "x"], ["Controlled drug, item D", "Register and shelf agree", "Counted today", "ok", "a"]];
export function StockScreen() {
  return (
    <div className="screen" data-filter="">
      <Bar app="NYMO PMR" meta="Stock and register" />
      <div className="scr-body">
        <div className="as-h"><div className="scr-title">Dispensary</div><div className="seg" role="group" aria-label="Show"><button type="button" data-f="all" aria-pressed="true">All</button><button type="button" data-f="x" aria-pressed="false">Needs action</button></div></div>
        <table className="tbl"><thead><tr><th scope="col">Item</th><th scope="col">Stock</th><th scope="col">Date</th></tr></thead><tbody>{STOCK.map(([n, q, e, tone, f]) => <tr key={n} data-s={f}><td>{n}</td><td>{q}</td><td><Pill tone={tone}>{e}</Pill></td></tr>)}</tbody></table>
        <Do say="Added to the next order." icon="box" ghost>Reorder item B</Do>
        <p className="redact-note">Item names are left out of this example.</p>
      </div>
    </div>
  );
}

/* ---------------- 7. Prescriber checks, dose history, controlled drug records ---------------- */
export function PrescribeScreen() {
  return (
    <div className="screen" data-tabset="">
      <Bar app="Prescribing" meta={`${PATIENT}, 46`} />
      <div className="scr-body">
        <TabBar id="pr" label="Prescribing" items={["Checks", "Dose history", "Medicines list"]} />
        <Panel id="pr" i={0}>
          <div className="tick-list" data-consent="" data-gate=""><p className="as-h"><span className="scr-title">Before you prescribe</span><span className="pill pill-info" data-count="">3 of 4 recorded</span></p>
            <Tick on>Latest results reviewed<small>9 July</small></Tick><Tick on>Interactions and allergies checked<small>One alert, discussed</small></Tick><Tick on>Side effects discussed<small>None reported</small></Tick><Tick>Extra blood test reviewed<small>Test on 20 August</small></Tick></div>
          <p className="flag" data-gate-msg="" data-open="All checks recorded. The prescriber can now decide." data-shut="One check is still open. The prescription stays on hold."><Icon name="alert" /><span>One check is still open. The prescription stays on hold.</span></p>
        </Panel>
        <Panel id="pr" i={1}>
          <ol className="tl"><li className="done"><span>Started<small>28 January · {DR} · after two morning tests</small></span></li><li className="done"><span>Reduced<small>16 April · {DR} · at the three-month review</small></span></li><li className="now"><span>No change<small>9 July · {DR} · extra blood test arranged</small></span></li></ol>
        </Panel>
        <Panel id="pr" i={2}>
          <table className="tbl"><thead><tr><th scope="col">Medicine</th><th scope="col">From</th><th scope="col">Alert</th></tr></thead><tbody><tr><td>Medicine 1</td><td>This clinic</td><td><Pill tone="ok">None</Pill></td></tr><tr><td>Medicine 2</td><td>GP</td><td><Pill tone="ok">None</Pill></td></tr><tr><td>Medicine 3</td><td>Bought by patient</td><td><Pill tone="warn">Discussed</Pill></td></tr></tbody></table>
        </Panel>
        <p className="redact-note">Made-up patient. Medicine names are left out.</p>
      </div>
    </div>
  );
}
const REG: [string, string, string, string, string][] = [["9 Jul", "Prescribed", DR, "1 pack", "p"], ["10 Jul", "Supplied", "Pharmacist, R. Osborne", "1 pack", "s"], ["11 Jun", "Supplied", "Pharmacist, R. Osborne", "1 pack", "s"], ["11 Jun", "Prescribed", DR, "1 pack", "p"]];
export function RegisterScreen() {
  return (
    <div className="screen" data-filter="">
      <Bar app="Controlled drug records" meta={PATIENT} />
      <div className="scr-body">
        <div className="as-h"><div className="scr-title">June and July</div>
          <div className="seg" role="group" aria-label="Show"><button type="button" data-f="all" aria-pressed="true">All</button><button type="button" data-f="p" aria-pressed="false">Prescribed</button><button type="button" data-f="s" aria-pressed="false">Supplied</button></div></div>
        <table className="tbl"><thead><tr><th scope="col">Date</th><th scope="col">Entry</th><th scope="col">By</th><th scope="col">Quantity</th></tr></thead>
          <tbody>{REG.map(([d, e, b, q, s]) => <tr key={d + e} data-s={s}><td>{d}</td><td>{e}</td><td>{b}</td><td>{q}</td></tr>)}</tbody></table>
        <p className="scr-sub trail"><Icon name="history" className="inl" />Last viewed by {DR}, today at 09:12</p>
      </div>
    </div>
  );
}

/* ---------------- 8. Private assessment (sexual health) ---------------- */
export function AssessScreen() {
  return (
    <div className="screen" data-tabset="">
      <Bar app="Private assessment" meta="Marcus Bell, 57" />
      <div className="scr-body">
        <TabBar id="as" label="Assessment" items={["Wider health", "What he told us", "Outcome"]} />
        <Panel id="as" i={0}>
          <div className="tick-list" data-consent=""><p className="as-h"><span className="scr-title">Health checks</span><span className="pill pill-info" data-count="">3 of 5 recorded</span></p>
            <Tick on>Blood pressure<small>148/92, to repeat</small></Tick><Tick on>Heart history and chest pain<small>None reported</small></Tick><Tick on>Current medicines<small>Listed and checked</small></Tick><Tick>Diabetes and cholesterol tests<small>Requested today</small></Tick><Tick>Mood and wellbeing<small>To discuss</small></Tick></div>
        </Panel>
        <Panel id="as" i={1}><dl className="kv rows"><div><dt>Started</dt><dd>About a year ago</dd></div><div><dt>Wants to know</dt><dd>Whether something else is wrong</dd></div><div><dt>Prefers</dt><dd>Messages, not phone calls</dd></div></dl></Panel>
        <Panel id="as" i={2}><p className="c-text dec">Blood pressure to be checked again before treatment is discussed. Letter to the GP agreed with Marcus.</p><Do say="Follow-up booked for Tuesday, 18:20 by video." icon="calendar">Book the follow-up</Do></Panel>
        <p className="redact-note">Made-up patient.</p>
      </div>
    </div>
  );
}

/* ---------------- 9. Reviews due + schedule ---------------- */
const DUE: [string, string, string, Tone, string, string][] = [
  [PATIENT, "One result above range", "Needs a clinician", "warn", "c", "Six-month review"], ["Ivor Lloyd", "3 days late", "Overdue", "warn", "o", "Three-month review"],
  ["Keith Lawson", "Today, 10:40", "Booked", "ok", "d", "Yearly review"], ["Tom Reid", "Due 18 July", "Due soon", "info", "d", "Six-month review"], ["Aled Morris", "9 days late", "Overdue", "warn", "o", "Yearly review"],
];
export function ReviewsScreen() {
  return (
    <div className="screen" data-filter="">
      <Bar app="Patient reviews" meta={CLINIC} />
      <div className="scr-body">
        <div className="seg" role="group" aria-label="Show">{[["all", "All"], ["d", "Due"], ["o", "Overdue"], ["c", "Needs a clinician"]].map(([f, t], i) => <button key={f} type="button" data-f={f} aria-pressed={i === 0}>{t}</button>)}</div>
        <ul className="rv">{DUE.map(([n, w, s, tone, f, r]) => <li key={n} data-s={f}><span className="rv-n"><b>{n}</b><small>{r}</small></span><span className="rv-w">{w}</span><Pill tone={tone}>{s}</Pill></li>)}</ul>
        <Do say="Reminders sent to two patients by text." icon="chat">Remind overdue patients</Do>
      </div>
    </div>
  );
}
const POINTS: [string, string, boolean][] = [["6 weeks", "Message check-in", false], ["3 months", "Blood test and review", true], ["6 months", "Blood test and review", true], ["12 months", "Full review", true], ["Every year", "Full review", true]];
export function ScheduleScreen() {
  return (
    <div className="screen" data-sched="">
      <Bar app="Review schedule" meta="Hormone service" />
      <div className="scr-body">
        <div className="as-h"><div className="scr-title">Review points</div><span className="pill pill-info" data-sched-count="" aria-live="polite">4 points set</span></div>
        <div className="sch" role="group" aria-label="Review points">{POINTS.map(([p, w, on]) => <button key={p} type="button" data-point="" aria-pressed={on}><i aria-hidden="true"><Icon name="check" /></i><b>{p}</b><small>{w}</small></button>)}</div>
        <p className="scr-sub"><Icon name="shield" className="inl" />Example schedule, approved by the clinical lead. Changes are recorded.</p>
        <Do say="Saved. New patients will follow this schedule." icon="check">Save schedule</Do>
      </div>
    </div>
  );
}

/* ---------------- 10. Memberships + payments ---------------- */
export function MemberScreen() {
  return (
    <div className="screen mb" data-member="">
      <Bar app="Membership" meta="Ivor Lloyd, 62" />
      <div className="scr-body">
        <div className="mb-3">
          <div><span>Plan</span><b>Ongoing care</b><small>Appointments, tests and reviews</small><span className="pill pill-ok" data-mb-state="">Active</span></div>
          <div><span>Next payment</span><b data-mb-pay="">1 August</b><small data-mb-paynote="">Monthly, by card</small></div>
          <div className="warn"><span>Next clinical review</span><b>Was due 6 July</b><small>Reminder sent twice</small><Pill tone="warn">Overdue</Pill></div>
        </div>
        <p className="flag"><Icon name="alert" /><span data-mb-msg="">This plan renews before the overdue review. Pause it until the review is done?</span></p>
        <div className="scr-foot"><button type="button" className="mini-btn" data-mb-toggle="" aria-pressed="false">Pause the plan</button><span className="scr-sub">Reason recorded: review overdue</span></div>
      </div>
    </div>
  );
}
const PAY: [string, string, string, Tone, string][] = [["Aled Morris", "Card expired", "Failed", "warn", "f"], ["Tom Reid", "Renewed today", "Paid", "ok", "p"], ["Ivor Lloyd", "Review overdue", "Paused", "grey", "h"], ["Keith Lawson", "Renewed today", "Paid", "ok", "p"], ["Joseph Grant", "Not enough funds", "Failed", "warn", "f"]];
export function PaymentsScreen() {
  return (
    <div className="screen" data-filter="">
      <Bar app="NYMO Pay" meta="Renewals this week" />
      <div className="scr-body">
        <div className="seg" role="group" aria-label="Show">{[["all", "All"], ["f", "Failed"], ["h", "Paused"], ["p", "Paid"]].map(([f, t], i) => <button key={f} type="button" data-f={f} aria-pressed={i === 0}>{t}</button>)}</div>
        <ul className="rv">{PAY.map(([n, w, s, tone, f]) => <li key={n} data-s={f}><span className="rv-n"><b>{n}</b></span><span className="rv-w">{w}</span><Pill tone={tone}>{s}</Pill></li>)}</ul>
        <Do say="Message sent with a secure link to update the card." icon="mail">Ask Aled for a new card</Do>
      </div>
    </div>
  );
}

/* ---------------- 11. Patient portal and branded website ---------------- */
const Site = ({ children }: { children?: ReactNode }) => (
  <div className="browser site-mock"><div className="browser-bar"><i></i><i></i><i></i><span>alderhouse.example</span></div>
    <div className="site-in"><div className="site-nav"><b><i aria-hidden="true">A</i>Alder House</b><span>Services</span><span>Our team</span><span>Sign in</span></div>
      <div className="site-hero"><strong>Talk to someone who listens</strong><p>Men&rsquo;s health appointments in person or by video.</p><span className="site-btn">Start in private</span></div>{children}</div></div>
);
export function Portal() {
  return (
    <div className="portal-scene" data-portal="">
      <Site />
      <div className="phones">
        <Phone>
          <div className="ph-head"><b>Alder House</b><span>Hello, Daniel</span></div>
          <div className="ph-body">
            <div className="ph-label">To do in private</div>
            {["Symptom form", "Confirm your details", "Choose a time"].map((t) => <button key={t} type="button" className="ph-task" data-task="" aria-pressed="false"><i><Icon name="check" /></i>{t}</button>)}
            <div className="ph-card"><div className="ph-label">Next appointment</div><b className="ph-appt">Thu 27 Aug, 18:20</b><span className="scr-sub">By video, {DR}</span></div>
            <p className="scr-sub" data-tasks-left="" aria-live="polite">3 things to do</p>
          </div>
        </Phone>
        <Phone className="ph-2">
          <div className="ph-head"><b>Results</b><span>Shared by your clinic</span></div>
          <div className="ph-body">
            <div className="ph-card"><div className="ph-label">9 July</div><p className="scr-sub">&ldquo;One result is a little high. It is worth checking again, so we have booked an extra test.&rdquo;</p><b className="ph-by">{DR}</b></div>
            <div className="ph-msg"><Icon name="doc" /><span><b>Letter to your GP</b><small>Shared with your agreement</small></span></div>
            <div className="ph-msg"><Icon name="card" /><span><b>Membership</b><small>Active, pause or cancel here</small></span></div>
            <button type="button" className="mini-btn ph-btn" data-do="Sent. We reply in working hours."><Icon name="chat" /><span>Ask a question</span></button>
            <p className="done-msg" role="status" hidden><Icon name="check" /><span></span></p>
          </div>
        </Phone>
      </div>
    </div>
  );
}
const BRANDS: [string, string, string][] = [["Slate", "#24445F", "#E4EBF1"], ["Forest", "#1F5743", "#E2EEE8"], ["Plum", "#5B2E4F", "#F1E6EE"], ["Bronze", "#7A4B14", "#F6EEE3"]];
export function BrandScreen() {
  return (
    <div className="brand-mock" data-brand="" style={css({ "--b": BRANDS[0][1], "--bs": BRANDS[0][2] })}>
      <div className="brand-pick" role="group" aria-label="Clinic colour">{BRANDS.map(([n, c, s], i) => <button key={n} type="button" data-c={c} data-soft={s} aria-pressed={i === 0}><i style={{ background: c }} aria-hidden="true"></i>{n}</button>)}</div>
      <Site><div className="site-row"><div><b>Tell us privately</b><small>A short form, at your pace</small></div><div><b>Meet your clinician</b><small>In person or by video</small></div><div><b>Stay in touch</b><small>Messages and results</small></div></div></Site>
    </div>
  );
}

/* ---------------- 12. AI documentation: the draft beside the approved letter ---------------- */
export function AiLetters() {
  return (
    <div className="ai2" data-ai="">
      <div className="screen ai-doc">
        <Bar app="NYMO Smart AI" meta="Draft" />
        <div className="scr-body">
          <div className="as-h"><div className="scr-title">Letter to Dr Lowe, GP</div><Pill tone="grey">Draft</Pill></div>
          <div className="letter">
            <p>Dear Dr Lowe,</p>
            <p data-line="1">I saw Mr Hart on 9 July. He is <s>doing really well</s> feeling well.</p>
            <p data-line="2">His haematocrit was <s>normal</s> 0.52, just above the laboratory&rsquo;s range.</p>
            <p data-line="3"><s>He mentioned problems at work.</s></p>
            <p data-line="4">We have arranged a repeat test in six weeks.</p>
          </div>
          <p className="scr-sub"><Icon name="pen" className="inl" />Crossed out: removed by the clinician.</p>
        </div>
      </div>
      <div className="screen ai-final">
        <Bar app="Approved version" meta="9 July" />
        <div className="scr-body">
          <div className="as-h"><div className="scr-title">Letter to Dr Lowe, GP</div><span className="pill pill-ok" data-ai-state="">Approved</span></div>
          <div className="letter">
            <p>Dear Dr Lowe,</p>
            <p data-line="1">I saw Mr Hart on 9 July. He is feeling well.</p>
            <p data-line="2">His haematocrit was 0.52, just above the laboratory&rsquo;s range.</p>
            <p data-line="4">We have arranged a repeat test in six weeks.</p>
          </div>
          <div className="stamp" data-approved=""><Icon name="shield" /><div><b>Approved by {DR}</b><small><span data-approved-time="">9 July, 16:48</span> · sent to the GP</small></div><button type="button" className="mini-btn ghost" data-ai-reset="">Try the approval</button></div>
          <div className="ai-tools" hidden data-ai-wait=""><button type="button" className="mini-btn" data-approve=""><Icon name="check" /><span>Approve letter</span></button><span className="scr-sub">Nothing is sent until {DR} approves it.</span></div>
        </div>
      </div>
    </div>
  );
}

export const MOCKS: Record<MockName, () => ReactNode> = {
  results: () => <ResultsPanel />, trend: TrendScreen, dash: Dashboard, report: ReportScreen, intake: IntakeScreen, online: OnlineScreen,
  lab: LabScreen, prescribe: PrescribeScreen, register: RegisterScreen, assess: AssessScreen, reviews: ReviewsScreen, schedule: ScheduleScreen,
  member: MemberScreen, payments: PaymentsScreen, pharmacy: PharmacyScreen, stock: StockScreen, portal: Portal, brand: BrandScreen, ai: AiLetters,
};
/** Phones and side-by-side documents sit flat; every other screen floats on the 3D stage */
export const UNSTAGED = new Set<MockName>(["portal", "ai"]);
