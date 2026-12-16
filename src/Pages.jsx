import { useState } from "react";
import { Link } from "react-router-dom";
import { Activity, ArrowRight, ArrowUp, CheckCircle2, Clock, LayoutGrid, ShieldCheck, XCircle, Zap, BarChart3, Camera, CreditCard, FileText, Heart, Search, Signal, Sun, Target, Timer, User, Repeat } from "lucide-react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const card = "rounded-2xl border border-line bg-white p-6 shadow-soft";
const btn = "inline-flex items-center justify-center gap-2 rounded-full bg-navy px-6 py-3 text-center text-sm font-semibold text-white disabled:opacity-50";
const chip = "rounded-full bg-tint px-3 py-1 text-xs font-semibold text-brand";
export const Page = ({ children, keepMoving, support, w = "max-w-[1280px]" }) => <><Navbar authed /><main className={`mx-auto ${w} space-y-10 px-4 py-12`}>{children}</main><Footer cta={false} keepMoving={keepMoving} support={support} /></>;

// name, area, muscles, minutes, target, level, image
const list = [
  ["Cat-Cow Stretch","Lower Back","Lumbar Spine & Core",5,"3 × 10 reps","Beginner","cat"],
  ["Seated Knee Extension","Knee","Quadriceps & Knee Joint",5,"3 × 12 reps","Beginner","knee"],
  ["Gentle Neck Rotation","Neck & Cervical","Cervical Spine & Traps",4,"2 × 10 reps","Beginner","neck"],
  ["Shoulder Rolls","Shoulder","Deltoids & Upper Trapezius",4,"3 × 10 reps","Beginner","rolls"],
  ["Seated Marching","Hip","Hip Flexors & Core",5,"3 × 12 reps","Beginner","march"],
  ["Standing Calf Raises","Ankle & Foot","Gastrocnemius & Achilles",5,"3 × 15 reps","Intermediate","calf"],
  ["Glute Bridge","Lower Back","Glutes & Lower Back",6,"3 × 12 reps","Intermediate","glute"],
  ["Straight Leg Raises","Knee","Quadriceps & Hip Flexors",6,"3 × 12 reps","Intermediate","slr"],
  ["Seated Hamstring Stretch","Hip","Hamstrings & Posterior Chain",5,"3 × 30 sec","Beginner","hamstring"],
  ["Bird Dog Stability","Back","Thoracic & Lumbar Erectors",7,"3 × 10 reps","Intermediate","bird"],
  ["Shoulder Wall Slides","Shoulder","Rotator Cuff & Scapula",6,"3 × 10 reps","Advanced","slide"],
  ["Ankle Mobility Circles","Ankle & Foot","Ankle Dorsiflexors & Joint",5,"2 × 12 reps","Beginner","ankle-circles"],
];

function ExerciseCard({ item: [name, area, muscles, min, target, level, img], prefix = "ex-" }) {
  const [liked, setLiked] = useState(false);
  return (
    <article className="overflow-hidden rounded-2xl border border-line bg-white shadow-soft">
      <div className="relative aspect-[216/122] bg-tint">
        {img && <img src={`/assets/${prefix}${img}.jpg`} alt={name} className="size-full object-cover" />}
        <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-semibold text-brand">{area}</span>
        <button aria-label="Favorite" aria-pressed={liked} onClick={() => setLiked(!liked)} className="absolute right-3 top-3 size-8 rounded-full bg-white text-brand"><Heart size={16} className="mx-auto" fill={liked ? "currentColor" : "none"} /></button>
      </div>
      <div className="space-y-4 px-6 pb-6 pt-5">
        <div><h3 className="text-lg font-bold text-brand">{name}</h3><p className="mt-1 flex items-center gap-1.5 text-xs text-muted"><Target size={13} />{muscles}</p></div>
        <div className="flex flex-wrap gap-2">{[[Timer, `${min} min`], [Repeat, target], [Signal, level]].map(([Icon, t]) => <span key={t} className={`${chip} flex items-center gap-1`}>{prefix !== "ex-" && <Icon size={12} />}{t}</span>)}</div>
        <Link to="/exercise-details" className={`${btn} w-full`}>View Exercise <ArrowRight size={14} /></Link>
      </div>
    </article>
  );
}

