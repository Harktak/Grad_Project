import { useMemo, useState } from "react";
import { ArrowRight, Calendar, CheckCircle2, Download, Eye, FileDown, FileText, PauseCircle, Search, ClipboardList } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { Page } from "./Pages";
import { PATIENT } from "./data/patient";
import { REPORTS, reportById, deltaText, repDelta, trendPoints } from "./data/reports";
import { useDemo } from "./demo-state";

const card = "rounded-2xl border border-line bg-white p-6 shadow-soft";
const btn = "inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white";
const ghost = "inline-flex items-center gap-2 rounded-full border border-brand bg-white px-5 py-2.5 text-sm font-semibold text-brand";
const chip = "rounded-full border border-line bg-tint px-3 py-1 text-xs font-semibold text-brand";
const h1 = "text-[34px] font-bold leading-tight text-brand";
const shades = ["bg-[#dff3fa] border border-sky/50", "bg-[#a9d6e5]", "bg-[#7fbcd3]", "bg-sky", "bg-[#2b7f9e]", "bg-navy"];

// Repetitions per saved session, oldest first. `current` highlights the session the page is about.
function Bars({ points, height = 160 }) {
  const max = Math.max(...points.map((p) => p.target), 1);
  return (
    <div className="rounded-2xl border border-line bg-[#f3f8fb] px-6 pb-4 pt-6 text-center text-xs font-semibold text-brand"
      style={{ display: "grid", gridTemplateColumns: `repeat(${points.length}, minmax(0, 1fr))`, gap: "1rem" }}>
      {points.map((p, i) => (
        <div key={p.id ?? i} className="flex flex-col items-center justify-end gap-3">
          <span>{p.label}</span>
          <div role="img" aria-label={`${p.label} repetitions on ${p.day}`}
            className={`w-14 rounded-t-full ${p.current ? "bg-navy" : shades[Math.min(i, shades.length - 1)]}`}
            style={{ height: (p.reps / max) * height * 0.62 }} />
          <span className={p.current ? "" : "font-medium text-muted"}>{p.day}</span>
        </div>
      ))}
    </div>
  );
}

const chartFor = (report) => {
  const points = trendPoints();
  if (report.id && points.some((p) => p.id === report.id)) return points.map((p) => ({ ...p, current: p.id === report.id }));
  return [...points, { label: `${report.reps} / ${report.target}`, day: report.date.replace(", 2026", ""), reps: report.reps, target: report.target, current: true }];
};

const durationText = (m) => `${m} minute${m === 1 ? "" : "s"}`;
const deltaFor = (report) => (report.iso ? deltaText(report) : `First ${report.exercise} session on record`);

