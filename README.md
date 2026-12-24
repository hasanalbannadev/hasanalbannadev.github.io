<div align="center">

<img src="public/logo.svg" alt="HB logo" width="64" height="64" />

# Hasan Al Banna — Portfolio

**Flutter Developer**

A fast, responsive and SEO-ready personal portfolio built with Next.js, React and Tailwind CSS.

[![Live Site](https://img.shields.io/badge/Live%20Site-hasanalbannadev.github.io-1668E3?style=for-the-badge&logo=googlechrome&logoColor=white)](https://hasanalbannadev.github.io)
[![Deploy](https://img.shields.io/github/actions/workflow/status/hasanalbannadev/hasanalbannadev.github.io/nextjs.yml?branch=main&style=for-the-badge&logo=githubactions&logoColor=white&label=Deploy)](https://github.com/hasanalbannadev/hasanalbannadev.github.io/actions/workflows/nextjs.yml)

![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-%E2%89%A5%2020.9-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Static%20Export-222222?style=for-the-badge&logo=githubpages&logoColor=white)

</div>

---

## Overview

This repository contains the source code of my personal portfolio, [hasanalbannadev.github.io](https://hasanalbannadev.github.io). It presents my skills, projects, experience and education in a clean single-page layout that works on phones, tablets and desktops.

The site is exported as static files, so it needs no server. All content lives in one data file, so updating a project, skill or link never requires touching a component.

## Preview

<table>
  <tr>
    <td width="70%" valign="top">
      <img src="docs/screenshots/desktop-home.png" alt="Home section on desktop" width="100%" />
    </td>
    <td width="30%" valign="top" align="center">
      <img src="docs/screenshots/mobile-home.png" alt="Home section on mobile" width="100%" />
    </td>
  </tr>
</table>

## Features

- **Responsive design** — a mobile-first layout that adapts from small phones to wide desktop screens.
- **Project showcase** — projects grouped into Flutter, Web and Cloud, with tech tags and GitHub links.
- **Skills, experience and education** — core tools up front, with an expandable list of additional technologies.
- **CV download** — one-click download from the navigation bar and the experience section.
- **SEO ready** — Open Graph and Twitter cards, JSON-LD `Person` schema, `sitemap.xml` and `robots.txt`.
- **Data-driven content** — profile, skills, projects and experience are edited in a single file.
- **Automated deployment** — every push to `main` is built and published with GitHub Actions.

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org) (App Router, static export) |
| UI | [React 19](https://react.dev) |
| Styling | [Tailwind CSS 4](https://tailwindcss.com) |
| Language | JavaScript (JSX) |
| CI/CD | GitHub Actions |
| Hosting | GitHub Pages |

## Featured Work

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="https://github.com/hasanalbannadev/akhi_lifestyle_android_app"><img src="docs/screenshots/projects/akhi-lifestyle-app.jpg" alt="Akhi Lifestyle App screenshot" width="100%" /></a>
      <br />
      <b>Akhi Lifestyle App</b><br />
      <sub><b>Flutter</b> · Dart · Riverpod · REST API · FastAPI</sub>
      <p>E-commerce shopping app with OTP login, wishlist and cart, coupon checkout, order tracking, live chat and reviews.</p>
    </td>
    <td width="50%" valign="top">
      <a href="https://github.com/hasanalbannadev/task_manager_app"><img src="docs/screenshots/projects/task-manager.jpg" alt="Task Manager App screenshot" width="100%" /></a>
      <br />
      <b>Task Manager App</b><br />
      <sub><b>Flutter</b> · Dart · REST API · JWT</sub>
      <p>JWT sign-in, OTP password recovery, a status dashboard and full task CRUD on a REST API.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://github.com/hasanalbannadev/calorie_tracker"><img src="docs/screenshots/projects/calorie-tracker.jpg" alt="Calorie Tracker App screenshot" width="100%" /></a>
      <br />
      <b>Calorie Tracker App</b><br />
      <sub><b>Flutter</b> · Riverpod · Clean Architecture</sub>
      <p>Daily calorie summary with validated food entry, built with Riverpod and Clean Architecture.</p>
    </td>
    <td width="50%" valign="top">
      <a href="https://github.com/hasanalbannadev/chakri_Info"><img src="docs/screenshots/projects/chakri-info.jpg" alt="Chakri Info screenshot" width="100%" /></a>
      <br />
      <b>Chakri Info</b><br />
      <sub><b>Flutter</b> · Firebase · Firestore</sub>
      <p>Job circular listings by category, job search and a preparation section for previous questions.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://github.com/hasanalbannadev/holy_quran"><img src="docs/screenshots/projects/holy-quran.jpg" alt="Holy Quran &amp; Islamic Suite screenshot" width="100%" /></a>
      <br />
      <b>Holy Quran &amp; Islamic Suite</b><br />
      <sub><b>Flutter</b> · Provider · just_audio · Adhan</sub>
      <p>Offline-first Quran with multi-language translations, prayer times, a digital tasbih and reciter selection.</p>
    </td>
    <td width="50%" valign="top">
      <a href="https://github.com/hasanalbannadev/mirror"><img src="docs/screenshots/projects/mirror.jpg" alt="Smart Mirror screenshot" width="100%" /></a>
      <br />
      <b>Smart Mirror</b><br />
      <sub><b>Flutter</b> · Camera · Gal · SharePlus</sub>
      <p>Live camera mirror with zoom, studio lighting modes, timers and an in-app gallery.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://github.com/hasanalbannadev/akhi_admin_panel"><img src="docs/screenshots/projects/akhi-admin.jpg" alt="Akhi Lifestyle Admin Panel screenshot" width="100%" /></a>
      <br />
      <b>Akhi Lifestyle Admin Panel</b><br />
      <sub><b>Web</b> · Next.js · React · FastAPI</sub>
      <p>E-commerce admin for products, orders, payments, customers, reports and staff roles.</p>
    </td>
    <td width="50%" valign="top">
      <a href="https://github.com/hasanalbannadev/visitors_hadir"><img src="docs/screenshots/projects/hadir-visitors.jpg" alt="Hadir Visitors screenshot" width="100%" /></a>
      <br />
      <b>Hadir Visitors</b><br />
      <sub><b>Web</b> · Next.js · TypeScript · Tailwind CSS</sub>
      <p>Bilingual English and Arabic business website with SEO and automated CI/CD deployment.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/screenshots/projects/cloud-server.jpg" alt="Cloud &amp; Server Management screenshot" width="100%" />
      <br />
      <b>Cloud &amp; Server Management</b><br />
      <sub><b>Cloud</b> · Linux · Nginx · Docker · Cloudflare</sub>
      <p>Domain, hosting, email and FTP servers with secure configuration and backups.</p>
    </td>
  </tr>
</table>

## Project Structure

```text
.
├── .github/workflows/nextjs.yml   # Build and deploy to GitHub Pages
├── docs/screenshots/              # Images used in this README
├── public/                        # Profile photo, project images, CV, logo, robots.txt
├── src/
│   ├── app/                       # layout (SEO), page, sitemap, global styles
│   ├── components/                # Navbar, Hero, About, Skills, Projects, Experience, Contact, Footer
│   └── data/portfolio.js          # All site content
├── next.config.mjs
└── package.json
```

## Getting Started

**Prerequisites:** [Node.js](https://nodejs.org) 20.9 or newer.

```bash
git clone https://github.com/hasanalbannadev/hasanalbannadev.github.io.git
cd hasanalbannadev.github.io
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build the site and export static files to `out/` |

## Customization

All content is defined in [`src/data/portfolio.js`](src/data/portfolio.js).

- **Profile, photo and CV:** edit `profile`. Put the photo in `public/images/` and the CV in `public/cv/`.
- **Skills:** edit `skills`.
- **Experience and education:** edit `experience` and `education`.
- **Projects:** add an object to `projects`:

```js
{
  category: "flutter",            // "flutter" | "web" | "cloud"
  title: "My New App",
  badge: "Flutter App",
  description: "A short description of what the app does.",
  tech: ["Flutter", "Dart"],
  image: "/images/my-new-app.png",
  github: "https://github.com/your-username/your-repo",
}
```

## Deployment

The site is deployed to GitHub Pages automatically. Every push to `main` triggers [`nextjs.yml`](.github/workflows/nextjs.yml), which installs dependencies, builds the site and publishes the `out/` folder.

One-time setup: open **Settings → Pages** and set **Source** to **GitHub Actions**.

## Contact

[![Email](https://img.shields.io/badge/Email-albannamdhasan48%40gmail.com-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:albannamdhasan48@gmail.com)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Hasan%20Al%20Banna-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/md-hasan-al-banna-632302233/)
[![GitHub](https://img.shields.io/badge/GitHub-hasanalbannadev-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/hasanalbannadev)

## License

Copyright © 2026 Hasan Al Banna. All rights reserved.
