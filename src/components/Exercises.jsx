import { Link } from "react-router-dom";

const tiles = [
  ["Knee", "knee-card", "Lower body", "Controlled extension, flexion, and stability routines.", "lg:col-span-5 lg:row-span-2 min-h-[460px]"],
  ["Shoulder", "shoulder", "Upper body", "Overhead reach, rotation, and gentle mobility.", "lg:col-span-7 min-h-[220px]"],
  ["Back", "back", "", "", "lg:col-span-4 min-h-[220px]"],
  ["Hip", "hip", "", "", "lg:col-span-3 min-h-[220px]"],
];
const small = [["Ankle", "Stability", "Dorsiflexion, circles, and balance support."], ["Elbow", "Arm & joint", "Guided flexion and extension movements."]];

export default function Exercises() {
  return (
    <section className="border-t border-line bg-white px-4 py-24">
      <div className="mx-auto max-w-[1280px]">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-brand">Exercise explorer</p>
            <h2 className="mt-1.5 text-[32px] font-bold leading-10 text-brand">Find the Movement That Matters.</h2>
          </div>
          <Link to="/exercises" className="text-sm font-semibold text-brand">View Full Library →</Link>
        </div>
        <div className="grid gap-6 lg:grid-cols-12">
          {tiles.map(([name, img, tag, text, size]) => (
            <Link key={name} to="/exercises" className={`${size} relative flex flex-col justify-end overflow-hidden rounded-3xl bg-brand p-6 text-white`}>
              <img src={`/assets/${img}.png`} alt="" className="absolute inset-0 size-full object-cover opacity-70" />
              <span className="absolute inset-0 bg-gradient-to-t from-brand via-brand/50 to-transparent" />
              <div className="relative">
                {tag && <p className="mb-1 inline-block rounded-full bg-brand/90 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-tint">{tag}</p>}
                <h3 className="text-[28px] font-bold">{name}</h3>
                <div className="flex flex-wrap justify-between gap-2 text-sm"><p>{text}</p><span className="font-semibold">Explore Exercises →</span></div>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {small.map(([name, tag, text]) => (
            <Link key={name} to="/exercises" className="flex items-center gap-5 rounded-2xl border border-line bg-[#f3f8fb] p-4">
              <img src={`/assets/${name.toLowerCase()}.png`} alt="" className="h-24 w-36 rounded-l-3xl object-cover opacity-80" />
              <div className="text-xs">
                <p className="font-semibold uppercase tracking-wider text-brand">{tag}</p>
                <h3 className="my-1 text-xl font-bold text-brand">{name}</h3>
                <p className="font-medium text-muted">{text}</p>
                <p className="mt-2 font-semibold text-brand">Explore Exercises →</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
