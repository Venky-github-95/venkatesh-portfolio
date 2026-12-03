# Venkatesh M — Full Stack Web Developer Portfolio

A production-ready personal portfolio for **Venkatesh M**, built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**, configured for **static export** and **GitHub Pages** hosting.

## Tech Stack

- **Framework:** Next.js (Static Export `output: "export"`)
- **Language:** TypeScript
- **UI & Styling:** React, Tailwind CSS, Glassmorphism & FinTech dark theme
- **Motion & Icons:** Framer Motion, Lucide React
- **Deployment:** GitHub Actions → GitHub Pages

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Resume Setup

Place your resume PDF at:

```text
public/Venkatesh_M_Web_Developer_Resume.pdf
```

The **Download Resume** button automatically serves this file once present.

## Static Production Build

```bash
npm run build
```

Static assets are generated in the `out/` directory, configured with `basePath: "/venkatesh-portfolio"` for repository-based GitHub Pages hosting.

## GitHub Pages Deployment

1. Create a repository named `venkatesh-portfolio` under `https://github.com/Venky-github-95`.
2. Push this project to the `main` branch.
3. In your GitHub repository settings, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` builds the static export and publishes it to:

```text
https://venky-github-95.github.io/venkatesh-portfolio/
```
