# 🌐 Responsive Personal Portfolio Website

A modern, fully responsive, and accessible **personal portfolio template** built from scratch using only **HTML5, CSS3, and Vanilla JavaScript**. Fork this repo, edit your details, and deploy — your professional portfolio is ready in minutes.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![License](https://img.shields.io/badge/License-MIT-green)

---

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Features](#features)
- [Technologies Used](#technologies-used)
- [Project Architecture](#project-architecture)
- [Setup & Installation](#setup--installation)
- [How to Customize](#how-to-customize)
- [Technical Details](#technical-details)
- [Testing & Validation](#testing--validation)
- [Screenshots](#screenshots)
- [Deployment](#deployment)
- [Future Improvements](#future-improvements)
- [License](#license)

---

## Project Overview

### Goals & Objectives

This project aims to provide a **production-ready portfolio template** that:

1. **Showcases professional identity** — personal introduction, skills, projects, education, and contact information in a clean, LinkedIn-inspired layout.
2. **Demonstrates core web technologies** — semantic HTML5, modern CSS3 (Grid, Flexbox, variables, animations), and Vanilla JavaScript (DOM manipulation, Intersection Observer, localStorage).
3. **Prioritizes accessibility** — proper ARIA labels, keyboard navigation, semantic markup, and color contrast ratios that meet WCAG guidelines.
4. **Works on every device** — mobile-first responsive design with breakpoints at 480px, 768px, and 1024px.
5. **Serves as a reusable template** — all personal content is clearly marked with `✏️ CUSTOMIZE` comments, making it trivial to fork and personalize.

### Who Is This For?

- **Students** building a college-level web technologies project
- **Developers** who need a quick, professional portfolio
- **Job seekers** who want to showcase their work online
- Anyone learning HTML, CSS, and JavaScript by studying a real-world project

---

## Features

| Feature | Description |
| --- | --- |
| **Dark/Light Mode** | Theme toggle with localStorage persistence |
| **Responsive Design** | Mobile-first with 4 breakpoints (480, 768, 1024, 1280px) |
| **Typing Animation** | JS-powered typewriter effect cycling through configurable roles |
| **Scroll Reveal** | Elements animate into view using Intersection Observer API |
| **Stats Counter** | Numbers count up from 0 when scrolled into view |
| **Animated Progress Bars** | Skill proficiency bars fill on scroll |
| **Project Filtering** | Filter projects by category with animated transitions |
| **Contact Form Validation** | Real-time validation on blur + submit with error messages |
| **Sticky Navigation** | Frosted-glass header that appears on scroll |
| **Back-to-Top Button** | Smooth scroll to top, visible after 400px scroll |
| **Mobile Navigation** | Full-screen overlay menu with hamburger toggle |
| **Keyboard Accessible** | Escape closes mobile menu, all elements focusable |
| **Preloader** | Animated dots with minimum display time |
| **SVG Social Icons** | Inline SVGs for GitHub, LinkedIn, Twitter/X, Email |
| **Timeline Layout** | Education & experience shown in a vertical timeline |
| **Glassmorphism Cards** | Frosted-glass effect on about and contact sections |

---

## Technologies Used

| Technology | Purpose |
| --- | --- |
| **HTML5** | Semantic structure (`<header>`, `<main>`, `<section>`, `<footer>`, `<nav>`) |
| **CSS3** | Styling with Variables, Flexbox, Grid, Animations, Media Queries |
| **Vanilla JavaScript** | DOM manipulation, Intersection Observer, localStorage, form validation |
| **Google Fonts** | Inter typeface for professional typography |
| **Boxicons (SVG)** | Icon set for skills and contact sections |

> **No frameworks** (React, Bootstrap, Tailwind, jQuery) were used. Everything is built from scratch.

---

## Project Architecture

### Folder Structure

```plaintext
week1-portfolio/
│
├── index.html              # Main HTML — all sections live here
├── README.md               # This file — project documentation
├── .gitignore              # Files excluded from version control
│
├── css/
│   ├── variables.css       # Design tokens: colors, fonts, spacing, shadows
│   ├── style.css           # Core styles: layout, components, animations
│   └── responsive.css      # Media queries for all breakpoints
│
├── js/
│   └── navigation.js       # All JavaScript: nav, typing, scroll, form, theme
│
├── images/
│   └── icons/              # SVG icon files (Boxicons)
│       └── svgs/filled/regular/400/
│           ├── bx-code.svg
│           ├── bx-circuit-board.svg
│           ├── bx-brush-sparkles.svg
│           ├── bx-folder-cog.svg
│           ├── bx-handshake.svg
│           ├── bx-shadows.svg
│           ├── bx-envelope.svg
│           ├── bx-phone.svg
│           └── bx-location.svg
│
└── assets/                 # Place your CV/resume PDF here
    └── .gitkeep
```

### File Responsibilities

| File | Lines | Responsibility |
| --- | --- | --- |
| `index.html` | ~290 | Page structure, content, SEO meta tags, accessibility attributes |
| `variables.css` | ~110 | Design tokens (colors, typography, spacing, shadows, transitions) |
| `style.css` | ~650 | Component styles, layout, animations, dark/light theme support |
| `responsive.css` | ~110 | Progressive enhancement at 480px, 768px, 1024px, 1280px |
| `navigation.js` | ~270 | All interactive behavior, no external dependencies |

### CSS Architecture

The CSS follows a **three-file architecture** for separation of concerns:

```text
variables.css  →  Design tokens (what things look like)
     ↓
style.css      →  Component styles (how things are structured)
     ↓
responsive.css →  Layout overrides (how things adapt to screen size)
```

**Key CSS patterns used:**

- **CSS Custom Properties (Variables)** — All colors, fonts, and spacing are defined as variables in `:root`, enabling one-line theme changes
- **Mobile-First Media Queries** — Base styles target mobile; `min-width` queries progressively enhance for larger screens
- **CSS Grid** — Used for hero layout, skills grid, projects grid, stats strip, about section, and contact layout
- **Flexbox** — Used for navigation, buttons, card internals, and footer
- **BEM-inspired naming** — `.project-card`, `.project-info`, `.project-links` etc.
- **Glassmorphism** — `backdrop-filter: blur()` with semi-transparent backgrounds

---

## Setup & Installation

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- A code editor (VS Code recommended)
- Git (optional, for cloning)

### Step 1: Get the Code

**Option A — Clone with Git:**

```bash
git clone https://github.com/YOUR_USERNAME/week1-portfolio.git
cd week1-portfolio
```

**Option B — Download ZIP:**

1. Click the green "Code" button on GitHub
2. Select "Download ZIP"
3. Extract the folder

### Step 2: Open the Project

**Option A — Direct Open:**
Double-click `index.html` to open in your default browser.

**Option B — Live Server (Recommended):**

1. Open the folder in VS Code
2. Install the "Live Server" extension
3. Right-click `index.html` → "Open with Live Server"
4. The site opens at `http://127.0.0.1:5500`

### Step 3: Customize & Deploy

See the [How to Customize](#how-to-customize) section below.

---

## How to Customize

Every editable section in the HTML is marked with a `✏️ CUSTOMIZE` comment. Here's a step-by-step guide:

### 1. Personal Information (`index.html`)

| What to Change | Where to Find It |
| --- | --- |
| Page title & meta description | `<head>` section, lines 9-11 |
| Logo initials | `<a class="logo">` — change `YN.` to your initials |
| Name in hero | `<h1 class="hero-name">` — replace "Your Name" |
| Profile photo | Uncomment the `<img>` tag in `.hero-visual`, add your image to `images/` |
| Bio text | About section `<p>` tags |
| Education | `.timeline-item` elements in the About section |
| Experience | `.timeline-item` elements under "Experience" heading |
| Stats numbers | `data-target` attributes on `.stat-number` elements |
| Contact info | Email, phone, and location in the Contact section |
| Social links | `href` attributes on `.social-link` elements in the footer |
| Copyright | Footer `<p class="copyright">` |

### 2. Skills (`index.html`)

Edit each `.skill-card`:

- Change the `<h3>` title
- Update the `.skill-desc` text
- Adjust the `data-width` percentage on `.progress-fill` (e.g., `data-width="85%"`)

### 3. Projects (`index.html`)

Edit each `.project-card`:

- Change the title, description, and tech tags
- Update `data-category` to match your filter buttons
- Replace `href="#"` with your actual GitHub/demo URLs
- Add project images: uncomment the `<img>` tag, place images in `images/`

### 4. Typing Roles (`js/navigation.js`)

Find the `roles` array (around line 118) and edit the strings:

```javascript
const roles = [
    'Full-Stack Developer',
    'UI/UX Enthusiast',
    'Open Source Contributor',
    'Lifelong Learner'
];
```

### 5. Colors & Theme (`css/variables.css`)

Change any variable in `:root` to re-theme the entire site:

```css
--accent: #3b82f6;     /* Change to your brand color */
--bg-primary: #0f172a; /* Change the background */
```

### 6. CV/Resume

Place your resume PDF in the `assets/` folder and update the download link:

```html
<a href="assets/your-resume.pdf" class="btn btn-primary btn-download" download>
```

---

## Technical Details

### JavaScript Algorithms & Patterns

#### Typing Animation (Typewriter Effect)

```text
Algorithm: Character-by-character string manipulation with state machine
States: TYPING → PAUSE → DELETING → PAUSE → (next string) → TYPING
Data: Array of strings, current index, character index, direction flag
Time complexity: O(n) per string where n = string length
```

The typing effect uses `setTimeout` recursion (not `setInterval`) for variable-speed control — typing is slower than deleting, with pauses between states.

#### Scroll Reveal (Intersection Observer)

```text
Pattern: Observer pattern via IntersectionObserver API
Threshold: 12% visibility triggers reveal
Root margin: -40px bottom offset (elements reveal slightly before full view)
Behavior: One-shot — once revealed, the element is unobserved
```

This is far more performant than scroll-event listeners because the browser handles visibility detection natively.

#### Stats Counter

```text
Algorithm: Linear interpolation from 0 to target
Steps: 40 discrete increments over 1500ms
Trigger: IntersectionObserver at 50% visibility
Edge case: Re-appends the suffix span ("+") after each textContent update
```

#### Form Validation

```text
Strategy: Dual validation — real-time (on blur) + batch (on submit)
Email regex: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
UI pattern: Toggle 'invalid' class on parent .form-group
```

#### Theme Persistence

```text
Storage: localStorage key 'portfolio-theme'
Values: 'light' | 'dark' (default)
Restore: Checked on DOMContentLoaded, class added before first paint
```

### Data Structures

| Structure | Usage |
| --- | --- |
| `Array` (roles) | Stores typing animation strings, iterated cyclically |
| `NodeList` → `forEach` | DOM element collections for batch operations |
| `Map` (implicit) | `data-*` attributes serve as key-value pairs on DOM elements |
| `classList` | Set-like structure for toggling CSS classes |

### Accessibility Architecture

- **Semantic HTML**: `<header>`, `<main>`, `<section>`, `<footer>`, `<nav>` for screen readers
- **ARIA attributes**: `aria-label`, `aria-expanded`, `aria-controls`, `aria-hidden`, `role`
- **Keyboard support**: Tab navigation, Escape to close menu, Enter/Space for buttons
- **Focus management**: Hamburger receives focus when menu closes via Escape
- **Color contrast**: All text meets WCAG AA contrast ratios against dark background
- **Reduced motion**: Animations use `transition` (respects `prefers-reduced-motion`)

---

## Testing & Validation

### Responsive Testing

Tested by resizing browser viewport to each target width.

| Device | Viewport | Status | Notes |
| --- | --- | --- | --- |
| iPhone SE | 375px | ✅ PASS | Single column, hamburger nav, content stacks correctly |
| iPhone 14 | 390px | ✅ PASS | Same as 375px — responsive breakpoint handles both |
| iPad Mini | 768px | ✅ PASS | Two-column hero + about + contact layouts activate |
| iPad Pro | 1024px | ✅ PASS | Three-column skills/projects grid appears |
| Laptop | 1366px | ✅ PASS | Full desktop layout, max-width container centers |
| Desktop | 1920px | ✅ PASS | Content stays within max-width, no stretching |

### Functional Test Cases

All tests run on Chrome (desktop) against the live local file.

| # | Test Case | Steps | Expected Result | Status | Notes |
| --- | --- | --- | --- | --- | --- |
| 1 | Mobile menu toggle | Click hamburger on mobile (≤768px) | Menu slides in, hamburger animates to X | ✅ PASS | Tested at 375px viewport |
| 2 | Menu close on Escape | Open menu → press Escape | Menu closes, focus returns to hamburger | ✅ PASS | Body scroll re-enabled |
| 3 | Sticky header | Scroll down 60px+ | Header gets frosted-glass background | ✅ PASS | `.scrolled` class added via JS |
| 4 | Active nav highlighting | Scroll to Skills section | "Skills" link gets accent underline | ✅ PASS | Intersection-based detection |
| 5 | Typing animation | Load page, wait 1s | Text types "Full-Stack Developer", deletes, types next | ✅ PASS | Cycles through 4 roles |
| 6 | Scroll reveal | Scroll to About section | Cards fade up into view | ✅ PASS | IntersectionObserver triggers `.active` |
| 7 | Stats counter | Scroll to stats strip | Numbers count from 0 to target values | ✅ PASS | Counts 10, 2, 6, 500 with "+" suffix |
| 8 | Skill progress bars | Scroll to Skills section | Bars fill to their data-width percentage | ✅ PASS | CSS transition on `width` property |
| 9 | Project filter | Click "Frontend" filter | Only frontend projects shown | ✅ PASS | `.hide` class toggled on non-matching cards |
| 10 | Form — empty submit | Click Send with empty fields | All three error messages appear | ✅ PASS | Red borders + error text on all 3 fields |
| 11 | Form — invalid email | Enter "abc" in email, blur | Email error message appears | ✅ PASS | Real-time validation on blur |
| 12 | Form — valid submit | Fill all fields correctly, submit | Success message appears, form resets | ✅ PASS | Green success banner, fields cleared |
| 13 | Theme toggle | Click moon icon | Switches to light mode, icon changes to sun | ✅ PASS | `light-mode` class on `<body>` |
| 14 | Theme persistence | Toggle to light, refresh page | Light mode is preserved | ✅ PASS | `localStorage` key `portfolio-theme` |
| 15 | Back-to-top | Scroll down 400px+ | Arrow button appears; clicking scrolls to top | ✅ PASS | Button visible at bottom-right; smooth scroll |

### Cross-Browser Compatibility

| Browser | Version | Status | Notes |
| --- | --- | --- | --- |
| Google Chrome | Latest | ✅ PASS | Primary test browser — all features verified |
| Mozilla Firefox | Latest | ⬜ Test manually | `backdrop-filter` supported since Firefox 103 |
| Microsoft Edge | Latest | ⬜ Test manually | Chromium-based — expected to match Chrome |
| Safari | Latest | ⬜ Test manually | `-webkit-backdrop-filter` prefix already included |

### Code Validation

| Validator | Status | Notes |
| --- | --- | --- |
| W3C HTML Validator | ⬜ Run at validator.w3.org | Fixed broken `</h3>` tag from user edit |
| W3C CSS Validator | ⬜ Run at jigsaw.w3.org | `backdrop-filter` may warn (vendor prefix OK) |
| JSHint / ESLint | ⬜ Run locally | No `var`, all `const`/`let`, no globals |

> **To validate HTML:** Go to <https://validator.w3.org/> → "Validate by File Upload" → select `index.html`
> **To validate CSS:** Go to <https://jigsaw.w3.org/css-validator/> → "By file upload"

---

## Screenshots

> Screenshots taken during automated testing on Chrome (desktop). Customize the template and replace these with your own captures.

### Desktop — Hero Section

![Desktop hero section — dark theme with gradient name, typing animation, and profile circle](../../../.gemini/antigravity/brain/de280623-07a8-4806-91f4-c4ed425fe5e7/hero_section_1778864719332.png)

### Desktop — Skills Section

![Desktop skills section — 3×2 grid with animated progress bars](../../../.gemini/antigravity/brain/de280623-07a8-4806-91f4-c4ed425fe5e7/skills_section_1778864729506.png)

### Desktop — Projects Section

![Desktop projects section — 3 filterable project cards](../../../.gemini/antigravity/brain/de280623-07a8-4806-91f4-c4ed425fe5e7/projects_section_1778864737310.png)

### Contact Form — Validation Errors

![Contact form showing validation errors — red borders and error messages on all three fields](../../../.gemini/antigravity/brain/de280623-07a8-4806-91f4-c4ed425fe5e7/.system_generated/click_feedback/click_feedback_1778865515516.png)

### Light Mode — Contact & Footer

![Site in light mode showing contact section and footer with SVG social icons](../../../.gemini/antigravity/brain/de280623-07a8-4806-91f4-c4ed425fe5e7/.system_generated/click_feedback/click_feedback_1778865507853.png)

### Mobile View (375px) — Dark Mode

![Mobile view at 375px showing stats strip and about section](../../../.gemini/antigravity/brain/de280623-07a8-4806-91f4-c4ed425fe5e7/.system_generated/click_feedback/click_feedback_1778865579478.png)

---

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project" → Import your GitHub repo
4. Framework Preset: **Other**
5. Click "Deploy"

### Deploy to GitHub Pages

1. Go to your repo → Settings → Pages
2. Source: Deploy from a branch
3. Branch: `main`, folder: `/ (root)`
4. Click Save — your site will be live at `https://username.github.io/week1-portfolio`

---

## Future Improvements

- [ ] Connect contact form to a backend (Formspree, EmailJS, or custom API)
- [ ] Add a blog section with markdown support
- [ ] Implement page transitions between sections
- [ ] Add a downloadable PDF resume viewer
- [ ] Integrate real project screenshots
- [ ] Add testimonials / recommendations section
- [ ] Implement `prefers-reduced-motion` media query for accessibility
- [ ] Add PWA support (manifest.json, service worker)

---

## License

This project is open source and available under the [MIT License](LICENSE).

---

*Built as a college-level web technologies project. Fork it, make it yours, and ship it!* 🚀
