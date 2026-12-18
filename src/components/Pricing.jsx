import { Check } from "lucide-react";
import { Link } from "react-router-dom";
import { PLANS, money } from "../data/plans";

// The home page reads the same plan data as the plan table and the payment screen (src/data/plans.js),
// so the prices on the landing page can never drift from the ones the visitor is charged.
const shown = ["Basic", "Standard", "Premium"];

export default function Pricing() {
  return (
    <section className="border-t border-line bg-white px-4 py-24 text-center">
      <p className="text-xs font-semibold uppercase tracking-wider text-brand">Subscription plans</p>
      <h2 className="mt-2 text-[32px] font-bold text-brand">Choose Your Way to Get Started.</h2>
      <p className="mx-auto max-w-md text-sm text-muted">Flexible plans designed to support different rehabilitation routines.</p>
      <div className="mx-auto mt-10 grid max-w-[1120px] gap-6 text-left lg:grid-cols-3">
        {shown.map((key) => {
          const p = PLANS[key];
          const highlight = Boolean(p.highlight);
          return (
            <article key={key} className={`flex flex-col rounded-2xl p-6 ${highlight ? "border-2 border-brand shadow-soft" : "border border-line bg-[#f3f8fb]"}`}>
              <h3 className="flex justify-between text-xl font-bold text-brand">{p.name}
                <span className={`rounded-full px-3 py-1 text-xs font-medium ${highlight ? "bg-brand text-white" : "border border-line bg-white text-muted"}`}>{p.tag}</span></h3>
              <p className="mt-4 text-[32px] font-bold text-brand">{money(p.price)}<span className="text-sm font-normal text-muted"> {p.unit}</span></p>
              <p className="border-b border-line pb-3 text-xs text-muted">{p.meta}</p>
              <p className="my-3 text-sm text-muted">{p.blurb}</p>
              <ul className="mb-8 space-y-2 text-sm text-brand">{p.features.map((x) => <li key={x} className="flex gap-2"><Check size={15} className="mt-0.5 shrink-0" />{x}</li>)}</ul>
              <Link to="/subscription" className={`mt-auto rounded-full border border-brand py-3 text-center text-sm font-semibold ${highlight ? "bg-navy text-white" : "bg-white text-brand"}`}>Explore Plans</Link>
            </article>
          );
        })}
      </div>
    </section>
  );
}
