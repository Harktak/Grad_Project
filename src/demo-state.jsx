// Demo state shared between screens: the subscription the visitor just chose and the session that was
// just finished. It lives in memory only, so a page refresh starts the demo again from zero.
// Nothing here is sent anywhere and nothing pretends to be a saved account.
// TODO(backend): read the subscription from GET /me/subscription and post a finished session to POST /sessions.
import { createContext, useContext, useMemo, useState } from "react";

const DemoContext = createContext(null);

const format = (d) => d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

export function DemoProvider({ children }) {
  const [subscription, setSubscription] = useState(null);
  const [lastSession, setLastSession] = useState(null);

  const value = useMemo(() => ({
    subscription,
    subscribe: (plan) => {
      const start = new Date();
      const next = new Date(start);
      if (plan === "Trial") next.setDate(next.getDate() + 7);
      else next.setMonth(next.getMonth() + 1);
      setSubscription({ plan, status: "Active", startDate: format(start), nextDate: format(next) });
    },
    cancelSubscription: () => setSubscription((s) => (s ? { ...s, status: "Cancelled", nextDate: null } : s)),
    lastSession,
    setLastSession,
  }), [subscription, lastSession]);

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

export const useDemo = () => useContext(DemoContext);
