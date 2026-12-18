# VaultofCodes Homepage

## Overview
VaultofCodes is a premium technology learning and software company homepage focused on modern edtech, product engineering, internships, workshops, and SaaS innovation. The site is designed as a polished startup-style landing page with strong visual hierarchy, interactive sections, data-driven cards, and responsive behavior across desktop, tablet, and mobile devices.

## Features
- Premium hero section with animated background and glassmorphism UI
- Sticky responsive navbar with mobile menu and section anchors
- What We Do section with two major business pillars: edtech and software/SaaS
- Featured Programs grid with reusable, maintainable card components
- Software and SaaS ecosystem showcase for VaultVerify, VaultCareer, VaultHire, and VaultLabs
- Why VaultofCodes benefit section
- Animated statistics counter section
- How It Works journey layout for discover → learn → build → launch
- Community/testimonial region with learner feedback and performance stats
- Final CTA section and complete company footer
- Framer Motion-based scroll reveals and hover animations
- Reduced-motion support and responsive layout QA

## Tech Stack
- React
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React

## Project Structure
```text
src/
├── components/
│   ├── AnimatedBackground.jsx
│   ├── Community.jsx
│   ├── Cta.jsx
│   ├── Footer.jsx
│   ├── Hero.jsx
│   ├── HowItWorks.jsx
│   ├── MagneticButton.jsx
│   ├── Navbar.jsx
│   ├── ProductCard.jsx
│   ├── ProgramCard.jsx
│   ├── Programs.jsx
│   ├── SectionHeading.jsx
│   ├── Software.jsx
│   ├── Statistics.jsx
│   ├── TestimonialCard.jsx
│   ├── WhatWeDo.jsx
│   └── WhyVaultofCodes.jsx
├── data/
│   ├── products.js
│   ├── programs.js
│   └── testimonials.js
├── hooks/
│   ├── useMousePosition.js
│   └── useScrollAnimation.js
├── App.jsx
├── index.css
├── main.jsx
└──
```

## Installation
```bash
npm install
```

## Running Locally
```bash
npm run dev
```

## Build
```bash
npm run build
```

## Libraries Used
- React: powers the interactive UI and component architecture.
- Vite: provides a fast local development workflow and production bundling.
- Tailwind CSS: enables a consistent design system with utility-first styling.
- Framer Motion: adds scroll-based and hover-based animations without heavy complexity.
- Lucide React: provides clean, modern icons for sections and UI elements.

## Animations / Components
Major interactive pieces include:
- AnimatedBackground for mouse-following glow and layered gradients
- MagneticButton for CTA hover motion and pointer-responsive movement
- ProgramCard and ProductCard for elevated hover states and card glow
- useScrollAnimation for reveal-on-scroll behavior
- Statistics for viewport-triggered counters
- Navbar for mobile menu animation and active-section tracking

## Responsive Design
The homepage is built to support desktop, tablet, and mobile breakpoints including common widths such as 375px, 390px, 414px, 768px, 1280px, 1440px, and 1920px. Layouts adapt by stacking sections appropriately, improving touch targets, and keeping motion lightweight on smaller screens.

## Screenshots
Add screenshots in a `screenshots/` folder locally to preview the final UI:

```bash
mkdir screenshots
```
Then save images like:
- `screenshots/desktop-home.png`
- `screenshots/mobile-home.png`

## Future Improvements
- Add a full multi-page program catalog
- Add a CMS or backend integration for dynamic course data
- Create a live login or onboarding flow
- Expand the SaaS ecosystem with dedicated product pages
- Add A/B testing and analytics hooks for marketing campaigns
