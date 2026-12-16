const panel = "mt-auto rounded-xl border border-line bg-[#f3f8fb] p-4";
const row = "flex items-center justify-between rounded-lg border border-line bg-white px-3 py-2 text-sm";
const tag = "rounded-full bg-tint px-2 py-0.5 text-xs font-semibold text-brand";

function Step({ n, label, title, text, children }) {
  return (
    <article className="flex flex-col gap-5 rounded-2xl border border-line bg-white p-6">
      <div>
        <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-wider text-muted">
          <span className={`grid size-8 place-items-center rounded-full text-sm ${n === "01" ? "border border-[#c4d5df] text-brand" : "bg-brand text-white"}`}>{n}</span>{label}</p>
        <h3 className="mt-3 text-xl font-semibold text-brand">{n} — {title}</h3>
        <p className="mt-3 text-sm text-muted">{text}</p>
      </div>
      {children}
    </article>
  );
}

export default function HowItWorks() {
  return (
    <section className="border-t border-line bg-[#f3f8fb] px-4 py-24">
      <div className="mx-auto max-w-[1280px]">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-brand">How it works</p>
            <h2 className="mt-1.5 text-[32px] font-bold leading-10 text-brand">From Exercise to Insight.</h2>
          </div>
          <p className="max-w-sm text-sm text-muted">Three connected stages turn a simple camera setup into an organized home rehabilitation session.</p>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          <Step n="01" label="Preparation" title="Choose Your Exercise" text="Select a guided rehabilitation exercise from your library and review clear movement instructions before you begin.">
            <div className={`${panel} space-y-2`}>
              <p className="flex justify-between text-xs font-semibold text-muted">Exercise Library<span className={tag}>6 Body Areas</span></p>
              <p className={`${row} font-semibold text-brand`}>Knee Extension<span className="text-xs">Selected</span></p>
              <p className={`${row} text-muted`}>Shoulder Abduction<span className="text-xs">12 Reps</span></p>
            </div>
          </Step>
          <Step n="02" label="Active session" title="Move With Guidance" text="Position yourself in front of your camera while Rehab Motion tracks your movement, counts repetitions, and shares live feedback.">
            <img src="/assets/knee.png" alt="Knee mobility exercise" className="mt-auto h-36 w-full rounded-xl border border-line object-cover object-[50%_78%]" />
          </Step>
          <Step n="03" label="Summary" title="Review Your Results" text="Finish your session with a clear summary of your repetitions, session duration, and progress over time.">
            <div className={`${panel} space-y-2.5`}>
              <p className="flex justify-between text-xs font-semibold text-brand">Session Complete<span className={tag}>88% Score</span></p>
              <div className="grid grid-cols-2 gap-2">
                {[["Duration", "14m 20s"], ["Completed", "12 / 12 Reps"]].map(([k, v]) => (
                  <p key={k} className="rounded-lg border border-line bg-white p-2.5 text-xs font-medium text-muted">{k}<span className="block text-sm font-bold text-brand">{v}</span></p>
                ))}
              </div>
            </div>
          </Step>
        </div>
      </div>
    </section>
  );
}
