# Asad Sharif — Personal Portfolio

A professional, modern portfolio for **Asad Sharif — AI/ML Developer | Deep Learning Enthusiast | Full-Stack Developer**, with an integrated AI chatbot.

- **Dark futuristic theme** by default, with a light/dark toggle, gradients, glow and glassmorphism
- **Hero** with animated gradient/particle background, profile placeholder, View My Projects / Contact Me buttons, GitHub / LinkedIn / email / WhatsApp links
- **About**, **Skills** (5 categories, no invented proficiency levels), **Projects** (category filters + detail modal), **Experience & Education timeline** (honest "To be completed" placeholders), **Contact form** (validation + spam honeypot, real success/error handling), **Resume download**
- **AI chatbot** (floating, bottom-right): specific, detailed answers from a portfolio knowledge base. It calls a server-side LLM when a key is configured, and uses a detailed knowledge-base fallback otherwise. No suggestion chips. No API key ever appears in frontend code.
- Sticky nav, scroll progress, back-to-top, mobile menu, SEO metadata, custom favicon, responsive on desktop / tablet / mobile

## Tech stack

Next.js 14 (App Router, TypeScript), React 18, Tailwind CSS, Lucide icons. No database is required — contact messages are stored in `data/messages.json` locally (see the note in "Contact form" below).

## Project structure

```
asad-sharif-portfolio/
├── .env.example            # API key template — copy to .env.local, never commit keys
├── .gitignore
├── next.config.js
├── package.json
├── postcss.config.js
├── README.md
├── tailwind.config.js
├── tsconfig.json
├── vercel.json
├── public/
│   └── favicon.svg
└── src/
    ├── app/
    │   ├── globals.css
    │   ├── layout.tsx        # SEO metadata, favicon
    │   ├── page.tsx          # composes all sections
    │   └── api/
    │       ├── chat/route.ts     # POST /api/chat — LLM (server key) or fallback
    │       ├── contact/route.ts  # POST /api/contact — validation + honeypot + store
    │       └── resume/route.ts   # GET /api/resume — downloads a resume text file
    ├── components/
    │   ├── Navbar.tsx  Hero.tsx  About.tsx  Skills.tsx
    │   ├── Projects.tsx  Timeline.tsx  Contact.tsx
    │   ├── Footer.tsx  Chatbot.tsx
    └── lib/
        └── portfolio.ts    # ★ EDIT THIS FILE to update profile, skills,
                            #   projects, timeline — the site AND chatbot use it
```

## Run locally

Requirements: **Node.js 18 or newer** and npm.

```bash
cd asad-sharif-portfolio
npm install
npm run dev
```

Open <http://localhost:3000>. The chatbot works immediately in fallback mode (detailed answers from `src/lib/portfolio.ts`).

To check the production build:

```bash
npm run build
npm start
```

## Configure the AI chatbot (optional, recommended)

The chatbot answers from `src/lib/portfolio.ts` either way. Adding a key makes its answers more natural and conversational; it still may only answer from the portfolio data, and it never invents qualifications, projects or experience.

1. Copy the example file:
   ```bash
   cp .env.example .env.local
   ```
2. Add **one** key to `.env.local`:
   - **Gemini (free)** — get a key at <https://aistudio.google.com/app/apikey> and set `GEMINI_API_KEY=...`
   - **OpenAI** — get a key at <https://platform.openai.com/api-keys> and set `OPENAI_API_KEY=...` (used only if no Gemini key is set)
3. Restart `npm run dev`.

`.env.local` is in `.gitignore` — never commit it, and never paste a key into any frontend file.

## Edit your content

Edit **`src/lib/portfolio.ts`** only:

- `profile` — name, headline, bio, WhatsApp, email, GitHub, LinkedIn
- `skillCategories` — add/remove skills by category
- `projects` — add a project with `title`, `category`, `description`, `features`, `technologies`; set `sample: false` for real projects and add a real demo/GitHub link in the Projects component
- `timeline` — replace the "To be completed" placeholders with real education, jobs and certifications **only when they are real**

To replace the profile-photo placeholder, edit `src/components/Hero.tsx` (the initials block) and put your photo in `public/`.

## Deploy to GitHub + Vercel

### 1. Create the GitHub repository

1. Go to <https://github.com/new> (signed in as Asad — GitHub: <https://github.com/asadsharif6424-blip>).
2. Repository name: `asad-sharif-portfolio` (or any name you like).
3. Leave it **Public**, do **not** tick "Add a README" (this project already has one).
4. Click **Create repository**.

### 2. Push this code

From the project folder:

```bash
git init
git add .
git commit -m "Asad Sharif personal portfolio"
git branch -M main
git remote add origin https://github.com/asadsharif6424-blip/asad-sharif-portfolio.git
git push -u origin main
```

(If your repository name differs, use that name in the remote URL. GitHub will ask you to sign in — use a personal access token as the password if it asks for one.)

### 3. Import it in Vercel

1. Go to <https://vercel.com/new> and sign in (use **Continue with GitHub**).
2. Click **Import** next to `asad-sharif-portfolio`.
3. Framework Preset should already say **Next.js**. Leave the build settings as they are.
4. **Environment Variables (optional but recommended):** add `GEMINI_API_KEY` (or `OPENAI_API_KEY`) with your key, for **Production**. This is how the live chatbot gets live AI — the key stays on Vercel's servers and is never in the frontend.
5. Click **Deploy**. Vercel gives you a live URL like `https://asad-sharif-portfolio.vercel.app`.

Every time you push a change to GitHub (`git add .`, `git commit`, `git push`), Vercel redeploys automatically.

### 4. Connect a custom domain (optional)

1. Buy a domain from any registrar (for example Namecheap or GoDaddy).
2. In Vercel: open your project → **Settings → Domains** → add your domain.
3. Vercel shows you the DNS records to add. At your registrar, add the `A` record (or `CNAME` for a `www` subdomain) exactly as Vercel shows it.
4. Wait for DNS to propagate (usually minutes, sometimes up to 24 hours), then your site is live at your own domain, with free HTTPS from Vercel.

## Contact form — production note

`/api/contact` validates every field, rejects honeypot spam, and only reports success after the message is stored. Locally it stores messages in `data/messages.json`. On Vercel (serverless) that file is ephemeral, so for production either:

- read messages from Vercel's function logs, or
- connect a real email/database service (for example Resend, Formspree, or a database) in `src/app/api/contact/route.ts` — the validation and error handling stay the same.

Never show a success message when submission has failed — this code does not.

## Honesty rules built into this project

- Sample projects are labelled **Sample** on every card and in the detail modal.
- No proficiency levels are claimed for skills.
- Education, jobs and certifications are "To be completed" placeholders until real details are added.
- The chatbot is instructed (and its fallback is written) to say when something is not in the portfolio, instead of inventing it.

## Contact

- WhatsApp: +92314642478 — <https://wa.me/92314642478>
- Email: asadsharif184@gmail.com
- GitHub: <https://github.com/asadsharif6424-blip>
- LinkedIn: <https://www.linkedin.com/in/asad-sharif-1ab150409>
