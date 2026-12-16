import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="bg-gradient-to-b from-tint/60 via-[#f3f8fb] to-[#f3f8fb] px-4 pt-16 pb-24">
      <div className="mx-auto grid max-w-[1280px] items-center gap-12 lg:grid-cols-12">
        <div className="flex flex-col items-start gap-5 lg:col-span-5">
          <p className="flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-brand">
            <span className="size-2 rounded-full bg-brand" />Smart home rehabilitation</p>
          <h1 className="text-[40px] font-bold leading-[50px] tracking-[-1px] text-brand">Move Better.<br />Build Confidence.<br />Keep Moving.</h1>
          <p className="max-w-md text-lg leading-7 text-slate-600">Your home rehabilitation experience, guided by movement tracking, repetition counting, and clear session feedback.</p>
          <div className="flex flex-wrap gap-3.5 pt-1">
            <Link to="/how-you-follow" className="flex h-12 items-center gap-2 rounded-full bg-navy px-6 font-semibold text-white">Start Your Journey<img src="/assets/arrow.svg" alt="" /></Link>
            <Link to="/exercises" className="flex h-12 items-center rounded-full border border-brand bg-white px-6 font-semibold text-brand">Explore Exercises</Link>
          </div>
          <p className="flex items-center gap-2 pt-2 text-sm text-muted"><img src="/assets/shield.svg" alt="" />Designed to support your rehabilitation routine at home.</p>
        </div>

        <div className="w-full max-w-[540px] justify-self-end overflow-hidden rounded-2xl border border-line bg-white shadow-soft lg:col-span-7">
          <div className="relative aspect-[3/4]">
            <img src="/assets/hero.png" alt="Man standing in a home physiotherapy studio with posture tracking" className="absolute inset-0 size-full" />
            <img src="/assets/skeleton.svg" alt="" className="absolute inset-0 size-full" />
            <div className="absolute top-4 left-4 flex items-center gap-2.5 rounded-xl border border-line bg-white/95 px-4 py-2 text-xs">
              <span className="size-2.5 rounded-full bg-green-700" />
              <p className="font-semibold text-brand">Body Detected<span className="block font-medium text-muted">Full posture alignment ready</span></p>
            </div>
            <div className="absolute top-4 right-4 min-w-32 rounded-xl bg-brand px-4 py-2.5 text-white">
              <p className="text-xs font-medium uppercase tracking-wider text-tint">Repetitions</p>
              <p className="text-2xl font-bold">07 <span className="text-sm font-normal text-tint">/ 12</span></p>
              <div className="h-1.5 rounded-full bg-white/20"><div className="h-full w-7/12 rounded-full bg-sky" /></div>
            </div>
          </div>
          <div className="flex items-center justify-between gap-3 border-t border-line px-4 py-3">
            <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-tint"><img src="/assets/activity.svg" alt="" /></span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-brand">Movement Feedback</p>
              <p className="truncate text-xs font-medium text-muted">Steady tempo maintained — extend smoothly to complete repetition</p>
            </div>
            <span className="shrink-0 rounded-full bg-tint px-3 py-1 text-xs font-semibold text-brand">On Track</span>
          </div>
        </div>
      </div>
    </section>
  );
}
