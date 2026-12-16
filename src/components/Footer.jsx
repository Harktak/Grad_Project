import { Link } from "react-router-dom";

const cta = "inline-block rounded-full bg-navy px-6 py-3 font-semibold text-white";
const columns = [
  ["Explore", [["Home", "/"], ["Exercises", "/exercises"], ["Subscription Plans", "/subscription"]]],
  ["Your experience", [["Session Reports", "/reports"], ["Progress Tracking", "/dashboard"], ["Help & FAQ", "/help"]]],
];

// `cta={false}` hides the big call-to-action band (used on app pages). `keepMoving` swaps the right column text (Camera Preparation).
export default function Footer({ cta: showCta = true, keepMoving = false, support = false, exercises = false }) {
  return (
    <>
      {showCta && (
        <section className="border-t border-line bg-[#e4f4fb] px-4 py-20 text-center">
          <h2 className="text-[40px] font-bold leading-tight text-brand">Your Next Step Starts With Movement.</h2>
          <p className="mx-auto my-5 max-w-md text-slate-600">Explore guided rehabilitation exercises and keep track of your sessions with Rehab Motion.</p>
          <Link to="/how-you-follow" className={cta}>Create Your Account →</Link>
          <p className="mx-auto mt-5 max-w-md text-xs font-medium text-slate-600">Rehab Motion does not replace professional medical advice or physiotherapy. Follow your physiotherapist's instructions.</p>
        </section>
      )}
      <footer className="border-t border-line bg-[#ddf3fa] px-4 py-16 text-sm text-muted">
        <div className="mx-auto grid max-w-[1280px] gap-8 md:grid-cols-4">
          <div>
            <p className="flex items-center gap-3 font-bold text-brand"><span className="grid size-9 place-items-center rounded-full bg-white"><img src="/assets/logo.svg" alt="" /></span>Rehab Motion</p>
            <p className="mt-3">Helping you follow guided rehabilitation exercises, track your movements, and review your progress.</p>
          </div>
          {columns.map(([title, links]) => (
            <nav key={title} className="flex flex-col items-start gap-2.5">
              <h3 className="font-semibold uppercase text-brand">{title}</h3>
              {links.map(([l, to]) => <Link key={l} to={to}>{l}</Link>)}
            </nav>
          ))}
          <div>
            <h3 className="font-semibold text-brand">{support ? "Need Help?" : keepMoving ? "Keep Moving Forward!" : "Ready to take your next step?"}</h3>
            <p className="my-3">{support ? "Have questions about your exercise session or reports? Our team is here to assist you." : keepMoving ? "Continue your rehabilitation journey with guided exercises and track your progress with Rehab Motion." : "Explore our subscription plans and unlock guided training sessions."}</p>
            {support ? <Link to="/help" className={cta}>Contact Support →</Link> : keepMoving || exercises ? <Link to="/exercises" className={cta}>Explore Exercises →</Link> : <Link to="/subscription" className={cta}>Explore Plans →</Link>}
          </div>
        </div>
        <p className="mx-auto mt-14 max-w-[1280px] border-t border-line pt-8 text-xs">© 2026 Rehab Motion. All rights reserved.</p>
      </footer>
    </>
  );
}
