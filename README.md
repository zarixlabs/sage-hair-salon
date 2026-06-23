# Sage Hair | Premium Hair Salon Website

A modern, highly polished, and responsive website for **Sage Hair** — a premium boutique hair and beauty salon based in Longreach, Queensland. 

Designed with rich aesthetics, smooth animations, and premium micro-interactions to create a luxury brand experience.

---

## ✨ Features

- **Luxury Branding & Design System**: Custom curated color palette combining deep sage greens, warm champagne gold, creams, and charcoal, paired with high-end typography (`Cormorant Garamond` and `Outfit`).
- **Dynamic Micro-Interactions**:
  - **Parallax Hero**: Subtle depth effect on the hero background during scrolling.
  - **Floating Particles**: Custom HTML5/CSS particle floating effect over the hero area.
  - **Ripple Buttons**: Material-style click ripples on primary CTA buttons.
  - **Smooth Scrolling**: Clean window scroll animations with dynamic offsets for sticky navigation headers.
  - **Custom Cursor Glow**: Radial light gradient tracing the user's cursor on desktop viewports.
- **Service & Portfolio Filters**: Seamless, instant sorting of salon services and portfolio gallery items without page reloads.
- **Scroll Reveal Animations**: Dynamic staggered entrance animations using the `Intersection Observer API` for blocks, service lists, and cards.
- **Animated Number Counter**: Interactive stats counts (e.g. 50+ services, 100% premium products) that trigger when scrolled into view.
- **Interactive Portfolio Lightbox**: Expandable image modal with keyboard controls (Arrow keys and Escape), navigation buttons, and responsive touch layout.
- **Responsive Layout**: Fluid, mobile-first design with an elegant mobile drawer navigation menu.
- **Interactive Contact Form**: A professional feedback-driven enquiry form with input transitions and responsive success states.

---

## 🛠️ Tech Stack

- **Core**: Semantic HTML5 markup, Vanilla JavaScript (ES6+).
- **Styling**: Vanilla CSS3 (Custom Variables, Flexbox, CSS Grid, custom `@keyframes` animations, transitions, and hardware-accelerated transforms).
- **Typography**: Google Fonts (Cormorant Garamond & Outfit).
- **Icons**: Inline SVG vector graphics for crisp scaling.

---

## 📁 Repository Structure

```text
salon-website/
├── index.html           # Homepage (Overview, philosophly, featured services, contact form)
├── about.html           # About page (Our story, opening hours, interactive map, reviews)
├── team.html            # Meet the team page (Detailed stylist profiles and rating badges)
├── portfolio.html       # Gallery page (Filterable showcase with built-in lightbox)
├── services.html        # Menu page (102 services organized into tabs and prices)
├── style.css            # Main stylesheet (Global design system tokens, typography, layouts)
├── pages.css            # Inner pages stylesheet (Team grids, lightbox modal, schedules)
├── script.js            # Main application logic (Parallax, reveals, filters, counters)
├── logo.png             # Sage Hair official logo
├── hero-bg.png          # High-resolution hero background image
├── salon-interior.png   # Main interior image for about section and fallbacks
├── team-lily.png        # Headshot: Lily (Owner & Senior Stylist)
├── team-jacinta.png     # Headshot: Jacinta (Senior Stylist)
├── team-alec.png        # Headshot: Alec (Senior Emerging Stylist)
├── team-paige.png       # Headshot: Paige (Emerging Stylist)
├── portfolio-*.png      # Showcase images of actual balayage, cuts, and upstyles
└── .gitignore           # File exclusion mapping for Git version control
```

---

## 🚀 Getting Started

### Local Execution

Since this is a client-side static web application, you can run it directly:
1. Clone or download this repository.
2. Open `index.html` in your favorite web browser.

Alternatively, you can run it using a local development server for the best experience (especially for absolute resource paths and iframe references):

**Python 3:**
```bash
python -m http.server 8000
```
Then navigate to `http://localhost:8000`.

**Node.js (http-server):**
```bash
npx http-server -p 8000
```

### Hosting on GitHub Pages

You can host this website completely free using **GitHub Pages**:
1. Push this repository to a public GitHub repository.
2. Go to **Settings** -> **Pages** in your repository dashboard.
3. Under **Build and deployment**, select **Deploy from a branch** and set the source to `main` (or `master`) and folder `/ (root)`.
4. Click **Save**. Your site will be live at `https://<username>.github.io/<repository-name>/` in a few minutes!
