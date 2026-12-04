<div align="center">

<img src="public/logo.svg" alt="HB logo" width="72" height="72" />

# Hasan Al Banna — Portfolio

**Flutter & Web Developer** · Mobile apps · Web apps · Cloud & servers

A fast, responsive and SEO-ready personal portfolio built with Next.js, React and Tailwind CSS.

<br />

[![Live Site](https://img.shields.io/badge/Live%20Site-hasanalbannadev.github.io-1668E3?style=for-the-badge&logo=googlechrome&logoColor=white)](https://hasanalbannadev.github.io)
[![Deploy](https://img.shields.io/github/actions/workflow/status/hasanalbannadev/hasanalbannadev.github.io/nextjs.yml?branch=main&style=for-the-badge&logo=githubactions&logoColor=white&label=Deploy)](https://github.com/hasanalbannadev/hasanalbannadev.github.io/actions/workflows/nextjs.yml)
[![Website](https://img.shields.io/website?url=https%3A%2F%2Fhasanalbannadev.github.io&style=for-the-badge&label=Website&up_message=online&down_message=offline)](https://hasanalbannadev.github.io)

![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-%E2%89%A5%2020.9-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Static%20Export-222222?style=for-the-badge&logo=githubpages&logoColor=white)

![Last commit](https://img.shields.io/github/last-commit/hasanalbannadev/hasanalbannadev.github.io?style=for-the-badge&logo=git&logoColor=white)
![Stars](https://img.shields.io/github/stars/hasanalbannadev/hasanalbannadev.github.io?style=for-the-badge&logo=github)
![Forks](https://img.shields.io/github/forks/hasanalbannadev/hasanalbannadev.github.io?style=for-the-badge&logo=github)

<br />

[Live Site](https://hasanalbannadev.github.io) ·
[Preview](#preview) ·
[Features](#features) ·
[Tech Stack](#tech-stack) ·
[Featured Work](#featured-work) ·
[Getting Started](#getting-started) ·
[Customization](#customization) ·
[Deployment](#deployment) ·
[Contact](#contact)

</div>

---

## Overview

This repository contains the source code of my personal portfolio, **[hasanalbannadev.github.io](https://hasanalbannadev.github.io)**. It presents my skills, projects, experience and education in a clean, fast single-page layout that works equally well on phones, tablets and desktops.

The site is exported as plain static files, so it needs no server and costs nothing to host. All of its content lives in one data file, which means updating a project, a skill or a link never requires touching a component.

## Preview

<p align="center">
  <img src="docs/screenshots/desktop-home.png" alt="Home section on desktop" width="100%" />
</p>

<table>
  <tr>
    <td width="68%" valign="top">
      <img src="docs/screenshots/desktop-projects.png" alt="Projects section on desktop" width="100%" />
    </td>
    <td width="32%" valign="top" align="center">
      <img src="docs/screenshots/mobile-home.png" alt="Home section on mobile" width="100%" />
    </td>
  </tr>
  <tr>
    <td align="center"><sub>Projects showcase (desktop)</sub></td>
    <td align="center"><sub>Home (mobile)</sub></td>
  </tr>
</table>

## Features

- **Responsive by design** — a mobile-first layout that adapts cleanly from small phones to wide desktop screens.
- **Focused hero** — name, role, short introduction, social links and a one-click CV download above the fold.
- **Project showcase** — projects grouped into Flutter, Web and Cloud, with tech tags, GitHub links and "View All" expanders.
- **Skills overview** — core tools up front, with an expandable list of additional technologies.
- **Experience and education** — a compact timeline of roles and academic background, with a CV download button.
- **Easy contact** — email, phone and location details in the contact section, plus GitHub, LinkedIn, X, Facebook, Instagram, Telegram and WhatsApp links in the hero and footer.
- **SEO ready** — Open Graph and Twitter cards, JSON-LD `Person` schema, `sitemap.xml`, `robots.txt` and search engine verification.
- **Static export** — pre-rendered HTML, CSS and JavaScript that deploys anywhere.
- **Data-driven content** — profile, skills, projects, experience and education are edited in a single file.
- **Automated deployment** — every push to `main` builds the site and publishes it with GitHub Actions.

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org) (App Router, static export) |
| UI library | [React 19](https://react.dev) |
| Styling | [Tailwind CSS 4](https://tailwindcss.com) via `@tailwindcss/postcss` |
| Language | JavaScript (JSX) |
| Typography | [Inter](https://fonts.google.com/specimen/Inter) from Google Fonts |
| CI/CD | GitHub Actions |
| Hosting | GitHub Pages |

## Featured Work

Real projects across mobile, web and infrastructure. Select a card to open its repository.

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="https://github.com/hasanalbannadev/task_manager_app"><img src="docs/screenshots/projects/task-manager.jpg" alt="Task Manager App screenshot" width="100%" /></a>
      <br />
      <b>Task Manager App</b><br />
      <sub><b>Flutter</b> · Dart · REST API · JWT</sub>
      <p>JWT sign-in, OTP password recovery, a status dashboard and full task CRUD on a REST API.</p>
    </td>
    <td width="50%" valign="top">
      <a href="https://github.com/hasanalbannadev/calorie_tracker"><img src="docs/screenshots/projects/calorie-tracker.jpg" alt="Calorie Tracker App screenshot" width="100%" /></a>
      <br />
      <b>Calorie Tracker App</b><br />
      <sub><b>Flutter</b> · Riverpod · Clean Architecture</sub>
      <p>Daily calorie summary with validated food entry, built with Riverpod and Clean Architecture.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://github.com/hasanalbannadev/chakri_Info"><img src="docs/screenshots/projects/chakri-info.jpg" alt="Chakri Info screenshot" width="100%" /></a>
      <br />
      <b>Chakri Info</b><br />
      <sub><b>Flutter</b> · Firebase · Firestore</sub>
      <p>Job circular listings by category, job search and a preparation section for previous questions.</p>
    </td>
    <td width="50%" valign="top">
      <a href="https://github.com/hasanalbannadev/holy_quran"><img src="docs/screenshots/projects/holy-quran.jpg" alt="Holy Quran &amp; Islamic Suite screenshot" width="100%" /></a>
      <br />
      <b>Holy Quran &amp; Islamic Suite</b><br />
      <sub><b>Flutter</b> · Provider · just_audio · Adhan</sub>
      <p>Offline-first Quran with multi-language translations, prayer times, a digital tasbih and reciter selection.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://github.com/hasanalbannadev/mirror"><img src="docs/screenshots/projects/mirror.jpg" alt="Smart Mirror screenshot" width="100%" /></a>
      <br />
      <b>Smart Mirror</b><br />
      <sub><b>Flutter</b> · Camera · Gal · SharePlus</sub>
      <p>Live camera mirror with zoom, studio lighting modes, timers and an in-app gallery.</p>
    </td>
    <td width="50%" valign="top">
      <a href="https://github.com/hasanalbannadev/akhi_admin_panel"><img src="docs/screenshots/projects/akhi-admin.jpg" alt="Akhi Lifestyle Admin Panel screenshot" width="100%" /></a>
      <br />
      <b>Akhi Lifestyle Admin Panel</b><br />
      <sub><b>Web</b> · Next.js · React · FastAPI</sub>
      <p>E-commerce admin for products, orders, payments, customers, reports and staff roles.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://github.com/hasanalbannadev/visitors_hadir"><img src="docs/screenshots/projects/hadir-visitors.jpg" alt="Hadir Visitors screenshot" width="100%" /></a>
      <br />
      <b>Hadir Visitors</b><br />
      <sub><b>Web</b> · Next.js · TypeScript · Tailwind CSS</sub>
      <p>Bilingual English and Arabic business website with SEO and automated CI/CD deployment.</p>
    </td>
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
├── docs/screenshots/              # Images used in this README (site and project thumbnails)
├── public/
│   ├── cv/                        # CV file used by the "Download CV" buttons
│   ├── images/                    # Profile photo and project screenshots
│   ├── logo.svg
│   └── robots.txt
├── src/
│   ├── app/
│   │   ├── layout.jsx             # Global layout, SEO metadata and JSON-LD
│   │   ├── page.jsx               # Page composition
│   │   ├── sitemap.js             # sitemap.xml generation
│   │   └── globals.css            # Tailwind setup, colors and fonts
│   ├── components/                # Navbar, Hero, About, Skills, Projects,
│   │                              # Experience, Contact, Footer, Icons, Ui
│   └── data/
│       └── portfolio.js           # All content: profile, skills, projects, experience
├── next.config.mjs                # Static export configuration
├── postcss.config.mjs
└── package.json
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org) **20.9 or newer** (the current LTS release is recommended)
- npm (included with Node.js)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/hasanalbannadev/hasanalbannadev.github.io.git
cd hasanalbannadev.github.io

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the site. Changes you make are reflected instantly.

### Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server with hot reload |
| `npm run build` | Create the production build and export static files to `out/` |

### Preview the production build

```bash
npm run build
npx serve out
```

## Customization

### Update the content

Everything shown on the site comes from [`src/data/portfolio.js`](src/data/portfolio.js):

| Export | Controls |
| --- | --- |
| `profile` | Name, role, introduction, contact details, photo, CV and social links |
| `skills` | Skill cards and their icons |
| `projects` | Project cards in the showcase |
| `experience` and `education` | Timeline entries |

### Replace the photo and CV

1. Put your image in `public/images/` and set `profile.photo` to its path.
2. Replace `public/cv/Hasan_Al_Banna_CV.pdf` with your own file. If you use a different file name, update `profile.cv` and `profile.cvFileName`.

### Add a project

Copy a block into the `projects` array in `src/data/portfolio.js`:

```js
{
  category: "flutter",            // "flutter" | "web" | "cloud"
  title: "My New App",
  badge: "Flutter App",
  description: "A short description of what the app does.",
  tech: ["Flutter", "Dart"],
  image: "/images/my-new-app.png",
  demo: "https://example.com",    // optional
  github: "https://github.com/your-username/your-repo",
}
```

Cards beyond a group's `limit` are collapsed behind the "View All" button. For `cloud` projects, an optional `features: [...]` list appears in the "Key Features" panel.

### Change colors and fonts

Theme colors and fonts are defined in `src/app/globals.css`.

## Deployment

The site is deployed automatically to **GitHub Pages**.

1. Push your changes to the `main` branch.
2. The workflow in [`.github/workflows/nextjs.yml`](.github/workflows/nextjs.yml) installs dependencies, builds the static site and publishes the `out/` folder.
3. The result goes live at [hasanalbannadev.github.io](https://hasanalbannadev.github.io) within a minute or two.

**One-time setup:** in the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.

## Contact

I am open to Flutter and web development roles, freelance work and collaborations. Feel free to reach out.

[![Email](https://img.shields.io/badge/Email-albannamdhasan48%40gmail.com-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:albannamdhasan48@gmail.com)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Hasan%20Al%20Banna-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/md-hasan-al-banna-632302233/)
[![GitHub](https://img.shields.io/badge/GitHub-hasanalbannadev-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/hasanalbannadev)
[![X](https://img.shields.io/badge/X-%40md__al__Banna-000000?style=for-the-badge&logo=x&logoColor=white)](https://x.com/md_al_Banna)

## License

Copyright © 2026 Hasan Al Banna. All rights reserved.

The source code is published for reference. Please do not reuse the personal content, photo or CV without permission.

<div align="center">

<sub>Designed and built by <a href="https://github.com/hasanalbannadev">Hasan Al Banna</a></sub>

<a href="#readme">Back to top</a>

</div>
