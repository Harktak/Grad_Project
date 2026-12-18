# Harktak (front-end)

Patient site for a home-rehabilitation web app: the patient follows guided exercises in front of the camera, the app counts repetitions and builds a report.
This repository is **front-end only**. All data is mock data and all "back-end" behavior is simulated. Search the code for `TODO(backend)` to find every place that needs a real API.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

Stack: React 18, Vite, Tailwind CSS 4, React Router 6, lucide-react (icons).
The images in `public/assets` are exported from Figma and are already in the repository. If you want sharper versions, export them again at 2x and replace the files with the same names.

## Folder map

| Path | What it holds |
|---|---|
| `src/main.jsx` | All routes |
| `src/Home.jsx`, `src/components/*` | Public Home page sections, Navbar, Footer |
| `src/Auth.jsx` | Login, registration steps, password reset (shared `Layout`, validation helpers) |
| `src/Pages.jsx` | Dashboard, Exercise library, Exercise details, Camera preparation (+ shared `Page` wrapper) |
| `src/Session.jsx` | Live session screen |
| `src/Reports.jsx` | Session summary, My Reports, Session report (printable) |
| `src/Subscribe.jsx` | Plans, Your information, Payment, Success, My subscription |
| `src/Account.jsx`, `src/Help.jsx` | Account page, Help & Support |
| `src/data/plans.js` | Plans (price, features): the single place to change plan data. The Home page prices and the payment screens all read it |
| `src/data/exercises.js` | The exercise catalogue: name, body area, targets, steps, benefits, common mistakes |
| `src/data/reports.js` | The five saved session reports |
| `src/data/patient.js` | The one mock patient used by every screen (name, email, date of birth, phone, initials) |
| `src/demo-state.jsx` | In-memory demo state: the chosen subscription and the session just finished |

## Routes

| Route | Screen |
|---|---|
| `/` | Public Home |
| `/how-you-follow` | Welcome: how will you follow your exercises |
| `/signup`, `/signup/profile`, `/signup/security`, `/signup/verify`, `/signup/review`, `/signup/ready` | Registration (5 steps) |
| `/login`, `/forgot-password`, `/check-inbox`, `/new-password`, `/reset-success` | Login and password reset |
| `/dashboard` | Patient home |
| `/exercises` | Exercise library |
| `/exercises/:id` | Exercise details (12 exercises, each with its own page) |
| `/exercises/:id/camera-preparation` | Camera preparation for that exercise |
| `/exercises/:id/session` | Live session for that exercise (`?sets=&reps=` carry the chosen targets) |
| `/session-summary` | Summary of the session just finished |
| `/reports` | My Reports (session log) |
| `/reports/:id` | One saved session report, printable as a PDF |
| `/subscription`, `/your-information`, `/payment`, `/subscription-success`, `/my-subscription` | Plans and payment (`?plan=Trial\|Basic\|Standard\|Premium`) |
| `/account`, `/help` | Account and help |
| `/exercise-details`, `/camera-preparation`, `/session`, `/share-report` | Older links without an exercise or report id; they open the default exercise / the latest report |

## Demo behavior (what is simulated)

- **Login:** an email containing `suspended` shows the suspended-account message; a bad email or a password under 8 characters shows the single general error.
- **Registration:** `used@example.com` is treated as already taken. Age must be 13+, phone 7 to 12 digits, Terms must be accepted. Email code is always `123456`; a new code can be requested after 30 seconds.
- **Plans:** the 7-day trial skips payment. Paid plans go through the (demo) payment form. Never send card data to our own server: use the payment provider's hosted page.
- **Subscription and session state:** the chosen plan and the session just finished are kept in memory (`src/demo-state.jsx`) so the dashboard, My Subscription and the summary reflect them. A page refresh starts the demo again from zero; nothing is stored or sent.
- **Reports:** five mock sessions. Every "vs. previous session" claim is computed from those five rows.
- **Camera / live session:** the camera preview and the body outline are static images. Accuracy, repetitions, sets and the timer are mock values; the timer starts at 00:00.
- **PDF:** "Download PDF" uses the browser's print dialog with a print stylesheet (`src/index.css`): only the report prints, without the navbar, footer or buttons.
- **Reports, account, help answers:** mock data. Help answers (except the first) are placeholder text.

## What the back-end needs to provide

| Area | Needed |
|---|---|
| Auth | register (start, email code, complete), login (suspended state), logout, password reset (email, code, new password), Google/Facebook sign-in |
| Profile | `GET/PATCH /me`, preferences, delete account |
| Exercises | list and details (name, description, target joints, steps, reference video) |
| Plans / subscription | plans (price, weekly sessions, report level, PDF sharing, trial), subscribe, change, cancel, status |
| Payments | create payment with the provider, success and failure with a reason, retry |
| Sessions | save result (repetitions, duration, date; early stop is saved with the reps counted so far) |
| Reports | list, details, comparison with earlier sessions, PDF export (Standard and Premium) |
| Support | contact support (currently a `mailto:` link) |

## Known gaps / decisions

- The app is English only. The visual EN/AR toggle was removed rather than shown as if it worked; an Arabic version with RTL is still to be built.
- Prices are in EGP everywhere, from `src/data/plans.js`. PDF export is included from Standard up, which is what the report screen and the Help page say.
- The Home page tiles show an Elbow category, but the exercise catalogue has no elbow exercise yet. Add one, or drop the tile, when the library gets its final set of exercises.
- Admin and Owner sites from the UI brief are not part of this project.
- Camera permission (`getUserMedia`), the connection-lost state and real loading/error states are not implemented.
