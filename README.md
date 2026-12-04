# Celestin Munyaneza: Portfolio

React 19 + TypeScript + Vite + Tailwind CSS v4.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist
npm run preview    # preview the production build
```

Requires Node.js 20.19+ or 22.12+.

## What's inside

- **Dark / light mode** with the sun/moon button, remembered between visits (follows the system setting the first time).
- **Interactive particle network** in the background: particles drift, connect to each other and to your cursor, move away from it, and a click on an empty area releases a small burst. It respects "reduce motion".
- **Header photo**: your picture sits next to your name in the top bar. The home section shows an animated terminal and technology chips (React, TypeScript, Node.js, Python, MongoDB, Docker, Kubernetes, Linux).
- **Quick search** (press `Ctrl K` / `Cmd K`): jump to a section, switch theme, download the CV, open GitHub or LinkedIn, copy the email.
- **Experience**: animated counters (trainees trained, developers mentored, projects built, certificates), a timeline, education and a certificates grid (AI, Kubernetes, Linux, Responsive Web Design and more).
- **Projects** with technology filters, plus live **GitHub** data: latest repositories, language share and contribution calendar.
- **Contact form**: works out of the box by opening the visitor's e-mail app; add EmailJS keys to send directly.
- Scroll progress bar, active-section highlighting, mobile menu, SEO tags.

## Edit your content: `src/data.ts`

Everything (name, links, roles, numbers, experience, certificates, skills, projects) is in this one file.
Lines marked `// EDIT` are placeholders you must replace with your real information:

- `stats`: trainees trained (now 300+), developers mentored, projects built.
- `certificates`: titles, issuers, years and optional `url`.
- `experience` periods, `education` university name.
- The demo links of two projects.

## Optional: send messages with EmailJS

Copy `.env.example` to `.env` and fill in `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID` and `VITE_EMAILJS_PUBLIC_KEY`.
The template should use the fields `user_name`, `user_email`, `subject` and `message`.

## Deploy

Push to GitHub and import the repository in Vercel (framework: Vite, build `npm run build`, output `dist`).
