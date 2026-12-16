# Rehab Motion (front-end)

Patient site for a home-rehabilitation web app: the patient follows guided exercises in front of the camera, the app counts repetitions and builds a report.
This repository is **front-end only**. All data is mock data and all "back-end" behavior is simulated. Search the code for `TODO(backend)` to find every place that needs a real API.

## Run

```bash
npm install
npm run assets   # downloads the images exported from Figma (their links expire after 7 days: run this once, keep public/assets)
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

Stack: React 18, Vite, Tailwind CSS 4, React Router 6, lucide-react (icons).
The photos for the auth pages (`login.png`, `squat.png`, `lunge.png`) are already included in `public/assets`. If you want sharper versions, export them again from Figma at 2x and replace the files with the same names.

## Folder map

| Path | What it holds |
|---|---|
| `src/main.jsx` | All routes |
| `src/Home.jsx`, `src/components/*` | Public Home page sections, Navbar, Footer |
| `src/Auth.jsx` | Login, registration steps, password reset (shared `Layout`, validation helpers) |
| `src/Pages.jsx` | Dashboard, Exercise library, Exercise details, Camera preparation (+ shared `Page` wrapper) |
| `src/Session.jsx` | Live session screen |
| `src/Reports.jsx` | Session summary, My Reports, Share report |
| `src/Subscribe.jsx` | Plans, Your information, Payment, Success, My subscription |
| `src/Account.jsx`, `src/Help.jsx` | Account page, Help & Support |
| `src/data/plans.js` | Plans (price, features): the single place to change plan data |

## Routes

| Route | Screen |
|---|---|
| `/` | Public Home |
| `/how-you-follow` | Welcome: how will you follow your exercises |
| `/signup`, `/signup/profile`, `/signup/security`, `/signup/verify`, `/signup/review`, `/signup/ready` | Registration (5 steps) |
| `/login`, `/forgot-password`, `/check-inbox`, `/new-password`, `/reset-success` | Login and password reset |
| `/dashboard` | Patient home |
| `/exercises`, `/exercise-details`, `/camera-preparation`, `/session` | Exercise journey |
| `/session-summary`, `/reports`, `/share-report` | Reports |
| `/subscription`, `/your-information`, `/payment`, `/subscription-success`, `/my-subscription` | Plans and payment (`?plan=Trial\|Basic\|Standard\|Premium`) |
| `/account`, `/help` | Account and help |

## Demo behavior (what is simulated)

- **Login:** an email containing `suspended` shows the suspended-account message; a bad email or a password under 8 characters shows the single general error.
- **Registration:** `used@example.com` is treated as already taken. Age must be 13+, phone 7 to 12 digits, Terms must be accepted. Email code is always `123456`; a new code can be requested after 30 seconds.
- **Plans:** the 7-day trial skips payment. Paid plans go through the (demo) payment form. Never send card data to our own server: use the payment provider's hosted page.
- **Camera / live session:** the camera preview and the body outline are static images. Accuracy, repetitions, sets and the timer are mock values.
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
| Reports | list, details, comparison with earlier sessions, PDF export (Premium) |
| Support | contact support (currently a `mailto:` link) |

## Known gaps / decisions

- The AR language toggle is visual only (no Arabic version is planned).
- Home page pricing in the Figma file is still in USD while the app screens use EGP; the Home page follows the Figma.
- Admin and Owner sites from the UI brief are not part of this project.
- Camera permission (`getUserMedia`), the connection-lost state and real loading/error states are not implemented.
