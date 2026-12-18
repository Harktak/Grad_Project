import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { PATIENT } from "../data/patient";

// TODO(backend): `authed` should come from the auth session (token / user context), not from a prop.
// Links marked authOnly are hidden from logged-out visitors (the public Home page).
const links = [["Home", "/", false], ["Dashboard", "/dashboard", true], ["Exercises", "/exercises", false], ["Reports", "/reports", true], ["Help", "/help", false]];
const pill = "rounded-full border border-line bg-white shadow-soft";

export default function Navbar({ authed = false }) {
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  return (
    <header className="no-print relative z-10 bg-page">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-3 px-4 py-2">
        <Link to="/" className={`${pill} flex items-center gap-3 py-2 pl-3 pr-5`}>
          <span className="grid size-9 place-items-center rounded-full bg-tint"><img src="/assets/logo.svg" alt="" /></span>
          <span className="text-sm font-bold leading-5 text-brand">Harktak
            {!authed && <span className="block text-xs font-medium leading-4 text-muted">Guided home rehab</span>}</span>
        </Link>
        <button className={`${pill} px-4 py-2 text-sm font-semibold text-brand lg:hidden`} aria-expanded={open} aria-controls="primary-navigation" onClick={() => setOpen(!open)}>Menu</button>
        <nav id="primary-navigation" onClick={() => setOpen(false)}
          className={`${open ? "flex" : "hidden"} absolute inset-x-4 top-full flex-col gap-1 rounded-3xl border border-line bg-white p-[7px] shadow-soft lg:static lg:flex lg:flex-row lg:rounded-full`}>
          {links.filter(([, , authOnly]) => authed || !authOnly).map(([label, to]) => (
            <NavLink key={to} to={to} end className={({ isActive }) =>
              `rounded-full px-4 py-1.5 text-sm ${isActive ? "bg-tint font-semibold text-brand" : "font-medium text-muted"}`}>{label}</NavLink>
          ))}
          {!authed && <>
            <Link to="/login" className="px-4 py-1.5 text-sm font-semibold text-brand lg:hidden">Log in</Link>
            <Link to="/how-you-follow" className="px-4 py-1.5 text-sm font-semibold text-brand lg:hidden">Get started</Link></>}
        </nav>
        {authed ? (
          <div className="relative hidden items-center gap-3 lg:flex">
            <button onClick={() => setMenu(!menu)} aria-expanded={menu} aria-controls="account-menu" aria-haspopup="true" className={`${pill} flex items-center gap-2 py-1.5 pl-1.5 pr-4 text-sm font-semibold text-brand`}>
              <span className="grid size-8 place-items-center rounded-full bg-navy text-xs text-white">{PATIENT.initials}</span>Account <ChevronDown size={14} /></button>
            {menu && <div id="account-menu" className={`${pill} absolute right-0 top-full mt-2 w-48 rounded-2xl p-2 text-sm`} onClick={() => setMenu(false)}>
              <Link to="/account" className="block rounded-lg px-3 py-2 text-brand">Account</Link>
              <Link to="/my-subscription" className="block rounded-lg px-3 py-2 text-brand">My Subscription</Link>
              <Link to="/login" className="block rounded-lg px-3 py-2 text-brand">Log out</Link></div>}
          </div>
        ) : (
          <div className="hidden gap-2.5 lg:flex">
            <Link to="/login" className={`${pill} flex h-11 items-center px-5 text-sm font-semibold text-brand`}>Log in</Link>
            <Link to="/how-you-follow" className="flex h-11 items-center rounded-full bg-brand px-6 text-sm font-semibold text-white shadow-soft">Get started</Link>
          </div>
        )}
      </div>
    </header>
  );
}