export function Exercises() {
  const [q, setQ] = useState("");
  const [area, setArea] = useState("All");
  const shown = list.filter((x) => (area === "All" || x[1] === area) && x[0].toLowerCase().includes(q.toLowerCase()));
  return (
    <Page>
      <section className="flex flex-wrap items-center justify-between gap-6 rounded-3xl border border-line bg-gradient-to-r from-white to-tint p-10 shadow-soft">
        <div>
        <span className={`${chip} inline-flex items-center gap-1.5`}><Activity size={12} />Guided Rehabilitation</span>
        <h1 className="mt-3 text-[46px] font-bold leading-tight text-brand">Exercise Library</h1>
        <p className="mt-2 text-slate-600">Explore guided rehabilitation exercises designed to support your recovery journey.</p>
        <p className="text-sm text-muted">Browse exercises by body area and difficulty level to review step-by-step instructions at your own pace.</p>
        </div>
        <div className="flex items-center gap-4 rounded-2xl border border-line bg-white px-5 py-4 shadow-soft"><span className="grid size-14 place-items-center rounded-2xl bg-tint text-brand"><Activity size={26} /></span><p className="text-sm font-bold text-brand">7 Body Areas<span className="block text-xs font-normal text-muted">Beginner to Advanced</span></p></div>
      </section>
      <section className={card}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="relative block w-full max-w-xl"><Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search exercises..." aria-label="Search exercises" className="w-full rounded-full border border-line py-3 pl-11 pr-4 text-sm" /></span>
          <p className="text-sm font-semibold text-brand">Showing {shown.length} of {list.length} exercises</p>
        </div>
        <p className="mb-2 mt-5 text-xs font-semibold uppercase text-muted">Body area</p>
        <div className="flex flex-wrap gap-2">{["All","Neck & Cervical","Shoulder","Back","Lower Back","Knee","Hip","Ankle & Foot"].map((a) => (
          <button key={a} onClick={() => setArea(a)} className={`rounded-full border border-line px-4 py-2.5 text-xs font-medium ${a === area ? "bg-navy text-white" : "text-brand"}`}>{a}</button>
        ))}</div>
      </section>
      {shown.length === 0 && <p role="status" className="rounded-2xl border border-line bg-white p-10 text-center text-sm text-muted">No exercises match your search. Try another word or choose a different body area.</p>}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{shown.map((x) => <ExerciseCard key={x[0]} item={x} />)}</div>
    </Page>
  );
}

