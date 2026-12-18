import { useEffect, useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { Check, CheckCircle2, Clock, Lock, LogOut, Pause, Play } from "lucide-react";
import { exerciseById } from "./data/exercises";
import { useDemo } from "./demo-state";

const chip = "flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold";

// TODO(backend/ML): the image below is a static mock. Replace it with the live <video> + pose overlay (processed in the browser).
// TODO(backend): accuracy, repetitions, sets and the timer come from the movement-tracking engine. Save the result (reps, duration, date) when the session ends.
// The demo assumes the session reached its target, because the rep counter is mocked.
export default function Session() {
  const { id } = useParams();
  const x = exerciseById(id);
  const [q] = useSearchParams();
  const sets = Math.max(1, Number(q.get("sets")) || x.sets);
  const reps = Math.max(1, Number(q.get("reps")) || x.reps);
  const { setLastSession } = useDemo();
  const go = useNavigate();
  const [paused, setPaused] = useState(false);
  const [time, setTime] = useState(0);
  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => setTime((t) => t + 1), 1000);
    return () => clearInterval(timer);
  }, [paused]);
  const clock = `${String(Math.floor(time / 60)).padStart(2, "0")}:${String(time % 60).padStart(2, "0")}`;
  const current = Math.round((reps * 2) / 3);
  const pct = Math.round((current / reps) * 100);
  const finish = () => {
    setLastSession({
      exercise: x.name,
      reps,
      target: reps,
      minutes: Math.max(1, Math.round(time / 60)),
      date: new Date().toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" }),
      done: true,
    });
    go("/session-summary");
  };

  return (
    <div className="min-h-screen bg-page">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-white px-6 py-3">
        <div className="flex items-center gap-4 text-brand">
          <Link to="/" className="flex items-center gap-2 font-bold"><img src="/assets/logo.svg" alt="" />Harktak</Link>
          <h1 className="border-l border-line pl-4 font-bold">{x.name}</h1><span className="rounded-full border border-sky/40 bg-tint px-3 py-0.5 text-xs font-bold tracking-wide">{x.area.toUpperCase()}</span>
        </div>
        <div className="flex gap-3 text-brand"><span className={`${chip} border-line bg-tint/60`}>Set 1 of {sets}</span><span className={`${chip} border-line bg-tint/60`}><Clock size={16} />{clock}</span></div>
        <div className="flex gap-3"><span className={`${chip} border-green-300 bg-green-50 text-green-800`}><span className="size-2 rounded-full bg-green-600" />Camera Active</span>
          <Link to={`/exercises/${x.id}/camera-preparation`} className={`${chip} border-line text-brand`}><LogOut size={16} />Exit Session</Link></div>
      </header>
      <main className="mx-auto max-w-[1440px] space-y-4 p-6">
        <div className="flex flex-wrap justify-center gap-4 text-brand">
          <span className={`${chip} border-green-300 bg-green-50`}><span className="size-2.5 rounded-full bg-green-600" />Accuracy <b className="text-lg text-green-800">92%</b></span>
          <span role="status" className={`${chip} border-sky/50 bg-tint`}><CheckCircle2 size={18} />{paused ? "Session paused." : "Great! Keep your movement controlled."}</span>
        </div>
        <p className="flex items-center justify-center gap-2 text-center text-xs text-muted"><Lock size={13} />Your video is processed in your browser and is never stored or sent. Only the results (repetitions, duration, date) are saved.</p>
        <img src="/assets/live.jpg" alt="Live camera preview with movement tracking (demo)" className="w-full rounded-3xl border border-line" />
        <section className="flex flex-wrap items-center gap-6 rounded-2xl border border-line bg-white px-6 py-5 shadow-soft">
          <div className="min-w-[320px] flex-1 space-y-3">
            <div className="flex flex-wrap items-baseline gap-x-8 gap-y-1 text-brand">
              <h2 className="font-bold">Exercise Progress</h2>
              {[["Current Reps:", String(current).padStart(2, "0")], [x.unit === "sec" ? "Target Hold:" : "Target Reps:", reps], ["Sets:", `1 / ${sets}`]].map(([k, v]) => <p key={k} className="text-sm">{k} <b className="ml-1 text-xl">{v}</b></p>)}
              <span className="ml-auto text-xs font-semibold">{pct}% of set target</span>
            </div>
            <div className="h-2 rounded-full bg-line"><div className="h-full rounded-full bg-navy" style={{ width: `${pct}%` }} /></div>
          </div>
          <div className="flex gap-3 border-l border-line pl-6">
            <button onClick={() => setPaused(!paused)} className="flex items-center gap-2 rounded-full border border-brand px-6 py-3 text-sm font-semibold text-brand">{paused ? <Play size={15} /> : <Pause size={15} />}{paused ? "Resume Session" : "Pause Session"}</button>
            <button onClick={finish} className="flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white shadow-soft">Finish Exercise <Check size={16} /></button>
          </div>
        </section>
      </main>
    </div>
  );
}
