# Pabitra Swain — Portfolio Website

A modern, dark-themed single-page portfolio website for a Frontend Developer & UI/UX Designer, plus an admin-style dashboard for managing its content. Built with vanilla HTML, CSS, and JavaScript — no frameworks, no build step, just open and go.

![Theme](https://img.shields.io/badge/theme-dark%20%2F%20light-blueviolet)
![Tech](https://img.shields.io/badge/stack-HTML%20%7C%20CSS%20%7C%20JS-yellow)
![License](https://img.shields.io/badge/license-MIT-green)

---

## ✨ Features

### Portfolio (`index.html`)

- **Dark / Light theme toggle** — persisted through a `data-theme` attribute, with a smooth color transition.
- **Animated space background** — a live `<canvas>` starfield, drifting aurora orbs, and a glow that follows the cursor.
- **Hero section** — gradient animated name, typewriter effect cycling through roles, pulsing "available for work" badge, and floating experience card.
- **Scroll reveal animations** — sections, cards, and timeline items fade in with staggered delays via `IntersectionObserver`.
- **Animated skill bars** — progress bars fill from 0% to their target when scrolled into view.
- **Animated counters** — years of experience, projects, and tech stack numbers count up on entry.
- **Filterable project gallery** — filter by *All / Website / UI/UX*, with staggered entrance animations and 3D tilt on hover.
- **Lightbox** — click any project to open a full preview with keyboard (← → Esc) and touch-swipe navigation.
- **Marquee tech strip** — infinite scrolling pills of skills, pauses on hover.
- **Testimonials carousel** — auto-advancing, with pagination dots, arrow controls, and swipe support.
- **Fully responsive** — mobile hamburger nav, single-column layout, and touch-friendly controls under 860px.
- **Accessibility touches** — keyboard-navigable gallery (`tabindex`, `Enter` to open), ARIA labels, and reduced motion respect via `@media (hover: none)`.

### Dashboard (`html/dashboard.html`)

- **Overview** — stat cards, recent projects, recent testimonials, and a skills summary.
- **Analytics** — visitor stats, traffic sources, and top pages.
- **Content management** — manage projects, testimonials, skills & proficiency, technology tags, and the experience/education timeline.
- **Saved locally** — changes are stored in the browser's `localStorage`, so they persist between visits on the same device.

---

## 🗂 Project Structure

```
pabitraswain-main/
├── index.html              # Portfolio home page (entry point)
├── html/
│   └── dashboard.html      # Content dashboard
├── css/
│   ├── style.css           # Portfolio styles
│   └── dashboard.css       # Dashboard styles
├── js/
│   ├── script.js           # Portfolio interactions & animations
│   └── dashboard.js        # Dashboard logic & localStorage state
├── img/                    # Profile photo and project screenshots
│   ├── pabitra-swain.jpg
│   ├── travel-io.jpg
│   ├── banking-app.jpg
│   ├── nature-app-ui.jpg
│   ├── furniture-landing-page.jpg
│   ├── webtech-developer.jpg
│   ├── baby-car-service.jpg
│   ├── freshina.jpg
│   ├── smartshopee.jpg
│   ├── login-portal.jpg
│   └── hitesh-trading-co.jpg
└── README.md
```

---

## 🚀 Getting Started

No installation or build step is needed.

1. Download or clone the project.
2. Open `index.html` in any modern browser.

To preview with a local server (recommended, so all paths behave like on a real host):

```bash
# Python 3
python3 -m http.server 8000

# or Node.js
npx serve .
```

Then visit `http://localhost:8000` for the portfolio and `http://localhost:8000/html/dashboard.html` for the dashboard.

---

## 🛠 Customization

- **Text & sections** — edit the content directly in `index.html` (sections: `#home`, `#about`, `#skills`, `#projects`, `#articles`, `#exp`, `#contact`).
- **Colors & theme** — adjust the CSS variables at the top of `css/style.css`.
- **Projects** — add a new `<figure class="pj">` in the projects gallery, put its screenshot in `img/`, and set `data-c` to `web` or `ui` so the filter picks it up.
- **Profile photo** — replace `img/pabitra-swain.jpg` with your own image (same file name).

---

## 🌐 Deployment

Because it's a static site, it can be hosted anywhere:

- **GitHub Pages** — push to a repository and enable Pages from the repository settings (`index.html` is at the root, so it works out of the box).
- **Netlify / Vercel** — drag and drop the folder or connect the repository; no build command needed.

---

## 📄 License

Released under the MIT License.
