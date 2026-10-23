# Pranav Raut — SDE Portfolio (`rautpranav.dev`)

High-performance, modern Software Development Engineer portfolio for **Pranav Raut**, built with **React 19**, **Vite 6**, **TypeScript**, and **Tailwind CSS v4**, deployed to **Cloudflare Pages / Workers Static Assets**.

---

## ⚡ Highlights

- **Ultra-Fast Edge Loading**: Pure static assets served globally across Cloudflare's 330+ edge locations with 0ms cold starts.
- **Direct Resume Delivery**: `rautpranav.dev/resume.pdf` maps directly to `public/resume.pdf` with native browser PDF streaming.
- **Clean Editorial Aesthetic**: Monospace typography accents, subtle micro-borders, and high-contrast Light/Dark mode.
- **Competitive Programming Hub**: Direct verified links and metrics for LeetCode, Codeforces, HackerRank, and GeeksforGeeks.
- **Flagship Project Showcases**:
  - **Opticals ERP (v5.1)**: Production-grade offline-first ERP (Flutter, Dart, SQLite, Edge AI, integer paise invariant).
  - **Termify**: Published VS Code developer productivity extension.
  - **Vidyotan**: National Technical Symposium portal (`vidyotan.sipnaengg.ac.in`).
  - **AICTE-VAANI**: Official Quantum Technologies national workshop portal (`sipnaengg.ac.in/aicte-vaani`).
  - **Aarogyam**: DIPEX 2025 1st Prize Winner (Healthcare Tech) & IBM Hackathon.
  - **AI Virtual Input System**: DIPEX 2024 1st Prize Winner (Open Innovation, C++, OpenCV).
- **Interactive Spotlight**: `Cmd+K` / `Ctrl+K` keyboard command palette for instant navigation.

---

## 🛠️ Local Development

```bash
# 1. Install dependencies
npm install

# 2. Run local development server
npm run dev

# 3. Build for production (TypeScript + Vite bundle)
npm run build

# 4. Preview production build
npm run preview
```

---

## 📄 Managing Your Resume (`resume.pdf`)

To update your live resume at `rautpranav.dev/resume.pdf`:
1. Drop your updated resume PDF into `public/resume.pdf`.
2. Run `npm run build` and re-deploy.

---

## 🌐 Deploying to Cloudflare

### Method 1: Git Integration via Cloudflare Pages Dashboard (Recommended)
1. Push this repository to GitHub:
   ```bash
   git init
   git add .
   git commit -m "feat: Initial portfolio commit"
   git remote add origin https://github.com/rautpranav13/rautpranav-portfolio.git
   git branch -M main
   git push -u origin main
   ```
2. In the **Cloudflare Dashboard** -> **Workers & Pages** -> **Create application** -> **Pages** -> **Connect to Git**:
   - **Framework preset**: `Vite`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
3. Add your custom domain `rautpranav.dev` in the Custom Domains tab.

### Method 2: Direct CLI Deployment via Wrangler
```bash
# Deploy static dist directory directly to Cloudflare Pages
npx wrangler pages deploy dist --project-name=rautpranav-portfolio
```
