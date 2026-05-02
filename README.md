# 📖 Grimoire Portfolio

If you are amazed by this Portfolio, then I know that Not giving up is your magic. 

![Grimoire Cover](/cover.jpg)

## ✨ Key Features

- **Interactive Grimoire Layout**: A responsive design that functions as a classic two-column book spread on desktop and a vertical scrollable experience on mobile.
- **Anti-Magic Particle System**: An atmospheric background layer of dark particles that float and react to user interaction, powered by `tsparticles`.
- **Immersive Page Transitions**: Seamless, high-fidelity page-turn animations between routes using Framer Motion templates.
- **Multi-Sensory Experience**: Global click and navigation sound effects that reinforce the physical feeling of handling an ancient book.
- **Thematic Typography**: Leverages Google Fonts (Cinzel for headings, Crimson Text for body) to create a classic, mythical reading experience.
- **Photography Lightbox**: A dedicated "Side Quests" page featuring a photography grid with a full-screen, spring-animated lightbox modal.
- **Navigation Hub**: A central index page that mimics a book's table of contents for easy access to different sections.

## 🛠️ Tech Stack

- **Framework**: [Next.js 16 (App Router)](https://nextjs.org/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Particles**: [tsParticles](https://particles.js.org/)
- **Icons**: [Lucide React](https://lucide.dev/) & [React Icons](https://react-icons.github.io/react-icons/)

## 📂 Project Structure

- `src/app/`: Contains the Next.js App Router pages and layout configurations.
  - `(grimoire)/`: A route group containing the main portfolio sections (About, Projects, Quests) with a shared `template.tsx` for consistent page-turn animations.
- `src/components/`: Reusable UI components.
  - `DesktopSpread.tsx`: The primary container for the two-page book layout.
  - `MobilePage.tsx`: Optimized single-page layout for smaller viewports.
  - `AntiMagicParticles.tsx`: The logic and configuration for the particle background.
- `public/`: Static assets including textures, background images, sound effects, and font files.

## 🚀 Getting Started

First, install the dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 🎨 Aesthetic Guidelines

The project follows a strict "Physical Arcane" design system:
- **Primary Colors**: Deep dark tones (`#0B1021`), rusty reds (`#2a0506`), and light gray text (`#D1D5DB`) for high contrast.
- **Typography**: Ornate headers with Cinzel, legible serif body text with Crimson Text.
- **Textures**: Heavy use of fractal noise and gradients to simulate weathered paper and leather.
