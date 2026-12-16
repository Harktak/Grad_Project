import { Check } from "lucide-react";
import { Link } from "react-router-dom";

const plans = [
  ["Basic","Starter","Free","Essential home exercise access","Ideal for getting started with guided routines at your own pace.",["Core exercise library","Basic repetition counter","Recent session summary"]],
  ["Standard","Most Popular","$14","Billed monthly, cancel anytime","Full guided camera tracking, live form feedback, and progress charts.",["All 6 body area programs","Real-time posture & tempo cues","Full session history & charts","Downloadable PDF reports"]],
  ["Premium","Clinician Sync","$24","Extended care & therapist sharing","Built for structured recovery plans shared with your physiotherapist.",["Everything in Standard","Custom weekly rep targets","Multi-week comparison reports","Priority care support"]],
];

export default function Pricing() {
  return (
    <section className="border-t border-line bg-white px-4 py-24 text-center">
      <p className="text-xs font-semibold uppercase tracking-wider text-brand">Subscription plans</p>
      <h2 className="mt-2 text-[32px] font-bold text-brand">Choose Your Way to Get Started.</h2>
      <p className="mx-auto max-w-md text-sm text-muted">Flexible plan structures designed to support different rehabilitation routines.</p>
      <div className="mx-auto mt-10 grid max-w-[1120px] gap-6 text-left lg:grid-cols-3">
        {plans.map(([name, tag, price, note, text, list], i) => (
          <article key={name} className={`flex flex-col rounded-2xl p-6 ${i === 1 ? "border-2 border-brand shadow-soft" : "border border-line bg-[#f3f8fb]"}`}>
            <h3 className="flex justify-between text-xl font-bold text-brand">{name}
              <span className={`rounded-full px-3 py-1 text-xs font-medium ${i === 1 ? "bg-brand text-white" : "border border-line bg-white text-muted"}`}>{tag}</span></h3>
            <p className="mt-4 text-[32px] font-bold text-brand">{price}{i > 0 && <span className="text-sm font-normal text-muted"> /mo</span>}</p>
            <p className="border-b border-line pb-3 text-xs text-muted">{note}</p>
            <p className="my-3 text-sm text-muted">{text}</p>
            <ul className="mb-8 space-y-2 text-sm text-brand">{list.map((x) => <li key={x} className="flex gap-2"><Check size={15} className="mt-0.5 shrink-0" />{x}</li>)}</ul>
            <Link to="/subscription" className={`mt-auto rounded-full border border-brand py-3 text-center text-sm font-semibold ${i === 1 ? "bg-navy text-white" : "bg-white text-brand"}`}>Explore Plans</Link>
          </article>
        ))}
      </div>
    </section>
  );
}
