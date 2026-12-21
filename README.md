# Commit-Y

Personal learning platform by Yusif Sameh — video lectures, assignments,
quizzes and grades for his classroom students.

Front-end only for now (React + JavaScript + Bootstrap, built with Vite).
The backend comes later.

## Run it

```
npm install
npm run dev
```

## What's built so far

Milestone 1 — landing and auth screens:

- `/` — Landing page
- `/signin` — Sign in
- `/signup` — Create account
- `/reset-password` — Reset password
- `/pending-approval` — Waiting on instructor approval

Forms validate on the front-end only; account checking, email sending and
approval connect when the backend is ready.

## Structure

- `src/pages/` — one folder per screen
- `src/components/` — shared pieces (Navbar, Footer, AuthLayout, CodeVisual),
  each with its own CSS module, matching the generate-react-cli template
- `src/index.css` — palette variables (beige / black / lime) and shared styles

Next milestones: student area (courses, lectures, assignments, quizzes,
grades), then the instructor dashboard.
