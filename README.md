<<<<<<< HEAD
# EduNova Academy — Website

A responsive 5-page marketing website for a fictional learning institute, built with plain HTML5, CSS3 and vanilla JavaScript (no frameworks, no build step).

## Design direction
- **Palette:** Ink `#0F0A1F`, Violet `#6C3CE9`, Teal `#00D9C0`, Coral `#FF6B4A`, Amber `#FFC84B`, Cream `#FBF8FF`.
- **Type:** Space Grotesk (display), Inter (body), JetBrains Mono (labels/eyebrows) — loaded from Google Fonts.
- **Imagery:** By request, the site favors bold gradient/illustrated graphics over stock photography. The Gallery page uses 12 color-coded, icon-led tiles (with `aria-label` descriptions) instead of photographs, and the hero uses an animated CSS "orbit" graphic rather than a banner image.

## Pages
| Page | File |
|---|---|
| Home | `index.html` |
| About | `about.html` |
| Courses | `courses.html` |
| Gallery | `gallery.html` |
| Contact | `contact.html` |

## Features
- Fully responsive layout (desktop / tablet / mobile) via `css/responsive.css`
- Sticky header with animated hamburger + slide-in mobile menu (`js/script.js`)
- Scroll-reveal animation on cards and sections
- FAQ accordion (Courses page)
- Smooth scrolling for in-page links
- Back-to-top button
- Contact form with live JavaScript validation (name required, valid email, 10-digit numeric phone, course selection, message required) and a success confirmation message
- Google Maps embed (no API key required) on the Contact page
- SEO meta tags (title, description, keywords, viewport) on every page

## Folder structure
```
EduNova/
├── index.html
├── about.html
├── courses.html
├── gallery.html
├── contact.html
├── css/
│   ├── style.css
│   └── responsive.css
├── js/
│   └── script.js
├── images/          (empty — no raster photography used, see note above)
└── README.md
```

## Running locally
No build step needed. Open `index.html` directly in a browser, or serve the folder:
```bash
npx serve .
```

## Deploying
- **GitHub Pages:** push the folder to a repo and enable Pages on the `main` branch.
- **Netlify:** drag-and-drop the `EduNova` folder onto Netlify, or connect the GitHub repo — no build command required.
=======
# edunova
>>>>>>> c7a0bac158822731ae66e4fbbb3ac3aa3dac4f44