export function Dashboard() {
  const quick = [["Exercise Library","Explore rehabilitation exercises.","/exercises",Activity],["My Progress","Review training progress.","/reports",BarChart3],["Session Reports","View previous reports.","/reports",FileText],["My Subscription","View subscription details.","/my-subscription",CreditCard]];
  const h2 = "mb-4 text-xl font-bold text-brand";
  return (
    <Page>
      <section className="grid items-center gap-6 rounded-3xl border border-line bg-gradient-to-r from-white to-tint p-8 md:grid-cols-2">
        <div className="space-y-4"><span className={chip}>● PATIENT DASHBOARD</span><h1 className="text-4xl font-bold text-brand">Welcome back!</h1>
          <p className="text-slate-600">Your rehabilitation journey starts with small steps. Explore exercises and discover your next move.</p>
          <Link to="/exercises" className={btn}>Explore Exercises <ArrowRight size={15} /></Link></div>
        <img src="/assets/dash.jpg" alt="Man stretching at home" className="w-full rounded-2xl" />
      </section>
      <section className={`${card} flex flex-wrap items-center justify-between gap-4`}>
        <div className="max-w-xl"><span className={chip}>● No Active Subscription</span><h2 className="mt-3 text-2xl font-bold text-brand">You're currently not subscribed</h2>
          <p className="text-sm text-muted">You're free to explore Rehab Motion and browse our exercise library. Choose a plan whenever you're ready to access guided training sessions.</p></div>
        <Link to="/subscription" className={btn}>Explore Plans →</Link>
      </section>
      <section><h2 className={h2}>Quick Access</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{quick.map(([t, d, to, Icon]) => <Link key={t} to={to} className={`${card} space-y-3`}><span className="grid size-11 place-items-center rounded-full bg-tint text-brand"><Icon size={20} /></span><h3 className="pt-2 font-bold text-brand">{t}</h3><p className="text-sm text-muted">{d}</p></Link>)}</div>
      </section>
      <section><h2 className={h2}>Continue Exploring</h2>
        <div className={`${card} flex flex-wrap items-center gap-4`}>
          <img src="/assets/dash-cat.jpg" alt="" className="size-24 rounded-2xl object-cover" />
          <div className="flex-1"><span className={chip}>Lower Back</span><h3 className="text-lg font-bold text-brand">Cat-Cow Stretch</h3><p className="text-sm text-muted">Last viewed exercise • Ready to review instructions</p></div>
          <Link to="/exercise-details" className={btn}>View Details →</Link>
        </div>
      </section>
      <section><div className="flex items-baseline justify-between"><h2 className={h2}>Recently Viewed Exercises</h2><Link to="/exercises" className="text-sm font-semibold text-brand">View all →</Link></div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{list.slice(0, 3).map((x, i) => (i === 1 ? [x[0], x[1], x[2], 6, ...x.slice(4)] : x)).map((x) => <ExerciseCard key={x[0]} item={x} prefix="dash-" />)}</div>
      </section>
      <section><h2 className={h2}>Progress Overview</h2>
        <div className={`${card} flex flex-wrap items-center justify-between gap-4`}><p className="flex items-center gap-4 text-slate-600"><span className="grid size-12 place-items-center rounded-full bg-tint text-brand"><BarChart3 size={20} /></span>Your training progress will appear here after your first completed session.</p><Link to="/exercises" className="rounded-full border border-brand px-5 py-2.5 text-sm font-semibold text-brand">Explore Exercises</Link></div>
      </section>
    </Page>
  );
}

function Counter({ label, hint, value, set }) {
  const round = "size-10 rounded-full border border-line bg-white font-bold text-brand";
  return (
    <div className="flex items-center justify-between rounded-2xl border border-line bg-[#f3f8fb] p-5">
      <p className="text-xs font-semibold uppercase text-muted">{label}<span className="block font-normal normal-case">{hint}</span></p>
      <div className="flex items-center gap-4"><button aria-label={`Less ${label}`} className={round} onClick={() => set(Math.max(1, value - 1))}>−</button><b className="text-xl text-brand">{value}</b><button aria-label={`More ${label}`} className={round} onClick={() => set(value + 1)}>+</button></div>
    </div>
  );
}

