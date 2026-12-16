const box = "rounded-xl border border-line bg-[#f3f8fb] p-4";
const points = [[60,110],[180,94],[300,87],[420,64],[540,55],[660,36]];
const line = points.map((p) => p.join(",")).join(" ");

export default function Reports() {
  return (
    <section className="border-t border-line bg-[#f3f8fb] px-4 py-24">
      <div className="mx-auto max-w-[1280px]">
        <p className="text-xs font-semibold uppercase tracking-wider text-brand">Reports & progress</p>
        <h2 className="mt-1.5 text-[32px] font-bold leading-10 text-brand">Every Session Leaves<br />You With Clear Results.</h2>
        <p className="mt-2 max-w-lg text-sm text-muted">Review your completed sessions, understand your recorded performance, and keep track of your rehabilitation activity.</p>
        <div className="mt-8 grid items-start gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-line bg-white p-6 lg:col-span-2">
            <div className="flex flex-wrap justify-between gap-3">
              <div>
                <h3 className="text-xl font-bold text-brand">Seated Knee Extension <span className="rounded-full bg-tint px-2.5 py-0.5 text-xs">Completed</span></h3>
                <p className="text-xs text-muted">Session Report • Illustrative Sample Data</p>
              </div>
              <span className="self-center rounded-full border border-line px-3 py-1 text-xs font-semibold text-brand">+6% vs. previous session</span>
            </div>
            <div className="my-6 grid grid-cols-2 gap-3 md:grid-cols-4">
              {[["Repetition Count","12 / 12"],["Performance Score","88 / 100"],["Session Duration","14m 20s"],["Previous Comparison","+6%"]].map(([k,v]) => (
                <p key={k} className={`${box} text-xs text-muted`}>{k}<span className="block text-2xl font-bold text-brand">{v}</span></p>
              ))}
            </div>
            <div className={box}>
              <p className="flex justify-between text-sm font-semibold text-brand">Recent Session Progress<span className="text-xs text-muted">Last 6 Sessions</span></p>
              <p className="text-xs text-muted">Recorded performance score across recent sessions (sample view)</p>
              <svg viewBox="0 0 720 165" className="mt-4 w-full" role="img" aria-label="Performance score rising over six sessions">
                <polygon points={`60,130 ${line} 660,130`} className="fill-tint" />
                <polyline points={line} fill="none" strokeWidth="2.5" className="stroke-brand" />
                {points.map(([x,y], i) => (
                  <g key={x}><circle cx={x} cy={y} r="4.5" strokeWidth="2.5" className="fill-white stroke-brand" />
                    <text x={x} y="158" textAnchor="middle" fontSize="12" className="fill-muted">S{i+1}</text></g>
                ))}
              </svg>
            </div>
          </div>
          <aside className="rounded-2xl border border-line bg-white p-6 text-xs">
            <p className="mb-4 font-semibold text-brand">PDF REPORT</p>
            <dl className={`${box} space-y-2`}>
              {[["Rehab Motion","Summary Sheet"],["Exercise","Knee Extension"],["Repetitions","12 / 12"],["Score","88 / 100"],["Duration","14m 20s"]].map(([k,v]) => (
                <div key={k} className="flex justify-between text-muted"><dt>{k}</dt><dd className="font-semibold text-brand">{v}</dd></div>
              ))}
            </dl>
            <p className="mt-5 text-muted">Export a clean, readable session summary to keep for your records or share with your physiotherapist.</p>
          </aside>
        </div>
      </div>
    </section>
  );
}
