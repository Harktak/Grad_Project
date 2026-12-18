import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Activity,
  Camera,
  Check,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  Globe,
  Lock,
  Mail,
  Pencil,
  Play,
  ShieldCheck,
  User,
} from "lucide-react";
import { PATIENT } from "./data/patient";

const input =
  "mt-1.5 w-full rounded-lg border border-line bg-white px-3 py-3 text-sm";
const primary = "rounded-lg bg-navy px-6 py-3 text-sm font-semibold text-white";
const ghost =
  "rounded-lg border border-brand px-5 py-3 text-sm font-semibold text-brand";
const card = "rounded-2xl border border-line bg-white p-6";
const logo = (
  <Link
    to="/"
    className="flex items-center gap-3 rounded-full bg-white px-4 py-2 font-bold text-brand shadow-soft"
  >
    <img src="/assets/logo.svg" alt="" />
    Harktak
  </Link>
);
const steps = [
  "Personal profile",
  "Account security",
  "Email verification",
  "Review info",
  "Ready",
];

const Field = ({ label, icon: Icon, error, id, ...p }) => (
  <label className="block text-sm text-brand">
    {label}
    <span className="relative block">
      {Icon && (
        <Icon
          size={16}
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand"
        />
      )}
      <input
        id={id}
        required
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-err` : undefined}
        className={`${input} ${Icon ? "pl-10" : ""} ${error ? "!border-red-500" : ""}`}
        {...p}
      />
    </span>
    {error && (
      <span
        id={`${id}-err`}
        role="alert"
        className="mt-1 block text-xs font-medium text-red-700"
      >
        ⚠ {error}
      </span>
    )}
  </label>
);
const Select = ({ label, options }) => (
  <label className="block text-sm text-brand">
    {label}
    <select className={input}>
      {options.map((o) => (
        <option key={o}>{o}</option>
      ))}
    </select>
  </label>
);
const GoogleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
    <path
      fill="#EA4335"
      d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z"
    />
    <path
      fill="#4285F4"
      d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.5 5.8c4.4-4.1 7.1-10.1 7.1-17.5z"
    />
    <path
      fill="#FBBC05"
      d="M10.5 28.7a14.5 14.5 0 0 1 0-9.4l-7.9-6.1a24 24 0 0 0 0 21.6l7.9-6.1z"
    />
    <path
      fill="#34A853"
      d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.5-5.8c-2.1 1.4-4.9 2.3-8.4 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z"
    />
  </svg>
);
const FacebookIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="12" fill="#1877F2" />
    <path
      fill="#fff"
      d="M16.7 15.5l.5-3.5H14V9.8c0-1 .5-1.9 2-1.9h1.4V4.9s-1.3-.2-2.6-.2c-2.6 0-4.3 1.6-4.3 4.4V12H7.6v3.5h2.9V24h3.5v-8.5h2.7z"
    />
  </svg>
);
// TODO(backend): Google/Facebook sign-in should start the OAuth flow. For now they continue the demo flow.
function Social({ to }) {
  const go = useNavigate();
  return (
    <div className="grid grid-cols-2 gap-3">
      {[
        ["Google", GoogleIcon],
        ["Facebook", FacebookIcon],
      ].map(([n, Icon]) => (
        <button
          type="button"
          key={n}
          onClick={() => go(to)}
          className="flex items-center justify-center gap-2 rounded-lg border border-line bg-white py-3 text-xs font-semibold text-brand hover:bg-tint/50"
        >
          <Icon />
          Continue with {n}
        </button>
      ))}
    </div>
  );
}
const Divider = ({ children }) => (
  <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-wider text-muted">
    <span className="h-px flex-1 bg-line" />
    {children}
    <span className="h-px flex-1 bg-line" />
  </p>
);

function Layout({
  submit,
  noteIcon: NoteIcon = Camera,
  flow = steps,
  step,
  image,
  panel,
  eyebrow,
  noteTitle,
  note,
  title,
  sub,
  to,
  wide,
  tag,
  children,
}) {
  const go = useNavigate();
  const split = Boolean(image || panel);
  return (
    <div
      className={`relative grid min-h-screen ${split ? "lg:grid-cols-[58fr_42fr]" : ""}`}
    >
      {panel !== "brand" && (
        <header className="absolute inset-x-0 top-0 z-10 flex flex-wrap items-center justify-between gap-3 p-4">
          {logo}
          {step && (
            <ol className="hidden items-center gap-3 rounded-full bg-white px-5 py-2 text-xs shadow-soft lg:flex">
              {flow.map((s, i) => (
                <li key={s} className="flex items-center gap-3">
                  <span
                    className={`flex items-center gap-2 ${i + 1 === step ? "font-semibold text-brand" : i + 1 < step ? "text-brand" : "text-muted"}`}
                  >
                    <span
                      className={`grid size-6 place-items-center rounded-full text-[11px] ${i + 1 === step ? "bg-navy text-white" : i + 1 < step ? "bg-tint" : "border border-line"}`}
                    >
                      {i + 1 < step ? "✓" : i + 1}
                    </span>
                    {s}
                  </span>
                  {i < flow.length - 1 && <span className="h-px w-8 bg-line" />}
                </li>
              ))}
            </ol>
          )}
          {step ? (
            <p className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-brand shadow-soft">
              Step {step} of {flow.length}
            </p>
          ) : (
            tag && (
              <p className="rounded-full bg-white px-4 py-2 text-xs font-semibold text-brand shadow-soft">
                {tag}
              </p>
            )
          )}
        </header>
      )}
      <main className="flex items-center px-6 pb-10 pt-24 sm:px-12 lg:px-[7%]">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (submit && submit() === false) return;
            go(to);
          }}
          className={`mx-auto w-full space-y-5 ${wide ? "max-w-[640px]" : "max-w-[480px]"} ${split ? "lg:mx-0" : ""}`}
        >
          {title && (
            <div>
              {eyebrow && (
                <p className="mb-1 text-xs font-semibold text-brand">
                  {eyebrow}
                </p>
              )}
              <h1 className="text-[32px] font-bold leading-10 text-brand">
                {title}
              </h1>
              <p className="mt-1 text-sm text-muted">{sub}</p>
            </div>
          )}
          {children}
        </form>
      </main>
      {image && (
        <aside className="hidden flex-col justify-center gap-5 border-l border-line bg-white px-10 pb-10 pt-24 lg:flex">
          <img
            src={`/assets/${image}.png`}
            onError={(e) => {
              e.currentTarget.src = "/assets/hero.png";
            }}
            alt="Home rehabilitation exercise"
            className="aspect-[368/245] w-full rounded-2xl border border-line object-cover"
          />
          <div className="flex gap-4 rounded-2xl border border-line bg-[#f3f8fb] p-5 text-sm">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-tint text-brand">
              <NoteIcon size={18} />
            </span>
            <div>
              <p className="font-semibold text-brand">{noteTitle}</p>
              <p className="text-muted">{note}</p>
            </div>
          </div>
        </aside>
      )}
      {panel === "brand" && (
        <aside className="hidden flex-col justify-center gap-6 border-l border-line bg-white px-14 lg:flex">
          <p className="flex items-center gap-3 font-bold text-brand">
            <span className="grid size-10 place-items-center rounded-full bg-tint">
              <img src="/assets/logo.svg" alt="" />
            </span>
            <span>
              Harktak
              <span className="block text-xs font-normal text-muted">
                Simple. Guided. At your pace.
              </span>
            </span>
          </p>
          <div>
            <h2 className="text-[32px] font-bold leading-10 text-brand">
              Guided home recovery,
              <br />
              built around your comfort
            </h2>
            <p className="mt-3 text-sm text-muted">
              Follow clear physical therapy exercises from home with calm,
              real-time movement guidance.
            </p>
          </div>
          <ul className="space-y-4">
            {[
              [
                Camera,
                "Real-time form guidance",
                "Gentle on-screen cues help you move safely on every rep.",
              ],
              [
                Lock,
                "Private on-device camera",
                "Your video stays on your device and is never recorded or saved.",
              ],
              [
                Activity,
                "Clear progress reports",
                "See completed reps, form scores, and steady improvement over time.",
              ],
            ].map(([Icon, t, d]) => (
              <li key={t} className="flex gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-tint text-brand">
                  <Icon size={18} />
                </span>
                <p className="text-sm font-semibold text-brand">
                  {t}
                  <span className="block text-xs font-normal text-muted">
                    {d}
                  </span>
                </p>
              </li>
            ))}
          </ul>
        </aside>
      )}
    </div>
  );
}

const PasswordField = ({ label, value, onChange }) => {
  const [show, setShow] = useState(false);
  return (
    <label className="block text-sm text-brand">
      {label}
      <span className="relative block">
        <input
          required
          type={show ? "text" : "password"}
          value={value}
          onChange={onChange}
          className={`${input} pr-12`}
        />
        <button
          type="button"
          aria-label={show ? "Hide password" : "Show password"}
          onClick={() => setShow(!show)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted"
        >
          {show ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
      </span>
    </label>
  );
};
const Strength = ({ score }) => (
  <div className="flex items-center gap-2">
    <div className="flex flex-1 gap-2">
      {[0, 1, 2, 3].map((i) => (
        <span
          key={i}
          className={`h-1 flex-1 rounded-full ${i < Math.ceil((score * 4) / 5) ? (i === 3 ? "bg-sky" : "bg-brand") : "bg-line"}`}
        />
      ))}
    </div>
    <span className="text-xs text-muted">
      {["", "Weak", "Weak", "Fair", "Good", "Strong"][score] || ""}
    </span>
  </div>
);

const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
const ageOf = (iso) => {
  const d = new Date(iso),
    n = new Date();
  let a = n.getFullYear() - d.getFullYear();
  if (n < new Date(n.getFullYear(), d.getMonth(), d.getDate())) a--;
  return a;
};

// Resend-code timer: a new code can be requested after 30 seconds (UI brief).
// TODO(backend): POST /auth/email-code (send) and POST /auth/email-code/verify. In this demo the code is always 123456.
function useResend() {
  const [left, setLeft] = useState(30);
  useEffect(() => {
    if (left <= 0) return;
    const id = setTimeout(() => setLeft(left - 1), 1000);
    return () => clearTimeout(id);
  }, [left]);
  return [left, () => setLeft(30)];
}
const Resend = ({ left, again }) => (
  <p className="text-xs text-muted">
    {left > 0 ? (
      `Resend code in 00:${String(left).padStart(2, "0")}`
    ) : (
      <button
        type="button"
        onClick={again}
        className="font-semibold text-brand"
      >
        Resend code
      </button>
    )}
  </p>
);

const Actions = ({ back, label }) => (
  <div className="flex justify-between gap-3 border-t border-line pt-4">
    <Link to={back} className={ghost}>
      ← Back
    </Link>
    <button className={primary}>{label} →</button>
  </div>
);

// TODO(backend): POST /auth/login. The UI brief requires ONE general error for a wrong email or password (never say which one),
// and a clear message for a suspended account. Demo rules: an email containing "suspended" shows the suspended message;
// any email without "@" or a password shorter than 8 characters shows the general error.
export function Login() {
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");
  const submit = () => {
    if (email.toLowerCase().includes("suspended")) {
      setErr("Your account is suspended. Please contact support.");
      return false;
    }
    if (!emailOk(email) || pw.length < 8) {
      setErr("Incorrect email or password.");
      return false;
    }
    setErr("");
  };
  return (
    <Layout
      submit={submit}
      image="login"
      tag="Simple. Guided. At your pace."
      noteIcon={Mail}
      title="Welcome back"
      sub="Log in to continue your guided home recovery."
      to="/dashboard"
      noteTitle="Welcome back"
      note="Your sessions and progress are private to you."
    >
      <div className={`${card} space-y-4`}>
        {err && (
          <p
            role="alert"
            className="rounded-lg border border-red-300 bg-red-50 p-3 text-sm font-medium text-red-800"
          >
            ⚠ {err}
          </p>
        )}
        <Field
          id="login-email"
          label="Email address"
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <PasswordField
          label="Password"
          value={pw}
          onChange={(e) => setPw(e.target.value)}
        />
        <button className={`${primary} w-full`}>Log in →</button>
        <Link
          to="/forgot-password"
          className="block border-t border-line pt-4 text-sm font-semibold text-brand"
        >
          Forgot password?
        </Link>
        <Divider>Or log in with</Divider>
        <Social to="/dashboard" />
        <p className="text-center text-sm text-muted">
          New to Harktak?{" "}
          <Link to="/signup" className="font-semibold text-brand">
            Create an account
          </Link>
        </p>
      </div>
    </Layout>
  );
}

// TODO(backend): POST /auth/register/start (check the email is valid and not used by another account). Demo: "used@example.com" is treated as already taken.
export function Signup() {
  const [email, setEmail] = useState("");
  const [err, setErr] = useState("");
  const submit = () => {
    if (!emailOk(email)) {
      setErr("Enter a valid email address, for example name@example.com.");
      return false;
    }
    if (email.toLowerCase() === "used@example.com") {
      setErr(
        "This email is already used by another account. Try logging in instead.",
      );
      return false;
    }
    setErr("");
  };
  return (
    <Layout
      submit={submit}
      panel="brand"
      eyebrow="Guided home physical therapy"
      title="Create your account"
      sub="Start with your email. It only takes a couple of minutes to get set up."
      to="/signup/profile"
    >
      <Field
        id="signup-email"
        label="Email address"
        type="email"
        icon={Mail}
        placeholder="you@example.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        error={err}
      />
      <div className="flex gap-3">
        <Link to="/how-you-follow" className={ghost}>
          ← Back
        </Link>
        <button className={`${primary} flex-1`}>Continue →</button>
      </div>
      <p className="flex items-center justify-center gap-1.5 text-xs text-muted">
        <Check size={13} />
        No credit card required
      </p>
      <Divider>Or sign up with</Divider>
      <Social to="/signup/profile" />
      <p className="border-t border-line pt-4 text-center text-sm text-muted">
        Already using Harktak?{" "}
        <Link to="/login" className="font-semibold text-brand">
          Sign in
        </Link>
      </p>
    </Layout>
  );
}

// TODO(backend): send these fields with the registration request. Rules from the UI brief: age 13 or older, phone 7 to 12 digits.
export function Profile() {
  const [v, setV] = useState({ name: "", dob: "", phone: "" });
  const [errs, setErrs] = useState({});
  const set = (k) => (e) => setV({ ...v, [k]: e.target.value });
  const submit = () => {
    const e = {};
    if (ageOf(v.dob) < 13) e.dob = "You must be 13 or older to register.";
    if (!/^\d{7,12}$/.test(v.phone.replace(/[\s-]/g, "")))
      e.phone = "Enter 7 to 12 digits (numbers only).";
    setErrs(e);
    return Object.keys(e).length === 0;
  };
  const today = new Date().toISOString().slice(0, 10);
  return (
    <Layout
      submit={submit}
      noteIcon={Clock}
      wide
      step={1}
      image="login"
      title="Let's get to know you"
      sub="Start by telling us a bit about yourself so we can personalize your home recovery."
      to="/signup/security"
      noteTitle="Calm, guided sessions at your pace"
      note="Every exercise adapts to your comfort level with clear rep counting and gentle posture cues."
    >
      <div className={`${card} space-y-5`}>
        <div className="grid gap-x-5 gap-y-4 sm:grid-cols-2">
          <div className="space-y-4">
            <h2 className="flex items-center gap-2 text-sm font-semibold text-brand">
              <User size={15} />
              Identity & demographics
            </h2>
            <Field
              id="name"
              label="Full name"
              placeholder="Nadia Mansour"
              value={v.name}
              onChange={set("name")}
            />
            <Field
              id="dob"
              label="Date of birth"
              type="date"
              max={today}
              value={v.dob}
              onChange={set("dob")}
              error={errs.dob}
            />
            <Select label="Gender" options={["Female", "Male"]} />
          </div>
          <div className="space-y-4">
            <h2 className="flex items-center gap-2 text-sm font-semibold text-brand">
              <Globe size={15} />
              Location & contact
            </h2>
            <Select
              label="Country"
              options={["Egypt", "Saudi Arabia", "United Arab Emirates"]}
            />
            <div>
              <span className="block text-sm text-brand">Phone number</span>
              <span className="mt-1.5 flex gap-2">
                <select
                  aria-label="Country code"
                  className="w-20 rounded-lg border border-line bg-white px-2 py-3 text-sm"
                >
                  <option>+20</option>
                  <option>+966</option>
                  <option>+971</option>
                </select>
                <input
                  required
                  aria-label="Phone number"
                  aria-invalid={Boolean(errs.phone)}
                  inputMode="numeric"
                  placeholder="100 123 4567"
                  value={v.phone}
                  onChange={set("phone")}
                  className={`w-full rounded-lg border bg-white px-3 py-3 text-sm ${errs.phone ? "border-red-500" : "border-line"}`}
                />
              </span>
              {errs.phone && (
                <span
                  role="alert"
                  className="mt-1 block text-xs font-medium text-red-700"
                >
                  ⚠ {errs.phone}
                </span>
              )}
            </div>
            <p className="flex gap-2 rounded-lg border border-line bg-[#f3f8fb] p-3 text-xs text-muted">
              <ShieldCheck size={15} className="shrink-0 text-brand" />
              Your details stay private and help personalize your recovery
              space.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
          <p className="text-xs text-muted">
            Already have an account?{" "}
            <Link to="/login" className="font-semibold text-brand">
              Log in
            </Link>
          </p>
          <div className="flex gap-3">
            <Link to="/signup" className={ghost}>
              ← Back
            </Link>
            <button className={primary}>Continue →</button>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export function Security() {
  const [pw, setPw] = useState("");
  const [again, setAgain] = useState("");
  const rules = [
    ["At least 8 characters", /.{8}/],
    ["One uppercase letter (A-Z)", /[A-Z]/],
    ["One lowercase letter (a-z)", /[a-z]/],
    ["One number (0-9)", /\d/],
    ["One special character (!@#$%)", /[^A-Za-z0-9]/],
  ];
  const score = rules.filter(([, r]) => r.test(pw)).length;
  const ok = score === 5 && pw === again;
  return (
    <Layout
      noteIcon={Lock}
      wide
      step={2}
      image="squat"
      title="Secure your account"
      sub="Create your login details to protect your personal rehabilitation space."
      to="/signup/verify"
      noteTitle="Private on-device movement tracking"
      note="Camera tracking runs locally on your device. Video is never saved or uploaded."
    >
      <div className={`${card} space-y-5`}>
        <div className="grid gap-5 sm:grid-cols-[1fr_220px]">
          <div className="space-y-4">
            <Field label="Email address" type="email" />
            <PasswordField
              label="Password"
              value={pw}
              onChange={(e) => setPw(e.target.value)}
            />
            <Strength score={score} />
            <PasswordField
              label="Confirm password"
              value={again}
              onChange={(e) => setAgain(e.target.value)}
            />
          </div>
          <div className="space-y-3 rounded-xl border border-line bg-[#f3f8fb] p-4 text-xs">
            <p className="flex items-center gap-2 font-semibold text-brand">
              <ShieldCheck size={15} />
              Password requirements
            </p>
            <ul className="space-y-1.5">
              {rules.map(([t, r]) => (
                <li
                  key={t}
                  className={r.test(pw) ? "text-green-700" : "text-muted"}
                >
                  ✓ {t}
                </li>
              ))}
            </ul>
            <p className="flex gap-2 border-t border-line pt-3 text-muted">
              <Lock size={14} className="mt-0.5 shrink-0" />
              Your account credentials and session records are encrypted for
              your safety.
            </p>
          </div>
        </div>
        <div className="flex justify-between border-t border-line pt-4">
          <Link to="/signup/profile" className={ghost}>
            ← Back
          </Link>
          <button disabled={!ok} className={`${primary} disabled:opacity-50`}>
            Create account →
          </button>
        </div>
      </div>
    </Layout>
  );
}

function CodeStep({
  step,
  flow,
  back,
  to,
  title,
  sub,
  image,
  noteTitle,
  note,
  email,
}) {
  const [code, setCode] = useState("");
  const [err, setErr] = useState("");
  const [left, again] = useResend();
  const submit = () => {
    if (code !== "123456") {
      setErr(
        "That code is wrong or expired. Check it and try again, or request a new one.",
      );
      return false;
    }
    setErr("");
  };
  return (
    <Layout
      submit={submit}
      noteIcon={Play}
      flow={flow}
      step={step}
      image={image}
      title={title}
      sub={sub}
      to={to}
      noteTitle={noteTitle}
      note={note}
    >
      <div className={`${card} space-y-4 text-center`}>
        <p className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-xs text-brand">
          <Mail size={13} />
          {email}
        </p>
        <p className="rounded-lg bg-tint p-3 text-xs text-brand">
          Prototype mode: no email is sent. Use code <b>123456</b>.
        </p>
        <Field
          id="code"
          label="6-digit code"
          maxLength={6}
          inputMode="numeric"
          autoComplete="one-time-code"
          value={code}
          onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
          error={err}
        />
        <Resend
          left={left}
          again={() => {
            again();
            setErr("");
          }}
        />
        <div className="flex items-center justify-between gap-3 border-t border-line pt-4">
          <Link to={back[0]} className="text-sm font-semibold text-brand">
            {back[1]}
          </Link>
          <button className={primary}>Verify & continue →</button>
        </div>
      </div>
    </Layout>
  );
}

export const Verify = () => (
  <CodeStep
    step={3}
    image="lunge"
    title="Verify your email"
    sub="We sent a 6-digit verification code to your email address."
    to="/signup/review"
    back={["/signup/security", "← Change email address"]}
    email={PATIENT.email}
    noteTitle="Ready for your first session"
    note="Once verified, you can browse packages and start your guided home exercises right away."
  />
);

// The same mock patient the rest of the demo shows, so the review screen matches the account page.
const info = [
  ["Full name", PATIENT.fullName],
  ["Date of birth", PATIENT.dateOfBirth],
  ["Gender", PATIENT.gender],
  ["Country", PATIENT.country],
  ["Phone number", PATIENT.phone],
];
const Block = ({ title, to, rows, Icon }) => (
  <div className={card}>
    <h2 className="flex items-center justify-between border-b border-line pb-3 text-lg font-semibold text-brand">
      <span className="flex items-center gap-3">
        <span className="grid size-9 place-items-center rounded-full bg-tint">
          <Icon size={16} />
        </span>
        {title}
      </span>
      <Link to={to} className="flex items-center gap-1.5 text-sm">
        <Pencil size={14} />
        Edit
      </Link>
    </h2>
    <dl className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt className="text-xs text-muted">{k}</dt>
          <dd className="text-sm font-semibold text-brand">{v}</dd>
        </div>
      ))}
    </dl>
  </div>
);

// TODO(backend): POST /auth/register/complete. The account is created only after the Terms and Privacy Policy are accepted.
export function Review() {
  const [ok, setOk] = useState(false);
  return (
    <Layout
      step={4}
      title="Everything looks good?"
      sub="Review your information before creating your Harktak account."
      to="/signup/ready"
    >
      <p className="rounded-lg bg-green-100 p-3 text-center text-xs font-semibold text-green-700">
        Email verified successfully
      </p>
      <Block
        Icon={User}
        title="Personal information"
        to="/signup/profile"
        rows={info}
      />
      <Block
        Icon={Mail}
        title="Account information"
        to="/signup/security"
        rows={[["Email address", PATIENT.email]]}
      />
      <label className="flex gap-2 text-sm text-muted">
        <input
          type="checkbox"
          checked={ok}
          onChange={(e) => setOk(e.target.checked)}
        />
        I agree to the Terms of Service and Privacy Policy.
      </label>
      {!ok && (
        <p className="text-xs text-muted">
          Accept the Terms and Privacy Policy to create your account.
        </p>
      )}
      <div className="flex justify-between gap-3 border-t border-line pt-4">
        <Link to="/signup/verify" className={ghost}>
          ← Back
        </Link>
        <button disabled={!ok} className={`${primary} disabled:opacity-50`}>
          Create my account →
        </button>
      </div>
    </Layout>
  );
}

export const Ready = () => (
  <Layout step={5} to="/dashboard">
    <div className={`${card} text-center`}>
      <p className="mx-auto grid size-16 place-items-center rounded-full bg-tint text-brand">
        <CheckCircle2 size={32} />
      </p>
      <h1 className="mt-4 text-[28px] font-bold text-brand">
        Your account is ready!
      </h1>
      <p className="my-3 text-sm text-muted">
        Welcome to Harktak, {PATIENT.firstName}. Your journey toward better movement
        starts here.
      </p>
      <button className={primary}>Continue to Harktak →</button>
      <p className="mt-4 text-xs text-muted">
        Your account has been created successfully.
      </p>
    </div>
  </Layout>
);

const reset = ["Request code", "Check inbox", "New password", "Complete"];
const Done = ({ title, text, button }) => (
  <div className={`${card} text-center`}>
    <p className="mx-auto grid size-16 place-items-center rounded-full bg-tint text-brand">
      <ShieldCheck size={32} />
    </p>
    <h1 className="mt-4 text-[28px] font-bold text-brand">{title}</h1>
    <p className="my-3 text-sm text-muted">{text}</p>
    <button className={primary}>{button} →</button>
  </div>
);

export const Forgot = () => (
  <Layout
    noteIcon={Mail}
    flow={reset}
    step={1}
    image="login"
    title="Forgot your password?"
    sub="Enter your registered email address and we will send a code to help you get back into your account."
    to="/check-inbox"
    noteTitle="Encrypted recovery"
    note="We verify your identity with a time-limited 6-digit code before any password change."
  >
    <div className={`${card} space-y-4`}>
      <Field
        label="Email address"
        type="email"
        placeholder={PATIENT.email}
      />
      <button className={`${primary} w-full`}>Send verification code →</button>
      <Link
        to="/login"
        className="block border-t border-line pt-4 text-sm font-semibold text-brand"
      >
        ← Back to log in
      </Link>
    </div>
  </Layout>
);

export const Inbox = () => (
  <CodeStep
    flow={reset}
    step={2}
    title="Verify your email"
    sub="We sent a 6-digit verification code to your email address."
    to="/new-password"
    back={["/forgot-password", "← Change email address"]}
    email={PATIENT.email}
  />
);

export function NewPassword() {
  const [pw, setPw] = useState("");
  const [again, setAgain] = useState("");
  const [show, setShow] = useState(false);
  const rules = [
    ["At least 8 characters", /.{8}/],
    ["One uppercase letter (A-Z)", /[A-Z]/],
    ["One lowercase letter (a-z)", /[a-z]/],
    ["One number (0-9)", /\d/],
    ["One special character (!@#$%)", /[^A-Za-z0-9]/],
  ];
  const score = rules.filter(([, r]) => r.test(pw)).length;
  return (
    <Layout
      flow={reset}
      step={3}
      title="Create a new password"
      sub="Choose a strong password to keep your Harktak account safe."
      to="/reset-success"
    >
      <p className="rounded-lg bg-green-100 p-3 text-center text-xs font-semibold text-green-700">
        Email verified successfully
      </p>
      <div className={`${card} space-y-4`}>
        <Field
          label="New password"
          type={show ? "text" : "password"}
          value={pw}
          onChange={(e) => setPw(e.target.value)}
        />
        <div className="h-1 rounded-full bg-line">
          <div
            className="h-full rounded-full bg-brand"
            style={{ width: `${score * 20}%` }}
          />
        </div>
        <Field
          label="Confirm new password"
          type={show ? "text" : "password"}
          value={again}
          onChange={(e) => setAgain(e.target.value)}
        />
        <button
          type="button"
          onClick={() => setShow(!show)}
          className="text-xs text-muted"
        >
          {show ? "Hide" : "Show"} passwords
        </button>
        <ul className="grid gap-1 rounded-xl border border-line bg-[#f3f8fb] p-4 text-xs sm:grid-cols-2">
          {rules.map(([t, r]) => (
            <li
              key={t}
              className={r.test(pw) ? "text-green-700" : "text-muted"}
            >
              ✓ {t}
            </li>
          ))}
        </ul>
        <div className="flex justify-end border-t border-line pt-4">
          <button
            disabled={score < 5 || pw !== again}
            className={`${primary} disabled:opacity-50`}
          >
            Reset password
          </button>
        </div>
      </div>
    </Layout>
  );
}

export const ResetDone = () => (
  <Layout flow={reset} step={4} to="/login">
    <Done
      title="Password reset successfully!"
      text="Your password has been updated. You can now log in using your new password."
      button="Back to log in"
    />
  </Layout>
);

export function Follow() {
  const [mode, setMode] = useState("doctor");
  return (
    <Layout
      image="lunge"
      title="Welcome to Harktak"
      sub="How will you follow your exercises?"
      to="/signup"
      noteTitle="Guided home recovery, built around your comfort"
      note="Follow clear physical therapy exercises from home with calm, real-time movement guidance."
    >
      <div className={`${card} space-y-3`}>
        {[
          ["self", "By myself", "Self-paced guided sessions at home."],
          [
            "doctor",
            "With my doctor's advice",
            "Following a specialist's recovery plan.",
          ],
        ].map(([v, t, d]) => (
          <label
            key={v}
            className={`flex items-center gap-4 rounded-2xl border p-5 ${mode === v ? "border-sky bg-tint" : "border-line"}`}
          >
            <input
              type="radio"
              name="mode"
              checked={mode === v}
              onChange={() => setMode(v)}
            />
            <span className="font-semibold text-brand">
              {t}
              <span className="block text-sm font-normal text-muted">{d}</span>
            </span>
          </label>
        ))}
        <div className="flex gap-3">
          <Link to="/" className={ghost}>
            ← Back
          </Link>
          <button className={`${primary} flex-1`}>Continue</button>
        </div>
        <p className="border-t border-line pt-4 text-center text-sm text-muted">
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-brand">
            Sign in
          </Link>
        </p>
      </div>
    </Layout>
  );
}