export function CameraPrep() {
  const [on, setOn] = useState(false);
  const [sets, setSets] = useState(3);
  const [reps, setReps] = useState(12);
  return (
    <Page keepMoving w="max-w-[1296px]">
      <div><p className="text-sm text-muted"><Link to="/">Home</Link> / <Link to="/exercises">Exercises</Link> / <Link to="/exercise-details">Shoulder Stretch</Link> / <b className="text-brand">Camera Preparation</b></p>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-6"><div><h1 className="text-[44px] font-bold leading-tight text-brand">Get Ready for Your Exercise</h1>
        <p className="mt-2 max-w-xl text-lg text-slate-600">Let's make sure your camera and position are ready before starting your exercise session.</p></div>
        <dl className="flex gap-5 rounded-2xl border border-line bg-white px-5 py-3 shadow-soft">{[["EXERCISE", "Shoulder Stretch"], ["BODY AREA", "Shoulder"], ["DIFFICULTY", "Beginner"]].map(([k, v]) => <div key={k}><dt className="text-[10px] font-semibold tracking-wider text-muted">{k}</dt><dd className="font-bold text-brand">{v}</dd></div>)}</dl></div></div>
      <div className="grid gap-8 lg:grid-cols-5">
        <section className="overflow-hidden rounded-2xl border border-line bg-white lg:col-span-3">
          <p className="flex justify-between p-4 text-sm font-semibold text-brand">Camera Preview<span className={chip}>{on ? "Camera Enabled (demo)" : "Camera Not Enabled"}</span></p>
          <div className="relative aspect-[488/344]"><img src="/assets/camera.jpg" alt="Camera preview placeholder" className="size-full object-cover" />
            {!on && <button aria-label="Enable Camera" onClick={() => setOn(true)} className="absolute left-1/2 top-[66%] h-12 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0" />}
          </div>
        </section>
        <section className={`${card} space-y-4 lg:col-span-2`}><h2 className="text-xl font-bold text-brand">Camera Setup Checklist</h2>
          {[["Camera Access","Allow camera access to begin movement tracking.",Camera],["Full Body Visibility","Make sure your entire body is visible inside the camera frame.",User],["Good Lighting","Choose a well-lit space so your movements can be seen clearly.",Sun]].map(([t, d, Icon]) => (
            <div key={t} className="flex gap-3 rounded-2xl border border-line bg-[#f3f8fb] p-4"><span className="grid size-10 shrink-0 place-items-center rounded-full bg-tint text-brand"><Icon size={18} /></span><div className="flex-1"><p className="flex justify-between font-semibold text-brand">{t}<span className={chip}>{on ? "Checked" : "Not Checked"}</span></p><p className="text-sm text-muted">{d}</p></div></div>
          ))}
          <p className="rounded-2xl border border-sky/40 bg-tint p-4 text-sm text-brand">Click <b>Enable Camera</b> in the preview to verify your camera readiness.</p>
        </section>
      </div>
      <section className={card}><div className="flex justify-between"><div><h2 className="text-xl font-bold text-brand">Exercise Settings</h2><p className="mb-4 text-sm text-muted">You can adjust your session targets before starting.</p></div><span className={`${chip} h-fit`}>Shoulder Stretch</span></div>
        <div className="grid gap-5 md:grid-cols-3"><p className="rounded-2xl border border-line bg-[#f3f8fb] p-5 text-xs font-semibold text-muted">SELECTED EXERCISE<span className="block text-xl font-bold text-brand">Shoulder Stretch</span><span className="font-normal">Shoulder · Beginner</span></p><Counter label="Sets" hint="Target sets" value={sets} set={setSets} /><Counter label="Repetitions" hint="Per set" value={reps} set={setReps} /></div>
      </section>
      <p className="rounded-2xl border border-line bg-tint p-4 text-sm text-brand">Perform only exercises approved for your individual rehabilitation needs. Stop if you experience unusual or severe pain.</p>
      <div className="flex flex-wrap justify-between gap-3"><Link to="/exercise-details" className="rounded-full border border-brand px-6 py-3 text-sm font-semibold text-brand">Back to Exercise Details</Link>{/* TODO(camera): before starting, request camera permission (getUserMedia) and handle the denied state. The demo lets you continue without it. */}<Link to="/session" className={btn}>Start Session <ArrowRight size={15} /></Link></div>
    </Page>
  );
}

const overview = [["Targeted Muscles", "Shoulder muscles", Target], ["Body Area", "Shoulder", User], ["Duration", "5 minutes", Clock], ["Sets", "3", LayoutGrid], ["Repetitions", "12", Repeat], ["Difficulty", "Beginner", Signal]];
const benefits = [["Supports shoulder mobility.", "Encourages smooth, comfortable movement around the shoulder joint.", CheckCircle2], ["Encourages controlled movement.", "Guides steady posture and pacing throughout each repetition.", Target], ["Helps practice gentle shoulder stretching.", "Provides a calm, low-impact stretch routine you can follow at home.", ShieldCheck]];
const steps = ["Stand or sit comfortably with your back straight.", "Gently move your arm across your chest.", "Use your other hand to support the movement.", "Hold the position comfortably, then return slowly."];
const mistakes = [["Moving too quickly.", "Keep each repetition slow and steady instead of rushing through the stretch.", Zap], ["Raising the shoulder excessively.", "Keep your shoulder relaxed and away from your ear throughout the movement.", ArrowUp], ["Forcing the stretch beyond a comfortable range.", "Stop within a gentle, comfortable range without pulling hard on your arm.", XCircle]];

