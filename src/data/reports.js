// TODO(backend): the session log comes from GET /reports (list) and GET /reports/:id (details).
// This is the mock log the Reports screens read from: five saved sessions, newest first.
export const REPORTS = [
  { id: "HK-2026-1214", date: "Dec 14, 2026", iso: "2026-12-14", exercise: "Shoulder Mobility", reps: 12, target: 12, minutes: 10, done: true },
  { id: "HK-2026-1212", date: "Dec 12, 2026", iso: "2026-12-12", exercise: "Knee Extension", reps: 10, target: 10, minutes: 8, done: true },
  { id: "HK-2026-1210", date: "Dec 10, 2026", iso: "2026-12-10", exercise: "Neck Rotation", reps: 10, target: 10, minutes: 6, done: true },
  { id: "HK-2026-1208", date: "Dec 08, 2026", iso: "2026-12-08", exercise: "Hip Bridge", reps: 12, target: 12, minutes: 9, done: true },
  { id: "HK-2026-1205", date: "Dec 05, 2026", iso: "2026-12-05", exercise: "Shoulder Mobility", reps: 9, target: 12, minutes: 7, done: false },
];

export const reportById = (id) => REPORTS.find((r) => r.id === id);

// The previous saved session of the same exercise, so any "vs. previous session" claim is backed by the log.
export const previousReport = (report) =>
  REPORTS.find((r) => r.exercise === report.exercise && r.iso < report.iso);

// Difference in repetitions against that previous session, or null when there is none.
export const repDelta = (report) => {
  const previous = previousReport(report);
  return previous ? { diff: report.reps - previous.reps, date: previous.date.replace(", 2026", "") } : null;
};

export const deltaText = (report) => {
  const d = repDelta(report);
  if (!d) return `First ${report.exercise} session on record`;
  const sign = d.diff > 0 ? "+" : "";
  return `${sign}${d.diff} reps vs ${d.date}`;
};

// Oldest first, for the progress chart.
export const trendPoints = () =>
  [...REPORTS].reverse().map((r) => ({ id: r.id, label: `${r.reps} / ${r.target}`, day: r.date.replace(", 2026", ""), reps: r.reps, target: r.target }));
