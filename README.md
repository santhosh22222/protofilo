# Santhosh Donthu — Portfolio

Neo-brutalist manga-editorial personal portfolio built with **Next.js (App Router)**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide React**.

## Quick Start

```bash
cd portfolio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Routes

- `/` — Hero, About, Active Projects (6), Interactive Tech Stack (3 tabs), Core Commitments & CTA
- `/projects` — Full alternating Project Archives with highlights and live/GitHub links
- `/about` — Profile, Experience, Education, Certification, Skills & Tenlly banner
- `/contact` — Email with one-click copy, phone, Tenlly banner, LinkedIn & GitHub

## Customizing Your Photo & Resume

- **Profile Photo**: Replace `public/images/hero-emblem.jpg` (or drop in `public/images/portrait.jpg` and update `src/components/EditorialFrame.tsx`).
- **Resume PDF**: Replace `public/Santhosh_Donthu_Resume.pdf` (copied from `Santhosh_Donthu_Resume_v2.pdf`).
- **Content & Links**: All text, projects, skills, experience, and links live in `src/data/portfolio.ts`.