export function SessionSummary() {
  const { lastSession } = useDemo();
  const session = lastSession ?? REPORTS[0];
  const reached = session.reps >= session.target;
  return (
    <Page support w="max-w-[1376px]">
      <div><h1 className={h1}>Session Summary <span className={`${chip} inline-flex items-center gap-1 align-middle text-xs`}><CheckCircle2 size={13} />{reached ? "Completed" : "Stopped Early"}</span></h1><p className="mt-2 text-slate-600">Great work! Here's a summary of your completed exercise.</p></div>
      <div className="grid gap-5 lg:grid-cols-[1.9fr_1fr_1fr_1fr]">
        <div className={`${card} border-sky bg-gradient-to-br from-white to-tint`}>
          <span className={`${chip} text-[10px]`}>{reached ? "TARGET REACHED" : "SESSION ENDED EARLY"}</span>
          <div className="flex justify-between"><p className="mt-3 font-bold text-brand">Repetitions</p><span className="grid size-12 place-items-center rounded-full border-4 border-brand text-[10px] font-bold text-brand">{Math.round((session.reps / session.target) * 100)}%</span></div>
          <p className="mt-6 text-5xl font-bold text-brand">{session.reps} / {session.target} <span className="text-sm font-medium text-slate-600">repetitions</span></p>
          <div className="my-3 h-2 rounded-full bg-navy" style={{ width: `${Math.min(100, (session.reps / session.target) * 100)}%` }} /><p className="text-xs text-muted">{reached ? "All target repetitions completed in this session." : "The session was stopped before the target was reached."}</p>
        </div>
        {[["Exercise", session.exercise, "Guided mobility routine", true], ["Duration", durationText(session.minutes), "Active session time"], ["Date", session.date, "Saved to your log"]].map(([k, v, note, tag]) => (
          <div key={k} className={`${card} flex flex-col justify-between gap-4`}>
            <p className="text-sm text-slate-600">{k}</p>
            <div><p className="text-2xl font-bold text-brand">{v}</p>{tag && <span className={`${chip} mt-2 inline-block font-medium`}>Guided Session</span>}</div>
            <p className="text-xs text-muted">{note}</p>
          </div>
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr]">
        <section className={card}><div className="flex flex-wrap items-center justify-between gap-2"><h2 className="text-xl font-bold text-brand">Your Progress</h2><span className={chip}>{deltaFor(session)}</span></div>
          <p className="mb-5 mt-1 border-b border-line pb-4 text-sm text-muted">Repetitions completed compared with your previous sessions.</p>
          <Bars points={chartFor(session)} /><p className="mt-3 flex justify-between text-xs text-muted"><span>Target per session: {session.target} repetitions</span><span>Last {chartFor(session).length} sessions</span></p></section>
        <section className={card}><h2 className="text-xl font-bold text-brand">Session Details</h2><p className="mb-3 border-b border-line pb-4 text-sm text-muted">Recorded details for this completed exercise.</p>
          <dl className="divide-y divide-line text-sm">{[["Exercise name", session.exercise], ["Target repetitions", session.target], ["Completed repetitions", `${session.reps} / ${session.target}`], ["Session duration", durationText(session.minutes)], ["Session date", session.date]].map(([k, v]) => <div key={k} className="flex justify-between py-3"><dt className="text-slate-600">{k}</dt><dd className="font-bold text-brand">{v}</dd></div>)}</dl>
          <p className="mt-4 text-xs text-muted">Full session history is available in your Reports Log.</p></section>
      </div>
      <section className={`${card} no-print flex flex-wrap items-center justify-between gap-4`}><p className="text-sm text-slate-600">Your completed session has been added to your Reports Log.</p><div className="flex gap-3"><button onClick={() => window.print()} className={ghost}><Download size={15} />Download PDF</button><Link to="/reports" className={btn}>View All Reports →</Link></div></section>
    </Page>
  );
}

export function Reports() {
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("All");
  const [date, setDate] = useState("All Dates");
  const dates = [...new Set(REPORTS.map((r) => r.date.replace(", 2026", "")))];
  const rows = useMemo(() => REPORTS.filter((s) =>
    s.exercise.toLowerCase().includes(q.toLowerCase()) && (status === "All" || (status === "Completed") === s.done) && (date === "All Dates" || s.date.startsWith(date))), [q, status, date]);
  const clear = () => { setQ(""); setStatus("All"); setDate("All Dates"); };
  const done = REPORTS.filter((s) => s.done).length;
  const latest = REPORTS[0];
  return (
    <Page support w="max-w-[1376px]">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div><p className="mb-4 text-sm text-muted"><Link to="/dashboard">Dashboard</Link> / <b className="text-brand">Reports</b></p><h1 className={h1}>My Reports</h1><p className="mt-2 text-slate-600">Review your previous exercise sessions and track your rehabilitation progress.</p></div>
        <span className={`${chip} inline-flex items-center gap-2 px-4 py-2 text-sm`}><FileText size={15} />{REPORTS.length} Saved Reports</span>
      </div>
      <div className="grid gap-5 md:grid-cols-3">{[["Total Sessions", REPORTS.length, "Saved in your session log", ClipboardList], ["Completed Sessions", done, `${Math.round((done / REPORTS.length) * 100)}% full completion rate`, CheckCircle2], ["Latest Session Date", latest.date, latest.exercise, Calendar]].map(([k, v, n, Icon]) => <div key={k} className={`${card} relative`}><span className="absolute right-5 top-5 grid size-10 place-items-center rounded-full bg-tint text-brand"><Icon size={18} /></span><p className="text-sm text-slate-600">{k}</p><p className="my-1 text-4xl font-bold text-brand">{v}</p><p className="text-sm text-muted">{n}</p></div>)}</div>
      <section className={`${card} flex flex-wrap items-center gap-3 !p-4`}>
        <span className="relative block min-w-52 flex-1"><Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search exercises..." aria-label="Search exercises" className="w-full rounded-full border border-line py-2.5 pl-11 pr-5 text-sm" /></span>
        <select value={date} onChange={(e) => setDate(e.target.value)} aria-label="Filter by date" className="rounded-full border border-line bg-white px-5 py-2.5 text-sm"><option>All Dates</option>{dates.map((d) => <option key={d}>{d}</option>)}</select>
        <div className="flex rounded-full border border-line bg-[#f3f8fb] p-1 text-xs font-semibold">{["All", "Completed", "Stopped Early"].map((s) => <button key={s} onClick={() => setStatus(s)} aria-pressed={s === status} className={`rounded-full px-4 py-2 ${s === status ? "bg-navy text-white" : "text-brand"}`}>{s}</button>)}</div>
        <button onClick={clear} className={ghost}>Clear Filters</button>
      </section>
      <section className="overflow-hidden rounded-2xl border border-line bg-white shadow-soft">
        <div className="flex items-start justify-between p-6"><div><h2 className="text-xl font-bold text-brand">Session History</h2><p className="text-xs text-muted">Showing {rows.length} of {REPORTS.length} recorded sessions</p></div></div>
        {rows.length === 0 ? <p className="border-t border-line p-10 text-center text-sm text-muted">No reports found. Complete a session to see it here.</p> : (
          <div className="overflow-x-auto"><table className="w-full min-w-[760px] text-left text-sm">
            <thead className="bg-[#f3f8fb] text-xs uppercase tracking-wide text-muted"><tr>{["Date", "Exercise", "Repetitions", "Duration", "Status", "Action"].map((h, i) => <th key={h} scope="col" className={`px-6 py-4 ${i === 5 ? "text-right" : ""}`}>{h}</th>)}</tr></thead>
            <tbody>{rows.map((s) => (
              <tr key={s.id} className="border-t border-line">
                <td className="px-6 py-4 font-bold text-brand">{s.date}</td><td className="px-6 font-bold text-brand">{s.exercise}</td>
                <td className="px-6 text-slate-600">{s.reps} / {s.target}</td><td className="px-6 text-slate-600">{s.minutes} min</td>
                <td className="px-6"><span className={`${chip} ${s.done ? "" : "bg-[#f3f8fb] font-medium text-slate-600"}`}>{s.done ? <><CheckCircle2 size={13} className="mr-1 inline" />Completed</> : <><PauseCircle size={13} className="mr-1 inline" />Stopped Early</>}</span></td>
                <td className="px-6 text-right"><Link to={`/reports/${s.id}`} className={`${ghost} !py-1.5`}>View Report <ArrowRight size={14} /></Link></td></tr>))}</tbody>
          </table></div>)}
      </section>
    </Page>
  );
}

// TODO(backend): GET /reports/:id. Each row of My Reports opens its own report from src/data/reports.js.
export function ReportDetail() {
  const { id } = useParams();
  const report = id ? reportById(id) : REPORTS[0];
  if (!report) {
    return (
      <Page support w="max-w-[1376px]">
        <div><h1 className={h1}>Report not found</h1><p className="mt-2 text-slate-600">That report is not in your session log.</p></div>
        <Link to="/reports" className={btn}>Back to My Reports →</Link>
      </Page>
    );
  }
  const reached = report.reps >= report.target;
  const delta = deltaFor(report);
  const previous = repDelta(report);
  return (
    <Page support w="max-w-[1376px]">
      <div className="no-print"><p className="mb-4 text-sm text-muted"><Link to="/dashboard">Dashboard</Link> / <Link to="/reports">Reports</Link> / <b className="text-brand">{report.id}</b></p><h1 className={h1}>Session Report</h1><p className="mt-2 text-slate-600">Review your session results and download your report as a PDF.</p></div>
      <div className="grid items-start gap-8 lg:grid-cols-[2.1fr_1fr]">
        <article id="report" className={`${card} space-y-6 !p-8`}>
          <header className="flex items-start justify-between border-b border-line pb-6"><div><p className="text-xs font-semibold tracking-wide text-muted">HARKTAK</p><h2 className="text-2xl font-bold text-brand">Session Rehabilitation Report</h2></div>
            <div className="text-right"><span className={`${chip} inline-flex items-center gap-1`}>{reached ? <><CheckCircle2 size={13} />Completed</> : <><PauseCircle size={13} />Stopped Early</>}</span><p className="mt-2 text-xs text-muted">Report ID: {report.id}</p></div></header>
          <dl className="grid gap-5 rounded-2xl border border-line bg-[#f3f8fb] p-6 sm:grid-cols-3">{[["Patient Name", PATIENT.fullName], ["Exercise Name", report.exercise], ["Session Date", report.date], ["Repetitions Completed", `${report.reps} / ${report.target}`], ["Session Duration", durationText(report.minutes)], ["Target Repetitions", report.target]].map(([k, v]) => <div key={k}><dt className="text-[10px] font-semibold uppercase text-muted">{k}</dt><dd className="font-bold text-brand">{v}</dd></div>)}</dl>
          <div><div className="mb-3 flex flex-wrap items-center justify-between gap-2"><div><h3 className="font-bold text-brand">Progress Comparison</h3><p className="text-xs text-muted">Repetitions completed across your saved sessions.</p></div><span className={`${chip} h-fit`}>{delta}</span></div><Bars points={chartFor(report)} height={130} /></div>
          <div className="border-t border-line pt-5"><h3 className="font-bold text-brand">Session Summary</h3><p className="mt-2 text-sm text-slate-600">{reached
            ? `All ${report.target} target repetitions for ${report.exercise} were completed during this ${report.minutes}-minute guided session.`
            : `${report.reps} of the ${report.target} target repetitions for ${report.exercise} were completed before the session was stopped.`}{previous ? ` That is ${Math.abs(previous.diff)} ${previous.diff > 0 ? "more" : "fewer"} repetitions than the ${previous.date} session.` : ""}</p></div>
        </article>
        <aside className={`${card} no-print space-y-4`}><div className="flex items-center gap-3 border-b border-line pb-4"><span className="grid size-11 place-items-center rounded-full bg-tint text-brand"><FileDown size={18} /></span><div><h2 className="text-xl font-bold text-brand">Export & Share</h2><p className="text-xs text-muted">Standard & Premium PDF Access</p></div></div>
          {/* TODO(backend): replace window.print() with a server-generated PDF (GET /reports/:id/pdf). */}
          <button onClick={() => window.print()} className={`${btn} w-full justify-center`}><Download size={16} />Download PDF</button>
          <a href="#report" className={`${ghost} w-full justify-center`}><Eye size={16} />Preview Report</a>
          <p className="border-t border-line pt-3 text-xs text-muted">Your report is ready to download and share with your healthcare provider.</p>
          <Link to="/reports" className="block text-center text-sm font-semibold text-brand">← Back to My Reports</Link></aside>
      </div>
    </Page>
  );
}
