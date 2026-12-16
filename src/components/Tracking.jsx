const card = "rounded-xl border border-white/15 bg-white/10 p-4";
const chip = "rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium";

export default function Tracking() {
  return (
    <section className="bg-brand px-4 py-24 text-white">
      <div className="mx-auto max-w-[1280px]">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className={`${chip} inline-block font-semibold uppercase tracking-wider text-tint`}>Camera-based tracking</p>
            <h2 className="mt-2 text-[32px] font-bold leading-10">Your Movement.<br />More Clearly Understood.</h2>
          </div>
          <p className="max-w-md text-sm text-tint/85">Rehab Motion uses camera-based movement tracking to help monitor exercise performance, count repetitions, and provide movement feedback.</p>
        </div>
        <div className="rounded-2xl border border-white/20">
          <div className="flex flex-wrap justify-between gap-2 border-b border-white/15 px-5 py-3">
            <p className="text-xs font-medium text-tint/80">●●● Training Session — Standing Shoulder Raise</p>
            <p className={chip}>Product Preview — Illustrative Session Interface</p>
          </div>
          <div className="grid gap-5 p-6 lg:grid-cols-12">
            <div className="relative min-h-[380px] overflow-hidden rounded-xl lg:col-span-8">
              <img src="/assets/session.png" alt="Person performing a standing shoulder raise" className="absolute inset-0 size-full object-cover" />
              <img src="/assets/pose-a.svg" alt="" className="absolute left-[32%] top-[23%] h-[60%] w-[37%]" />
              <img src="/assets/pose-b.svg" alt="" className="absolute left-[36%] top-[22%] h-[40%] w-[29%]" />
              <p className={`${chip} absolute bottom-3 left-3 bg-brand/90`}>● Camera Tracking Active</p>
              <p className={`${chip} absolute bottom-3 right-3 bg-brand/90`}>Elapsed 00:42</p>
            </div>
            <div className="space-y-5 text-xs text-tint lg:col-span-4">
              <div className={card}>
                <p className="uppercase tracking-wider">Repetition counter</p>
                <p className="text-[40px] font-bold text-white">08 <span className="text-sm font-normal">of 12 Target Reps</span></p>
              </div>
              <div className={card}>
                <p className="flex justify-between uppercase tracking-wider">Movement feedback<span className="rounded-full bg-tint px-2.5 py-0.5 font-semibold normal-case text-brand">Balanced</span></p>
                <p className="mt-3 text-sm text-white">Smooth extension — maintain steady tempo on the return.</p>
              </div>
              <div className={card}>
                <p className="flex justify-between">Session Progress<b className="text-white">67% Complete</b></p>
                <div className="my-2 h-2 rounded-full bg-white/20"><div className="h-full w-2/3 rounded-full bg-sky" /></div>
                <p>Set 2 of 3 • Rest timer in 4 reps</p>
              </div>
              <p className="flex justify-between border-t border-white/15 pt-2">Posture Alignment<b className="text-white">Centered</b></p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
