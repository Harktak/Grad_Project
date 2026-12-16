import { useState } from "react";
import { Camera, ChevronDown, ChevronUp, CreditCard, FileText, MessageSquare, Activity, Search, User } from "lucide-react";
import { Link } from "react-router-dom";
import { Page } from "./Pages";

const card = "rounded-2xl border border-line bg-white shadow-soft";

// NOTE: only the first answer comes from the design. The other answers are placeholder text written for the demo: replace them with the client's copy.
const faq = [
  ["Account & Profile", [["How can I update my personal information?", "Open the Account page from the top navigation menu, click Edit Profile, update your details, and select Save Changes."], ["How can I change my password?", "Open the Account page, find Account Security, and select Change Password. You will be asked to verify your email first."]]],
  ["Subscription & Billing", [["How can I change my subscription plan?", "Go to My Subscription and select Change Plan, then choose the plan that fits your needs."], ["How can I check my subscription status?", "Your plan, status, and next renewal date are shown on the My Subscription page."]]],
  ["Exercises & Training", [["How do I start an exercise session?", "Open an exercise from the library, review the instructions, then select Start Exercise and follow the camera setup steps."], ["What should I do if the camera does not detect my movement?", "Make sure your whole body is visible, stand 1.8 to 2.2 m from the camera, and use a well-lit space."]]],
  ["Reports", [["Where can I find my session reports?", "Open Reports from the top navigation menu to see every completed session."], ["How can I download my PDF report?", "Open a report, select Share, and choose Download PDF. PDF export is available on Standard and Premium plans."]]],
];
const cats = [["Account & Profile", "Update personal details, language, and password.", User], ["Subscription & Billing", "Manage plans, upgrades, and billing status.", CreditCard], ["Exercises & Training", "Start guided sessions and track repetitions.", Activity], ["Camera & Technical Issues", "Fix lighting, framing, and movement detection.", Camera], ["Reports & PDF Downloads", "View session history and export PDF reports.", FileText]];

export default function Help() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState(null);
  const [open, setOpen] = useState("How can I update my personal information?");
  const groups = faq.map(([g, items]) => [g, items.filter(([question, a]) => (`${question} ${a}`).toLowerCase().includes(q.toLowerCase()))])
    .filter(([g, items]) => items.length && (!cat || g === cat || (cat === "Camera & Technical Issues" && g === "Exercises & Training") || (cat === "Reports & PDF Downloads" && g === "Reports")));
  return (
    <Page support w="max-w-[1376px]">
      <div><p className="mb-4 text-sm text-muted"><Link to="/dashboard">Dashboard</Link> / <b className="text-brand">Help & Support</b></p><h1 className="text-[34px] font-bold text-brand">Help & Support</h1><p className="mt-2 text-slate-600">Find answers to common questions or get help with your account.</p></div>
      <div className={`${card} flex flex-wrap items-center gap-4 p-6`}><span className="relative block min-w-60 flex-1"><Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search for help..." aria-label="Search for help" className="w-full rounded-full border border-line py-3 pl-11 pr-5 text-sm" /></span>
        <button onClick={() => { setQ(""); setCat(null); }} className="rounded-full border border-brand px-4 py-2 text-xs font-semibold text-brand">Show All Topics</button></div>
      <section><h2 className="mb-4 text-xl font-bold text-brand">Browse by Category</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">{cats.map(([t, d, Icon]) => <button key={t} onClick={() => setCat(cat === t ? null : t)} aria-pressed={cat === t} className={`${card} p-5 text-left ${cat === t ? "!border-brand bg-tint" : ""}`}>
          <span className="grid size-10 place-items-center rounded-full bg-tint text-brand"><Icon size={18} /></span><h3 className="mt-4 text-sm font-bold text-brand">{t}</h3><p className="mt-1 text-xs text-muted">{d}</p></button>)}</div></section>
      <section className={`${card} p-8`}><h2 className="text-xl font-bold text-brand">Frequently Asked Questions</h2><p className="mb-5 border-b border-line pb-5 text-sm text-muted">Select any question below to view the answer.</p>
        {groups.length === 0 && <p className="py-6 text-center text-sm text-muted">No results found. Try another search or contact support.</p>}
        {groups.map(([g, items]) => <div key={g} className="mb-6"><h3 className="mb-3 text-xs font-bold uppercase tracking-wide text-brand">{g}</h3>
          <div className="space-y-3">{items.map(([question, a]) => { const on = open === question; return (
            <div key={question} className="rounded-2xl border border-line bg-[#f3f8fb]"><button aria-expanded={on} onClick={() => setOpen(on ? null : question)} className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-bold text-brand">{question}{on ? <ChevronUp size={16} /> : <ChevronDown size={16} />}</button>
              {on && <p className="px-5 pb-4 text-sm text-slate-600">{a}</p>}</div>); })}</div></div>)}
      </section>
      {/* TODO(backend): wire Contact Support to a ticket endpoint or a mailto/support widget. */}
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-sky/50 bg-tint p-6"><div className="flex items-center gap-4"><span className="grid size-12 place-items-center rounded-xl border border-line bg-white text-brand"><MessageSquare size={20} /></span><div><h2 className="text-xl font-bold text-brand">Still Need Help?</h2><p className="text-sm text-slate-600">If you couldn't find the answer, our support team is here to help.</p></div></div>
        <a href="mailto:support@rehabmotion.care" className="rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white">Contact Support →</a></section>
    </Page>
  );
}
