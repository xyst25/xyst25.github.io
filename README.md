# Roadbook Portfolio

A motorcycle rally roadbook-themed portfolio website for Vedant Trivedi, built with React + Vite, plain CSS, and GSAP ScrollTrigger.

## Design Concept

"The Roadbook" - Scrolling is riding a route, each section is a numbered waypoint. Feels like a printed field document that came alive.

## Visual System

- **Colors**: Paper `#EDE8DC`, Ink `#161616`, Signal Orange `#FF4F00`
- **Fonts**: Barlow Condensed (headings), IBM Plex Sans (body), IBM Plex Mono (labels)
- **Layout**: Asymmetric, ruled lines, table-like rows, large waypoint numbers, left-aligned text

## Features

1. **Route Line** - SVG path draws itself down the page as you scroll
2. **Fixed Odometer** - Shows scroll progress & current waypoint; click to open section navigation
3. **Hero Split-Flap** - Name slides in once like a split-flap board (no looping)
4. **Resume Builder Demo** - Working mini app: type name/role, switch templates, live preview
5. **RiderPro Simulated Demo** - SVG map with moving rider dots, filterable POIs (fuel/food/stay)
6. **Skills Gear List** - Select a skill to highlight projects that used it
7. **Stamped Checkpoints** - Internships & education stamp in on scroll

## Tech Stack

- React 18 + Vite
- Plain CSS with CSS Variables
- GSAP 3 + ScrollTrigger
- No UI kits, no Tailwind

## Accessibility

- Mobile-first (works from 360px)
- Respects `prefers-reduced-motion`
- Keyboard accessible with visible focus states
- Good contrast ratios
- Animates only transform, opacity, and SVG strokes

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── main.jsx              # Entry point
├── App.jsx               # Main app component
├── App.css               # Global styles & imports
├── index.css             # Design system & base styles
└── components/
    ├── Hero/             # Split-flap hero
    ├── RouteLine/        # SVG route progress line
    ├── Odometer/         # Fixed navigation odometer
    ├── About/            # Profile section
    ├── ResumeBuilder/    # Live resume editor demo
    ├── RiderPro/         # Simulated map demo
    ├── Skills/           # Gear list with project linking
    ├── Checkpoints/      # Stamped timeline
    └── Footer/           # Contact & finish
```

## Content Source

All content is factual per the provided specification:
- Name: Vedant Trivedi
- Title: AI-Assisted Front-End Developer
- Location: Gandhinagar, Gujarat
- Email: vedant2250@gmail.com
- Education: B.Tech IT, Indus University (class of 2027)
- Projects: AI-Assisted Resume Builder, RiderPro
- Internships: Dharmakit Networks (Dec 2025), Uptake Infotech (Jun 2025)
- Certification: Complete Python Bootcamp, Udemy (May 2024)