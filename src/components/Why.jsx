const features = [
  ["Structured Flow", "Step-by-step instructions before every exercise."],
  ["Live Awareness", "Visual tracking and repetition counting as you move."],
  ["Clear Records", "Session summaries you can revisit anytime."],
];

export default function Why() {
  return (
    <section className="border-t border-line bg-white px-4 py-24">
      <div className="mx-auto grid max-w-[1280px] items-center gap-14 lg:grid-cols-2">
        <div className="grid gap-4 rounded-2xl border border-line bg-[#f3f8fb] p-6 sm:grid-cols-12">
          <div className="relative min-h-[298px] overflow-hidden sm:col-span-7">
            <img src="/assets/knee.png" alt="Patient practicing knee mobility exercise at home" className="absolute inset-0 size-full object-cover" />
            <img src="/assets/knee-skeleton.svg" alt="" className="absolute inset-0 size-full" />
          </div>
          <div className="flex flex-col gap-3 sm:col-span-5">
            <div className="rounded-2xl border border-line bg-white p-4">
              <span className="grid size-8 place-items-center rounded-lg bg-tint"><img src="/assets/camera.svg" alt="" /></span>
              <h3 className="mt-2 text-sm font-semibold text-brand">02. Camera Tracking</h3>
              <p className="mt-2 text-xs font-medium text-muted">Detects body position and repetition rhythm in real time.</p>
            </div>
            <img src="/assets/down.svg" alt="" className="mx-auto size-4" />
            <div className="rounded-2xl bg-brand p-4 text-xs font-medium text-tint">
              <p>03. Digital Feedback</p>
              <p className="my-1.5 text-2xl font-bold text-white">12 / 12 Reps</p>
              <p>Clear session summary saved automatically.</p>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-brand">Why Rehab Motion</p>
            <h2 className="mt-2 text-[32px] font-bold leading-10 text-brand">Rehabilitation Should<br />Feel More Guided.</h2>
          </div>
          <p className="text-muted">Following rehabilitation exercises at home can be challenging without clear guidance. Rehab Motion helps users follow their exercises, monitor movement, and review their session results.</p>
          <div className="grid gap-5 border-t border-line pt-4 sm:grid-cols-3">
            {features.map(([title, text]) => (
              <div key={title}>
                <h3 className="text-sm font-semibold text-brand">{title}</h3>
                <p className="mt-1 text-xs font-medium text-muted">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
