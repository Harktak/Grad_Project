import { useState } from "react";
import { Check, Lock, LogOut, Pencil, ArrowRight } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Page } from "./Pages";
import { PATIENT } from "./data/patient";

const card = "rounded-2xl border border-line bg-white p-6 shadow-soft";
const ghost = "inline-flex items-center gap-2 rounded-full border border-brand bg-white px-5 py-2.5 text-sm font-semibold text-brand";
const btn = "rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white";

// TODO(backend): load the profile from GET /me and save with PATCH /me. Values below are mock data.
export default function Account() {
  const go = useNavigate();
  const [edit, setEdit] = useState(false);
  const [p, setP] = useState({ "Full name": PATIENT.fullName, "Email address": PATIENT.email, "Date of birth": PATIENT.dateOfBirthDisplay, Gender: PATIENT.gender, Country: PATIENT.country, "Phone number": PATIENT.phone });
  const [lang, setLang] = useState("English");
  const [saved, setSaved] = useState(false);
  const [del, setDel] = useState(false);
  return (
    <Page support w="max-w-[1376px]">
      <div><p className="mb-4 text-sm text-muted"><Link to="/dashboard">Dashboard</Link> / <b className="text-brand">Account</b></p><h1 className="text-[34px] font-bold text-brand">Account</h1><p className="mt-2 text-slate-600">Manage your personal information and account preferences.</p></div>
      <section className={card}>
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
          <div className="flex items-center gap-4"><span className="grid size-14 place-items-center rounded-2xl bg-navy font-bold text-white">{PATIENT.initials}</span><div><h2 className="text-xl font-bold text-brand">Profile Information</h2><p className="text-sm text-muted">Your personal account details used across Harktak.</p></div></div>
          <button onClick={() => setEdit(!edit)} className={ghost}>{edit ? <><Check size={15} />Save Changes</> : <><Pencil size={15} />Edit Profile</>}</button>
        </div>
        <dl className="mt-5 grid gap-4 md:grid-cols-3">{Object.entries(p).map(([k, v]) => (
          <div key={k} className="rounded-2xl border border-line bg-[#f3f8fb] px-5 py-3"><dt className="text-[10px] font-semibold uppercase tracking-wide text-muted">{k}</dt>
            <dd>{edit ? <input aria-label={k} value={v} onChange={(e) => setP({ ...p, [k]: e.target.value })} className="mt-1 w-full rounded-lg border border-line bg-white px-2 py-1 text-sm font-bold text-brand" /> : <b className="text-sm text-brand">{v}</b>}</dd></div>))}</dl>
      </section>
      <div className="grid gap-6 md:grid-cols-2">
        <section className={`${card} space-y-4`}><div className="border-b border-line pb-4"><h2 className="text-xl font-bold text-brand">Account Preferences</h2><p className="text-sm text-muted">Choose your preferred interface language.</p></div>
          <label className="block text-xs font-semibold text-brand">Language<select value={lang} onChange={(e) => { setLang(e.target.value); setSaved(false); }} className="mt-2 block w-64 rounded-full border border-line bg-white px-5 py-2.5 text-sm font-normal"><option>English</option><option>العربية</option></select></label>
          {/* TODO(i18n): persist the language (PATCH /me/preferences) and switch the app locale + RTL direction. */}
          <button onClick={() => setSaved(true)} className={`${btn} mt-4`}>Save Preferences</button>{saved && <p role="status" className="text-xs text-green-700">Preferences saved (demo).</p>}</section>
        <section className={`${card} space-y-4`}><div className="border-b border-line pb-4"><h2 className="text-xl font-bold text-brand">Account Security</h2><p className="text-sm text-muted">Keep your account protected with a strong password.</p></div>
          <div className="flex items-center justify-between rounded-2xl border border-line bg-[#f3f8fb] px-5 py-3"><p className="text-[10px] font-semibold uppercase text-muted">Password<b className="block text-lg tracking-widest text-brand">••••••••</b></p><span className="rounded-full border border-line bg-tint px-3 py-1 text-xs font-semibold text-brand"><Lock size={12} className="mr-1 inline" />Protected</span></div>
          <Link to="/new-password" className={ghost}>Change Password <ArrowRight size={15} /></Link></section>
      </div>
      <section className={`${card} flex flex-wrap items-center justify-between gap-4`}><div><h2 className="text-xl font-bold text-brand">Account Actions</h2><p className="text-sm text-muted">Sign out of your current session or permanently delete your account.</p></div>
        <div className="flex gap-3"><button onClick={() => go("/login")} className={ghost}><LogOut size={15} />Log Out</button>
          {/* TODO(backend): DELETE /me, then clear the session. */}
          <button onClick={() => (del ? go("/") : setDel(true))} className="rounded-full border border-red-400 bg-white px-5 py-2.5 text-sm font-semibold text-red-700">{del ? "Click again to confirm" : "Delete Account"}</button></div></section>
    </Page>
  );
}
