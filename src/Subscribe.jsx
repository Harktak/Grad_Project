import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { Accessibility, Activity, ArrowRight, Asterisk, Bone, BookOpen, Check, Clock, CreditCard, Footprints, GitFork, Info as InfoIcon, Landmark, Lock, Pencil, Play, ShieldCheck, Smartphone, Star, TrendingUp, User } from "lucide-react";
import { PLANS, money, priceText } from "./data/plans";
import { EXERCISES } from "./data/exercises";
import { useDemo } from "./demo-state";

const card = "rounded-2xl border border-line bg-white p-8 shadow-soft";
const btn = "inline-block rounded-full bg-navy px-6 py-3 text-center text-sm font-semibold text-white";
const ghost = "inline-block rounded-full border border-brand px-6 py-3 text-sm font-semibold text-brand";
const input = "mt-2 w-full rounded-full border border-line bg-[#f3f8fb] px-5 py-3.5 text-sm";
const Page = ({ children, w = "max-w-[1072px]" }) => <><Navbar authed /><main className={`mx-auto ${w} space-y-12 px-4 py-16`}>{children}</main><Footer cta={false} exercises /></>;
const usePlan = () => { const [q] = useSearchParams(); const n = PLANS[q.get("plan")] ? q.get("plan") : "Standard"; return n; };

const Head = ({ step, title, sub }) => (
  <section className="rounded-2xl border border-line bg-gradient-to-r from-white to-tint p-10">
    <ol className="mb-4 flex flex-wrap gap-4 text-xs font-semibold text-brand">{["Choose Plan", "Your Information", "Payment"].map((s, i) => (
      <li key={s} className={`rounded-full px-3 py-1.5 ${i + 1 === step ? "bg-navy text-white" : "bg-white"}`}>{i + 1 < step ? <Check size={12} /> : i + 1} {s}</li>
    ))}</ol>
    <h1 className="text-4xl font-bold text-brand">{title}</h1><p className="mt-2 text-slate-600">{sub}</p>
  </section>
);

