# Vishal J — Portfolio

A modern, minimal, responsive developer portfolio built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, and **Framer Motion**. Inspired by [yujisatojr/react-portfolio-template](https://yujisatojr.github.io/react-portfolio-template/).

## Features

- **Dark / Light Mode** with persistent theme preference (`localStorage`) and zero-flash initialization.
- **Responsive Single-Page Layout** covering Home, About, Skills, Experience, Projects, Education, and Contact.
- **Custom Project Thumbnails & Detail Modal** with category filtering (`All`, `AI / ML`, `GenAI / NLP`, `Full Stack`).
- **Interactive Contact Form** with client-side validation, optional Formspree integration (`VITE_FORMSPREE_ENDPOINT`), and a graceful pre-filled `mailto:` fallback.
- **Downloadable Resume** (`public/Vishal_J_Resume.pdf`).
- **Optimized Portrait Assets** preserved faithfully and cropped cleanly for Hero and About sections.
- **SEO & Accessibility** including Open Graph/Twitter meta tags, semantic landmarks, skip link, keyboard focus rings, and `prefers-reduced-motion` support.

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 6
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion
- **Icons:** Lucide React

## Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Type-check and build for production
npm run build

# Preview production build locally
npm run preview
```

## Customization Checklist

Update your personal details and placeholder links in [`src/data/portfolio.ts`](./src/data/portfolio.ts):

- [ ] Replace `linkedinUrl` placeholder (`https://www.linkedin.com/in/vishalj-placeholder`) with your actual LinkedIn profile URL.
- [ ] Replace project `githubUrl` placeholders with individual repository URLs (and optional `demoUrl` links).
- [ ] Replace `public/Vishal_J_Resume.pdf` whenever you update your resume.
- [ ] Optional: Set `VITE_FORMSPREE_ENDPOINT` in a local `.env` file (see `.env.example`) or in Vercel Environment Variables to enable direct contact form submissions.

## Environment Variables

See [`.env.example`](./.env.example). Never commit `.env` files or credentials.

| Variable | Required | Description |
| --- | --- | --- |
| `VITE_FORMSPREE_ENDPOINT` | No | Formspree endpoint URL for direct form submission. If unset, the form opens a pre-filled email draft via `mailto:`. |

## Deploy to Vercel

### Option A: Vercel Dashboard (Recommended)
1. Push this repository to GitHub (already linked to `vishalj07/vishalportfolio-`).
2. Go to [vercel.com/new](https://vercel.com/new) and sign in with GitHub.
3. Import **`vishalj07/vishalportfolio-`**.
4. Confirm settings (auto-detected via `vercel.json`):
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. *(Optional)* Add `VITE_FORMSPREE_ENDPOINT` under **Environment Variables**.
6. Click **Deploy**. Every push to `main` will automatically rebuild and redeploy.

### Option B: Vercel CLI
```bash
npm i -g vercel
vercel
vercel --prod
```

## License

Personal portfolio source code for Vishal J.