// TODO(backend): load the exercise by id from the API (GET /exercises/:id). This page currently shows static "Shoulder Stretch" data.
export function ExerciseDetails() {
  const [saved, setSaved] = useState(false);
  const h2 = "mb-4 text-2xl font-bold text-brand";
  return (
    <Page>
      <p className="text-sm text-muted"><Link to="/">Home</Link> / <Link to="/exercises">Exercises</Link> / <b className="text-brand">Exercise Details</b></p>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div><span className={chip}>SHOULDER</span><h1 className="mt-3 text-5xl font-bold text-brand">Shoulder Stretch</h1>
          <p className="mt-3 max-w-xl text-slate-600">A guided shoulder mobility exercise designed to support controlled movement and flexibility.</p></div>
        <button aria-pressed={saved} onClick={() => setSaved(!saved)} className="rounded-full border border-line bg-white px-5 py-2.5 text-sm font-semibold text-brand shadow-soft">{saved ? "♥ Saved" : "♡ Save Exercise"}</button>
      </div>
      <div className="grid items-start gap-6 lg:grid-cols-[2fr_1fr]">
        {/* TODO(backend): replace this poster image with a real <video> source (demo video URL from the API). */}
        <img src="/assets/details-video.jpg" alt="Exercise demonstration video: man performing a shoulder stretch" className="w-full rounded-3xl" />
        <aside className={card}><h2 className="text-xl font-bold text-brand">Exercise Overview</h2><p className="mb-3 border-b border-line pb-3 text-xs text-muted">Session targets and focus details</p>
          <dl className="space-y-5 pt-2 text-sm">{overview.map(([k, v, Icon]) => <div key={k} className="flex items-center gap-3"><span className="grid size-9 place-items-center rounded-full bg-tint text-brand"><Icon size={16} /></span><dt className="flex-1 text-slate-600">{k}</dt><dd className="font-bold text-brand">{v}</dd></div>)}</dl></aside>
      </div>
      <section><h2 className={h2}>Benefits of This Exercise</h2>
        <div className="grid gap-5 md:grid-cols-3">{benefits.map(([t, d, Icon]) => <div key={t} className={`${card} flex gap-4`}><span className="grid size-10 shrink-0 place-items-center rounded-full bg-tint text-brand"><Icon size={18} /></span><div><h3 className="font-bold text-brand">{t}</h3><p className="mt-1 text-sm text-muted">{d}</p></div></div>)}</div></section>
      <section className={card}><h2 className="text-2xl font-bold text-brand">How to Perform</h2><p className="mb-4 border-b border-line pb-4 text-sm text-muted">Follow each step slowly and comfortably</p>
        <ol className="grid gap-4 md:grid-cols-2">{steps.map((t, i) => <li key={t} className="flex items-center gap-4 rounded-xl border border-line bg-[#f3f8fb] p-5 text-sm font-semibold text-brand"><span className="grid size-8 shrink-0 place-items-center rounded-full bg-navy text-white">{i + 1}</span>{t}</li>)}</ol>
        <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">Perform this exercise only if it has been approved for your individual rehabilitation needs. Stop if you experience unusual or severe pain.</p></section>
      <section><h2 className={h2}>Common Mistakes</h2>
        <div className="grid gap-5 md:grid-cols-3">{mistakes.map(([t, d, Icon]) => <div key={t} className={card}>
          <p className="grid h-24 place-items-center rounded-2xl border border-red-200 bg-red-50 text-red-700"><Icon size={34} /></p>
          <span className="mt-4 inline-block rounded-full border border-red-200 bg-red-50 px-2 py-0.5 text-[10px] font-bold text-red-700">AVOID</span>
          <h3 className="font-bold text-brand">{t}</h3><p className="text-sm text-muted">{d}</p></div>)}</div></section>
      <section className={`${card} flex flex-wrap items-center justify-between gap-4`}>
        <div><h2 className="text-2xl font-bold text-brand">Ready to Start This Exercise?</h2><p className="text-sm text-muted">Prepare your camera and follow the guided exercise session.</p></div>
        <div className="flex gap-3"><Link to="/camera-preparation" className={btn}>Start Exercise →</Link><Link to="/exercises" className="rounded-full border border-brand px-6 py-3 text-sm font-semibold text-brand">Back to Exercises</Link></div>
      </section>
    </Page>
  );
}