export const Plans = () => (
  <Page w="max-w-[1376px]">
    <section className="grid items-center gap-8 rounded-3xl border border-line bg-gradient-to-br from-white to-[#eef7fb] p-8 shadow-soft md:grid-cols-[1.3fr_1fr] md:p-12">
      <div>
        <h1 className="text-[40px] font-bold leading-[1.15] text-brand md:text-[50px]">Choose the Right Plan for Your Recovery Journey</h1>
        <p className="mt-6 max-w-xl text-lg text-slate-600">Flexible plans designed to support your rehabilitation journey, help you stay consistent, and track your exercise progress.</p>
        <ul className="mt-6 flex flex-wrap gap-5 text-sm font-semibold text-brand">{["Guided home sessions", "Clear progress tracking", "Switch or cancel anytime"].map((t) => <li key={t} className="flex items-center gap-2"><span className="grid size-6 place-items-center rounded-full border border-line bg-tint"><Check size={13} /></span>{t}</li>)}</ul>
      </div>
      <div className="relative">
        <img src="/assets/dash.jpg" alt="Man stretching during a guided home session" className="aspect-[500/340] w-full rounded-2xl object-cover shadow-soft" />
        <p className="absolute inset-x-4 bottom-4 flex items-center gap-3 rounded-2xl border border-line bg-white/95 p-3 text-xs text-muted"><span className="grid size-10 place-items-center rounded-full bg-tint text-brand"><Activity size={18} /></span><span className="flex-1"><b className="block text-sm text-brand">Real-Time Movement Guidance</b>{new Set(EXERCISES.map((x) => x.area)).size} body areas • Guided rep tracking</span><span className="rounded-full bg-tint px-3 py-1 font-semibold text-brand">7-Day Trial</span></p>
      </div>
    </section>
    <section>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-3"><div><h2 className="text-[28px] font-bold text-brand">Compare Rehabilitation Packages</h2><p className="text-slate-600">Start with a 7-day free trial or pick the monthly plan that fits your routine.</p></div>
        <Link to="/my-subscription" className="text-sm font-semibold text-brand">Already subscribed? View My Subscription →</Link></div>
      <div className="grid items-start gap-5 md:grid-cols-2 lg:grid-cols-4">{Object.entries(PLANS).map(([key, p]) => (
        <article key={key} className={`flex flex-col rounded-3xl border bg-white p-7 ${p.highlight ? "border-2 border-sky shadow-soft lg:-mt-2" : "border-line"}`}>
          <div className="flex items-center justify-between text-xs"><span className={`flex items-center gap-1 rounded-full px-3 py-1 font-bold tracking-wide text-brand ${p.highlight ? "bg-navy !text-white" : "border border-line bg-tint"}`}>{p.highlight && <Star size={11} fill="currentColor" />}{p.tag}</span><span className={p.highlight ? "font-semibold text-brand" : "text-muted"}>{p.meta}</span></div>
          <h3 className="mt-6 text-2xl font-bold text-brand">{p.name}</h3>
          <p className="mt-5 whitespace-nowrap text-[40px] font-bold leading-none text-brand">{money(p.price)} <span className="text-sm font-medium text-muted">{p.unit}</span></p>
          <p className="mt-5 min-h-16 text-sm leading-6 text-slate-600">{p.blurb}</p>
          <p className="mt-4 border-t border-line pt-5 text-xs font-bold tracking-wide text-brand">WHAT IS INCLUDED</p>
          <ul className="mb-6 mt-4 flex-1 space-y-3 text-sm text-brand">{p.features.map((x) => <li key={x} className="flex gap-3"><span className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full ${p.highlight ? "bg-navy text-white" : "border border-line bg-tint"}`}><Check size={11} /></span>{x}</li>)}</ul>
          {p.footnote && <p className="mb-3 text-xs text-muted">{p.footnote}</p>}
          <Link to={`/your-information?plan=${key}`} className={`flex items-center justify-center gap-2 rounded-full border border-brand py-3.5 text-sm font-semibold ${p.highlight ? "bg-navy text-white" : "bg-white text-brand"}`}>{p.cta}{p.highlight && <ArrowRight size={15} />}</Link>
        </article>))}</div>
    </section>
    <section className={`${card} grid gap-8 md:grid-cols-3`}>{[[Clock, "7 Days Free, Zero Commitment", "Start your 7-day free trial without entering payment details or facing automatic charges."], [GitFork, "Flexible Plan Changes", "Upgrade, downgrade, or cancel your monthly package anytime directly from My Subscription."], [ShieldCheck, "Clear Session Insights", "Keep every repetition count, session duration, and progress summary organized in one place."]].map(([Icon, t, d]) => (
      <div key={t} className="flex gap-4"><span className="grid size-12 shrink-0 place-items-center rounded-full bg-tint text-brand"><Icon size={20} /></span><div><h3 className="font-bold text-brand">{t}</h3><p className="mt-1 text-sm text-slate-600">{d}</p></div></div>))}</section>
  </Page>
);

const areas = ["Neck & Cervical", "Shoulder", "Upper Back", "Lower Back", "Knee", "Hip", "Ankle & Foot"];
const areaIcon = { "Neck & Cervical": User, Shoulder: Accessibility, "Upper Back": Asterisk, "Lower Back": Activity, Knee: Bone, Hip: Landmark, "Ankle & Foot": Footprints };
const pick = (on) => `rounded-full border px-4 py-2 text-sm text-brand ${on ? "border-brand bg-tint font-semibold" : "border-line"}`;

export function Info() {
  const plan = usePlan();
  const [area, setArea] = useState("Lower Back");
  const [extra, setExtra] = useState([]);
  const [spot, setSpot] = useState("Center");
  const [pain, setPain] = useState(4);
  const level = pain === 0 ? "No Pain" : pain < 4 ? "Mild" : pain < 7 ? "Moderate" : "Severe";
  const h2 = "mb-4 text-xl font-bold text-brand";
  return (
    <Page>
      <Head step={2} title="Tell Us About Your Condition" sub="Help us understand your pain or affected area so we can better organize your rehabilitation experience." />
      <section className={`${card} flex flex-wrap items-center justify-between gap-4`}>
        <div className="flex items-center gap-4"><span className="grid size-12 place-items-center rounded-full bg-tint text-brand"><CreditCard size={20} /></span>
          <div><p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-wide text-muted">Selected plan {PLANS[plan].highlight && <span className="rounded-full bg-navy px-2 py-0.5 text-[10px] normal-case text-white">Most Popular</span>}</p>
            <p className="font-bold text-brand">{PLANS[plan].name} • {priceText(PLANS[plan])}</p><p className="text-xs text-muted">{plan === "Trial" ? "(No card needed)" : "(Billed monthly, cancel anytime)"}</p></div></div>
        <Link to="/subscription" className="flex items-center gap-2 rounded-full border border-line bg-[#f3f8fb] px-4 py-2 text-sm font-semibold text-brand">Edit Plan <Pencil size={14} /></Link>
      </section>
      <section className={card}><h2 className={h2}>Which area is affected?</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">{areas.map((a) => <button key={a} onClick={() => { setArea(a); setExtra(extra.filter((x) => x !== a)); }} aria-pressed={a === area} className={`relative flex flex-col gap-3 rounded-2xl border p-5 text-left font-semibold text-brand ${a === area ? "border-2 border-brand bg-tint shadow-soft" : "border-line"}`}>{(() => { const Icon = areaIcon[a]; return <span className="grid size-10 place-items-center rounded-full bg-tint text-brand"><Icon size={18} /></span>; })()}{a}{a === area && <span className="absolute right-3 top-4 rounded-full bg-navy px-2 py-0.5 text-[10px] text-white">Primary</span>}</button>)}</div>
        <p className="mb-2 mt-5 text-sm font-semibold text-muted">Additional Affected Areas (Optional)</p>
        <div className="flex flex-wrap gap-2">{areas.filter((a) => a !== area).map((a) => <button key={a} onClick={() => setExtra(extra.includes(a) ? extra.filter((x) => x !== a) : [...extra, a])} className={pick(extra.includes(a))}>{a}</button>)}</div>
      </section>
      <section className={card}><h2 className={h2}>Where exactly do you feel the pain?</h2><p className="mb-3 text-sm text-muted">Showing specific locations for <b>{area}</b></p>
        <div className="flex flex-wrap gap-3">{[`Upper ${area}`, "Center", "Left", "Right"].map((s) => <button key={s} onClick={() => setSpot(s)} className={pick(s === spot)}>{s}</button>)}</div>
      </section>
      <section className={card}><h2 className={h2}>How would you describe your current pain level?</h2><p className="font-bold text-brand">{pain} / 10 • {level}</p>
        <input type="range" min="0" max="10" value={pain} onChange={(e) => setPain(+e.target.value)} aria-label="Pain level" className="w-full accent-[#164e63]" />
      </section>
      <section className={card}><h2 className={h2}>Additional Notes (Optional)</h2><textarea rows="4" className="w-full rounded-2xl border border-line bg-[#f3f8fb] p-4 text-sm" placeholder="Tell us anything else about your condition that may be helpful..." /></section>
      <p className="flex gap-3 rounded-2xl border border-line bg-tint p-4 text-sm text-brand"><InfoIcon size={18} className="mt-0.5 shrink-0" /><span>Your responses help organize your rehabilitation experience. Harktak does not replace professional medical advice, diagnosis, or treatment. Exercise selection should be appropriate for your individual condition and approved by a qualified healthcare professional.</span></p>
      <div className="flex justify-between"><Link to="/subscription" className={ghost}>← Back</Link><Link to={plan === "Trial" ? `/subscription-success?plan=${plan}` : `/payment?plan=${plan}`} className={btn}>Continue →</Link></div>
    </Page>
  );
}

const Field = ({ label, ...p }) => <label className="block text-sm font-semibold text-brand">{label}<input required autoComplete="off" className={input} {...p} /></label>;

// TODO(backend): payment must go through the payment provider's hosted page (POST /payments, then redirect). Show success, or failure with a reason and retry.
// The card fields below are demo-only: never send or store card data in our own backend.
export function Payment() {
  const plan = usePlan();
  const { subscribe } = useDemo();
  const [method, setMethod] = useState("card");
  const go = useNavigate();
  return (
    <Page w="max-w-[1032px]">
      <Head step={3} title="Complete Your Subscription" sub="You're one step closer to starting your personalized rehabilitation journey." />
      <form onSubmit={(e) => { e.preventDefault(); subscribe(plan); go(`/subscription-success?plan=${plan}`); }} className="space-y-6">
        <div className="grid items-start gap-8 lg:grid-cols-5">
          <section className={`${card} space-y-5 lg:col-span-3`}><h2 className="text-xl font-bold text-brand">Payment Method</h2>
            <p className="text-xs text-muted">Demo only: no payment is processed. Do not enter real card details.</p>
            <div className="grid grid-cols-2 gap-4">{[["card", "Credit / Debit Card", "Visa, Mastercard, Amex", CreditCard], ["wallet", "Vodafone Cash", "Mobile wallet confirmation", Smartphone]].map(([v, t, sub, Icon]) => <label key={v} className={`flex items-center gap-3 rounded-2xl border p-4 text-sm font-semibold text-brand ${method === v ? "border-2 border-brand bg-tint" : "border-line"}`}><span className="grid size-10 place-items-center rounded-full bg-white"><Icon size={18} /></span><span className="flex-1">{t}<span className="block text-xs font-normal text-muted">{sub}</span></span><input type="radio" checked={method === v} onChange={() => setMethod(v)} /></label>)}</div>
            {method === "card" ? <>
              <Field label="Cardholder Name" placeholder="Alex Morgan" />
              <Field label="Card Number" placeholder="1234 5678 9012 3456" inputMode="numeric" />
              <div className="grid grid-cols-2 gap-4"><Field label="Expiry Date" placeholder="MM / YY" /><Field label="CVV" placeholder="123" maxLength={4} /></div>
            </> : <Field label="Wallet Number" type="tel" placeholder="010 0000 0000" />}
            <label className="flex items-center gap-2 text-sm text-slate-600"><input type="checkbox" />Save payment method for future purchases</label>
            <p className="flex items-center gap-3 border-t border-line pt-4 text-xs text-muted"><span className="grid size-8 place-items-center rounded-full bg-tint text-brand"><Lock size={14} /></span>Your payment information is handled securely.</p>
          </section>
          <aside className={`${card} space-y-4 border-2 !border-brand text-brand lg:col-span-2`}><h2 className="text-xl font-bold">Order Summary</h2>
            {[["Selected Plan", PLANS[plan].name], ["Billing Period", plan === "Trial" ? "7 days" : "Monthly"], ["Total", priceText(PLANS[plan])]].map(([k, v]) => <p key={k} className="flex justify-between">{k}<b>{v}</b></p>)}
          </aside>
        </div>
        <div className="flex justify-between"><Link to={`/your-information?plan=${plan}`} className={ghost}>← Back</Link><button className={btn}>Confirm & Pay →</button></div>
      </form>
    </Page>
  );
}

const Rows = ({ rows, cols = "sm:grid-cols-3" }) => <dl className={`grid gap-5 ${cols}`}>{rows.map(([k, v]) => <div key={k}><dt className="text-xs text-muted">{k}</dt><dd className="font-bold text-brand">{v}</dd></div>)}</dl>;

export function Success() {
  const plan = usePlan();
  const { subscription, subscribe } = useDemo();
  // Opening this page directly still leaves the demo in a subscribed state, exactly as paying would.
  useEffect(() => { subscribe(plan); }, [plan]);
  const p = PLANS[plan];
  const trial = plan === "Trial";
  const details = [["Selected Plan", p.name], ["Price", priceText(p)], ["Billing", trial ? "No billing during trial" : "Monthly Subscription"], ["Subscription Status", subscription?.status ?? "Active"], ["Start Date", subscription?.startDate ?? "—"], [trial ? "Trial Ends" : "Next Renewal Date", subscription?.nextDate ?? "—"], ["Payment Status", trial ? "Not required" : "Successful"]];
  return (
    <Page w="max-w-[992px]">
      <section className={`${card} text-center`}><p className="mx-auto grid size-24 place-items-center rounded-full border-4 border-sky/50 bg-white text-brand"><Check size={40} strokeWidth={3} /></p><h1 className="my-4 text-[44px] font-bold text-brand">{trial ? "Your Free Trial Is Active!" : "Your Subscription Is Active!"}</h1><p className="mx-auto max-w-xl text-lg text-slate-600">Congratulations! Your rehabilitation journey with Harktak is ready to begin.</p></section>
      <section className={card}><h2 className="mb-4 flex items-center justify-between border-b border-line pb-3 text-xl font-bold text-brand">Subscription Details<span className="inline-flex items-center gap-1.5 rounded-full bg-tint px-3 py-1 text-xs font-semibold leading-none"><span className="size-1.5 rounded-full bg-green-600" />{subscription?.status ?? "Active"}</span></h2><Rows rows={details} /></section>
      <h2 className="text-xl font-bold text-brand">What's Next?</h2>
      <div className="grid gap-6 md:grid-cols-3">{[["Explore Exercises", "Browse your rehabilitation exercise library.", BookOpen], ["Start Your Session", "Get ready for guided exercise sessions.", Play], ["Track Your Progress", "Review your session summaries and progress.", TrendingUp]].map(([t, d, Icon], i) => <div key={t} className={card}><p className="flex items-center justify-between text-xs text-muted"><span className="grid size-11 place-items-center rounded-full bg-tint text-brand"><Icon size={18} /></span>Step {i + 1}</p><h3 className="font-bold text-brand">{t}</h3><p className="text-sm text-muted">{d}</p></div>)}</div>
      <div className="flex flex-wrap justify-center gap-4"><Link to="/my-subscription" className={btn}>View My Subscription →</Link><Link to="/dashboard" className={ghost}>Go to Dashboard</Link></div>
    </Page>
  );
}

export function MySubscription() {
  const { subscription, cancelSubscription } = useDemo();
  const [confirm, setConfirm] = useState(false);
  if (!subscription) {
    return (
      <Page w="max-w-[1096px]">
        <div className="flex flex-wrap items-end justify-between gap-4"><div><h1 className="text-4xl font-bold text-brand">My Subscription</h1><p className="text-slate-600">Manage your current plan and review your subscription details.</p></div><Link to="/dashboard" className={btn}>Go to Dashboard →</Link></div>
        <section className={`${card} text-center`}>
          <p className="mx-auto grid size-16 place-items-center rounded-full bg-tint text-brand"><CreditCard size={28} /></p>
          <h2 className="mt-4 text-2xl font-bold text-brand">No active subscription</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">You can browse the exercise library for free. Choose a plan to start guided camera sessions and keep your session reports.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3"><Link to="/subscription" className={btn}>Explore Plans →</Link><Link to="/exercises" className={ghost}>Browse Exercises</Link></div>
        </section>
      </Page>
    );
  }
  const plan = PLANS[subscription.plan];
  const trial = subscription.plan === "Trial";
  const cancelled = subscription.status === "Cancelled";
  return (
    <Page w="max-w-[1096px]">
      <div className="flex flex-wrap items-end justify-between gap-4"><div><h1 className="text-4xl font-bold text-brand">My Subscription</h1><p className="text-slate-600">Manage your current plan and review your subscription details.</p></div><Link to="/dashboard" className={btn}>Go to Dashboard →</Link></div>
      <section className={card}><p className="text-xs font-semibold text-muted">CURRENT PLAN</p>
        <div className="mb-4 flex flex-wrap items-center gap-3 border-b border-line pb-4 text-brand">
          <h2 className="text-3xl font-bold">{plan.name}</h2>
          <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold leading-none ${cancelled ? "bg-[#f3f8fb] text-slate-600" : "bg-green-50 text-green-800"}`}><span className={`size-1.5 rounded-full ${cancelled ? "bg-slate-400" : "bg-green-600"}`} />{subscription.status}</span>
          <span className="ml-auto text-right text-3xl font-bold">{money(plan.price)} {plan.unit}<span className="block text-xs font-normal text-muted">{trial ? "One-time trial" : "Monthly billing"}</span></span>
        </div>
        <div className="grid gap-4 sm:grid-cols-4">{[["Status", subscription.status], ["Billing Period", trial ? "One-time trial" : "Monthly billing"], ["Start Date", subscription.startDate], [trial ? "Trial Ends" : "Next Renewal Date", cancelled || !subscription.nextDate ? "—" : subscription.nextDate]].map(([k, v]) => <p key={k} className="rounded-2xl border border-line bg-[#f3f8fb] px-5 py-4 text-[10px] font-semibold uppercase tracking-wide text-muted">{k}<b className="mt-1 block text-sm normal-case tracking-normal text-brand">{v}</b></p>)}</div></section>
      <div className="grid gap-8 md:grid-cols-2">
        <section className={card}><div className="mb-4 flex items-start justify-between border-b border-line pb-4"><div><h2 className="text-xl font-bold text-brand">Your Plan Benefits</h2><p className="text-sm text-muted">Features included with your {plan.name} plan.</p></div><span className="grid size-10 place-items-center rounded-full bg-tint text-brand"><ShieldCheck size={18} /></span></div><ul className="space-y-4 text-sm text-brand">{plan.features.map((x) => <li key={x} className="flex gap-3"><span className="grid size-6 shrink-0 place-items-center rounded-full border border-line bg-tint"><Check size={12} /></span>{x}</li>)}</ul></section>
        <div className="space-y-6">
          <section className={card}><h2 className="mb-4 flex items-center justify-between border-b border-line pb-4 text-xl font-bold text-brand">Billing Information<span className="grid size-10 place-items-center rounded-full bg-tint"><CreditCard size={18} /></span></h2><Rows cols="grid-cols-2" rows={[["Current Plan Price", `${money(plan.price)} ${plan.unit}`], ["Billing Frequency", trial ? "One-time trial" : "Monthly billing"], [trial ? "Trial End Date" : "Next Billing Date", cancelled || !subscription.nextDate ? "—" : subscription.nextDate], ["Payment Method", trial ? "Not required" : <><span className="mr-1 rounded border border-line bg-tint px-1.5 text-[10px] font-bold">VISA</span>•••• 3456</>]]} /></section>
          <section className={card}><h2 className="mb-4 text-xl font-bold text-brand">Manage Your Plan</h2><div className="flex flex-wrap gap-3"><Link to="/subscription" className={ghost}>Change Plan</Link>
            <button disabled={cancelled} onClick={() => (confirm ? cancelSubscription() : setConfirm(true))} className="rounded-full border border-red-300 px-6 py-3 text-sm font-semibold text-red-700 disabled:opacity-50">{cancelled ? "Cancelled" : confirm ? "Click again to confirm" : "Cancel Subscription"}</button></div></section>
        </div>
      </div>
      <div className="text-center"><Link to="/dashboard" className={btn}>Go to Dashboard →</Link></div>
    </Page>
  );
}
