# Personal Developer Portfolio — R. Swathini

A clean, modern, and responsive personal developer portfolio built with **HTML5**, **CSS3**, and **Vanilla JavaScript** for **InternCircle Project 01 (Full Stack Web Development)**.

## Features

- **Responsive Single-Page Layout**: Designed for desktop, tablet, and mobile screens (`360px` to `1280px+`), including a mobile breakpoint below `700px`.
- **Interactive Mobile Navigation**: Accessible hamburger menu with `aria-expanded` state updates, link-click closing, and `Escape` key support.
- **Active Section Highlighting**: Uses `IntersectionObserver` to highlight the currently viewed section in the navigation bar.
- **Structured Portfolio Sections**:
  - **Hero**: Introduction, tagline, and quick links to Projects and Contact.
  - **About**: Academic background (B.E. Computer Science and Engineering, Mount Zion College of Engineering and Technology, Expected Graduation 2028, CGPA 8.2).
  - **Skills**: Primary focus areas (`Java`, `Python`, `HTML & CSS`) and supporting technologies (`JavaScript`, `React`, `Node.js`, `MySQL`, `OpenCV`, `MediaPipe`, `Git / GitHub`).
  - **Projects**: Project cards for `GESTRO`, `PROJECTHUB`, `HOSTELCONNECT`, and `TODO-APP` (with Live Demo link for `TODO-APP`).
  - **Experience & Achievements**: UK Info Tech internship, GESTRO paper presentation, Youth Talk 2025 Regional Prelims Top 20, and JLPT N5 certification.
  - **Contact & Footer**: Direct email, GitHub, and LinkedIn links.
- **Accessibility & Motion Support**: Semantic landmarks, skip link, keyboard focus outlines, sufficient color contrast, and `prefers-reduced-motion` support.

## Technologies Used

- **HTML5** (Semantic markup and accessible ARIA attributes)
- **CSS3** (Custom properties, Flexbox, CSS Grid, and responsive media queries)
- **Vanilla JavaScript** (DOM interaction, mobile navigation toggle, `IntersectionObserver`, dynamic copyright year)

## Project Structure

```text
PERSONAL-PORTFOLIO/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    └── images/
        └── portfolio-emblem.svg
```

## Running Locally

1. Clone or download the project folder (`PERSONAL-PORTFOLIO`).
2. Open `index.html` directly in your browser, or run a lightweight local HTTP server from inside `PERSONAL-PORTFOLIO`:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000` in your browser.

## Deployment Instructions (GitHub Pages)

1. Initialize Git and create the initial commit inside `PERSONAL-PORTFOLIO`:

```bash
git init -b main
git add index.html style.css script.js README.md assets/images/portfolio-emblem.svg
git commit -m "feat: build personal developer portfolio"
```

2. Create a public GitHub repository (for example, `PERSONAL-PORTFOLIO`) and push the `main` branch:

```bash
gh repo create PERSONAL-PORTFOLIO --public --source=. --remote=origin --push
```

3. Enable GitHub Pages from **Settings → Pages → Build and deployment**:
   - Source: **Deploy from a branch**
   - Branch: `main` / `/ (root)`
4. After deployment completes, verify your live portfolio URL at `https://<your-username>.github.io/<repository-name>/`.
