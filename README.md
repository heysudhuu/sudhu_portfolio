# Sudhanshu Yadav — Aspiring SQA Engineer Portfolio

A modern, responsive personal portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Lucide React**, and **shadcn/ui** structure — opening with the **`AnimatorTitlePreloader`** (`21st.dev/@kedhareswer`).

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Append `?intro=1` to replay the preloader intro at any time, or click **Replay Intro** in the footer.

## Where to Edit Your Content

All portfolio data lives in typed modules under `src/data/` — no need to touch UI components:

- `src/data/profile.ts` — Name, bio, education (**6.2 CGPA**), contact links, rotating phrases, resume path.
- `src/data/skills.ts` — Core technical skills vs. separated SQA learning topics.
- `src/data/sqaJourney.ts` — Editable Manual & Automation roadmap (`"learning" | "practicing" | "completed"`).
- `src/data/projects.ts` — Curated real repositories from `github.com/heysudhuu`.
- `src/data/testingLab.ts` — Honest placeholder slots for future QA reports and test suites.
- `src/data/certifications.ts` — All **35 unique** verified credentials from LinkedIn.
- `src/data/achievements.ts` — Future Tech 2024 Top 3 achievement & future honors.

## Adding Your Resume PDF

Place your updated SQA-focused resume (with matching **6.2 CGPA**) at:

```text
public/resume.pdf
```

All **Resume** / **View Resume** buttons already point to `/resume.pdf`.

## Connecting a Real Contact Form Backend (Optional)

The Contact form intentionally uses a working **`mailto:` fallback** (no fake backend). To connect a real form service later:

- **Formspree:** Replace `handleSubmit` in `src/components/Contact.tsx` with a `POST` request to your Formspree endpoint.
- **Resend / Supabase:** Add an API route at `src/app/api/contact/route.ts` and configure environment variables in `.env.local` and your host (e.g., Vercel).

## Domain & SEO Configuration

Set your final canonical domain via `NEXT_PUBLIC_SITE_URL` (defaults to `https://sudhu.info`):

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```
