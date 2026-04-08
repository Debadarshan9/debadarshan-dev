# Debadarshan Maharana — Portfolio

A modern, performance-first developer portfolio built with React + Vite + Framer Motion.

**Live Demo:** https://debadarshan-dev.vercel.app

---

## 📁 Folder Structure

```
portfolio/
├── public/
│   ├── favicon.svg
│   └── resume.pdf              ← ⚠️ ADD YOUR RESUME HERE
│
├── src/
│   ├── components/
│   │   ├── Navbar/
│   │   │   └── Navbar.jsx      ← Fixed nav, dark mode toggle, mobile menu
│   │   ├── Hero/
│   │   │   └── Hero.jsx        ← Typed animation, floating code, CTA buttons
│   │   ├── About/
│   │   │   └── About.jsx       ← Bio, trait cards
│   │   ├── Skills/
│   │   │   └── Skills.jsx      ← Animated skill bars, tech tag cloud
│   │   ├── Projects/
│   │   │   └── Projects.jsx    ← Featured RapidAML card + other projects
│   │   ├── Experience/
│   │   │   └── Experience.jsx  ← Timeline with roles & education
│   │   ├── Contact/
│   │   │   └── Contact.jsx     ← React Hook Form + social links
│   │   └── Footer/
│   │       └── Footer.jsx      ← Footer with scroll-to-top
│   │
│   ├── context/
│   │   └── ThemeContext.jsx    ← Dark/light mode context + localStorage
│   │
│   ├── hooks/
│   │   └── useScrollAnimation.js  ← Reusable framer-motion scroll hook
│   │
│   ├── App.jsx                 ← Root component + scroll progress bar
│   ├── main.jsx                ← React 18 entry point
│   └── index.css               ← Tailwind + global CSS variables + utilities
│
├── index.html                  ← SEO meta tags, Open Graph, Google Fonts
├── vite.config.js              ← Vite + manual chunk splitting
├── tailwind.config.js          ← Custom design tokens (fonts, colors, keyframes)
├── postcss.config.js
├── vercel.json                 ← Vercel deploy config + security headers
├── .gitignore
├── .eslintrc.cjs
└── package.json
```

---

## 🚀 Quick Start (Local Development)

### Prerequisites
- Node.js 18+ 
- npm or pnpm

### Steps

```bash
# 1. Clone the repo
git clone https://github.com/debadarshan9/debadarshan-dev.git

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev

# 4. Open in browser
# → http://localhost:5173
```

---

## 🏗️ Build for Production

```bash
npm run build
# Output goes to /dist directory

# Preview the production build locally
npm run preview
```

---

## 🌐 Deploy to Vercel (Recommended)

### Option A — Vercel CLI (Fastest)

```bash
# Install Vercel CLI globally
npm install -g vercel

# Deploy from project root
vercel

# Follow the prompts:
# ✔ Set up and deploy → Y
# ✔ Which scope → your account
# ✔ Link to existing project → N
# ✔ Project name → debadarshan-portfolio
# ✔ Directory → ./
# ✔ Override settings → N

# For production deployment
vercel --prod
```

### Option B — GitHub + Vercel Dashboard (Recommended for auto-deploy)

1. Push this repo to GitHub:
   ```bash
   git init
   git add .
   git commit -m "feat: initial portfolio setup"
   git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
   git push -u origin main
   ```

2. Go to [vercel.com](https://vercel.com) → **Add New Project**

3. Import your GitHub repository

4. Vercel auto-detects Vite — settings should be:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`

5. Click **Deploy** → Your portfolio is live!

6. Every `git push` to `main` auto-deploys 🎉

### Custom Domain (Optional)

In Vercel dashboard → **Settings → Domains** → Add `debadarshan.dev` or similar.

---

## ⚙️ Customization Checklist

Before deploying, update these:

### Personal Info
- [ ] `src/components/Hero/Hero.jsx` — Update GitHub/LinkedIn links
- [ ] `src/components/Contact/Contact.jsx` — Update email & social links
- [ ] `src/components/Experience/Experience.jsx` — Update company details, location
- [ ] `src/components/Projects/Projects.jsx` — Add real GitHub/live links
- [ ] `src/components/Footer/Footer.jsx` — Update links

### Resume
- [ ] Add `resume.pdf` to `/public/` directory (the download button links to `/resume.pdf`)

### Contact Form Backend
The contact form currently simulates submission. Connect a real backend:

**Option 1 — Formspree (Free, No Code)**
```jsx
// In Contact.jsx, replace the onSubmit function:
const onSubmit = async (data) => {
  setFormState('loading');
  const res = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
    method: 'POST',
    body: JSON.stringify(data),
    headers: { 'Content-Type': 'application/json' },
  });
  setFormState(res.ok ? 'success' : 'error');
};
```

**Option 2 — EmailJS (Client-side)**
```bash
npm install @emailjs/browser
```
```jsx
import emailjs from '@emailjs/browser';
// Use emailjs.send() in your onSubmit
```

### SEO
- [ ] `index.html` — Update OG image URL, site URL in meta tags
- [ ] Add `robots.txt` and `sitemap.xml` to `/public/`

---

## 🎨 Design System

| Token | Value | Usage |
|-------|-------|-------|
| Font Display | Syne | Headings, nav, buttons |
| Font Body | DM Sans | Body text |
| Font Mono | JetBrains Mono | Code, tags, labels |
| Accent Cyan | `#22d3ee` (dark) / `#0891b2` (light) | Primary accent |
| Accent Amber | `#fbbf24` (dark) / `#d97706` (light) | Secondary accent |
| Background | `#050709` (dark) / `#f8f6f2` (light) | Page background |

---

## 📦 Tech Stack

| Package | Version | Purpose |
|---------|---------|---------|
| React | 18.2 | UI framework |
| Vite | 5.2 | Build tool |
| Tailwind CSS | 3.4 | Styling |
| Framer Motion | 11 | Animations |
| React Hook Form | 7.51 | Form handling |
| Lucide React | 0.378 | Icons |

---

## 🎯 Recruiter Impact — Tips to Stand Out

### Immediate wins
1. **Add a real resume** — Make `resume.pdf` downloadable and keep it updated
2. **Connect the contact form** — Use Formspree so recruiters can actually reach you
3. **Link real GitHub repos** — Even if private, show repo count/contribution graph
4. **Add a professional headshot** — Add a photo in the About section for human connection

### Content upgrades
5. **Quantify everything** — "Reduced bundle size by 30%" beats "improved performance"
6. **Add 2-3 more projects** — Include a side project with a live URL recruiters can click
7. **Add a testimonial/recommendation** — Even one LinkedIn recommendation screenshot works
8. **Blog/writing section** — Even 2-3 short posts shows depth of knowledge

### Technical signals
9. **Lighthouse score** — Aim for 95+ on Performance, 100 on Accessibility. Add the badge to your GitHub README
10. **Add analytics** — Vercel Analytics (free) shows you who's visiting your portfolio
11. **Open Graph image** — Add a `/public/og-image.png` (1200×630) so LinkedIn/WhatsApp shares look professional

### Distribution
12. **Put the URL everywhere** — GitHub bio, LinkedIn headline, email signature, resume header
13. **Share on LinkedIn** — Post "I just built my portfolio in React + Framer Motion" with 2-3 screenshots
14. **Submit to** — [Hashnode](https://hashnode.com), [Dev.to](https://dev.to), or showcase communities

---

## 📄 License

MIT — Feel free to use as a template for your own portfolio.

---

*Built by Debadarshan Maharana · React.js Developer*
