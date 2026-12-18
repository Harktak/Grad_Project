// TODO(backend): plans must come from the API (Admin edits price, weekly sessions, report level, PDF sharing and the trial). This file is the mock data the UI reads from.
// Values follow the UI brief + design: 7-day free trial, Basic 99, Standard 199, Premium 299 EGP per month.
// PDF export is included from Standard up, which is what the report screen and the Help page say too.
export const CURRENCY = "EGP";
export const money = (n) => `${n} ${CURRENCY}`;
export const priceText = (p) => `${money(p.price)} ${p.unit}`;

export const PLANS = {
  Trial: { name: "7-Day Free Trial", price: 0, unit: "/ 7 days", tag: "START FREE", meta: "No card needed", cta: "Start Free Trial",
    blurb: "Try Harktak and experience guided rehabilitation sessions before choosing a paid plan.",
    features: ["Free access for 7 days.", "Explore the exercise library.", "Try guided exercise sessions.", "View basic session summaries."],
    footnote: "No automatic billing. Configurable trial session limits apply." },
  Basic: { name: "Basic", price: 99, unit: "/ month", tag: "ESSENTIAL", meta: "Monthly", cta: "Choose Basic",
    blurb: "An affordable way to begin your guided rehabilitation journey.",
    features: ["3 sessions per week.", "Access to the exercise library.", "Basic repetition counter.", "Simple session reports.", "Exercise name, repetitions, and date."] },
  Standard: { name: "Standard", price: 199, unit: "/ month", tag: "RECOMMENDED", meta: "Most Popular", cta: "Choose Standard", highlight: true,
    blurb: "More flexibility and detailed insights to help you track your progress.",
    features: ["Unlimited weekly sessions.", "All active exercise programs.", "Full session reports.", "Target repetitions and session duration.", "Comparison with previous sessions.", "Downloadable PDF session reports."] },
  Premium: { name: "Premium", price: 299, unit: "/ month", tag: "FULL CARE", meta: "Monthly", cta: "Choose Premium",
    blurb: "Complete guided care with custom goals, multi-week comparisons, and priority support.",
    features: ["Everything in Standard.", "Custom weekly rep targets.", "Multi-week comparison reports.", "Downloadable PDF session reports.", "Priority care support."] },
};
