// Routes for the whole patient site. See README.md for the route table and for what is simulated.
// TODO(backend): protect the app routes (dashboard, exercises, reports, account, subscription...) so they need a logged-in user, and redirect to /login otherwise.
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./Home";
import Session from "./Session";
import * as R from "./Reports";
import Account from "./Account";
import Help from "./Help";
import * as S from "./Subscribe";
import * as P from "./Pages";
import * as A from "./Auth";
import "./index.css";

const Soon = () => <p className="p-20 text-center text-brand">This page is coming next.</p>;

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>
      <Route path="/session-summary" element={<R.SessionSummary />} />
      <Route path="/reports" element={<R.Reports />} />
      <Route path="/share-report" element={<R.ShareReport />} />
      <Route path="/account" element={<Account />} />
      <Route path="/help" element={<Help />} />
      <Route path="/exercise-details" element={<P.ExerciseDetails />} />
      <Route path="/session" element={<Session />} />
      <Route path="/how-you-follow" element={<A.Follow />} />
      <Route path="/subscription" element={<S.Plans />} />
      <Route path="/your-information" element={<S.Info />} />
      <Route path="/payment" element={<S.Payment />} />
      <Route path="/subscription-success" element={<S.Success />} />
      <Route path="/my-subscription" element={<S.MySubscription />} />
      <Route path="/dashboard" element={<P.Dashboard />} />
      <Route path="/exercises" element={<P.Exercises />} />
      <Route path="/camera-preparation" element={<P.CameraPrep />} />
      <Route path="/forgot-password" element={<A.Forgot />} />
      <Route path="/check-inbox" element={<A.Inbox />} />
      <Route path="/new-password" element={<A.NewPassword />} />
      <Route path="/reset-success" element={<A.ResetDone />} />
      <Route path="/login" element={<A.Login />} />
      <Route path="/signup" element={<A.Signup />} />
      <Route path="/signup/profile" element={<A.Profile />} />
      <Route path="/signup/security" element={<A.Security />} />
      <Route path="/signup/verify" element={<A.Verify />} />
      <Route path="/signup/review" element={<A.Review />} />
      <Route path="/signup/ready" element={<A.Ready />} />
      <Route path="/" element={<><Navbar /><Home /></>} />
      <Route path="*" element={<><Navbar /><Soon /></>} />
    </Routes>
  </BrowserRouter>
);
