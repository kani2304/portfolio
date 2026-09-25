# 📖 MANGA — Interactive Developer Portfolio & Story System (Volume 01)

> **"MANGA × DEVELOPER PORTFOLIO × PERSONAL STORY"**  
> An art-directed, production-grade interactive portfolio built as a serialized digital manga volume documenting the journey of full-stack developer and engineer **Kanishk Giri**.

Designed with **editorial typography**, **screentone textures**, **ink borders**, **tactile shadows**, **chapter story arcs**, **technical battle breakdowns**, **synthesized web audio sound effects**, and **verified credential viewports**.

Built to function both as an authentic personal portfolio and as a **commercial-grade website template ready for distribution on Gumroad**.

---

## ⚡ Live Features & Architectural Highlights

- **Volume 01 Manga Cover**: Authentic tankōbon volume cover layout with registration proofs, Japanese calligraphic typography, and volume metadata.
- **Chapter 01 — Origin**: 6-panel manga journey narrating the progression from foundational curiosity to real-world engineering.
- **Chapter 02 — Quests (Featured Projects)**:
  - `Argument Mentor` (*The Debate Arena*) — Concurrency, idempotent REST APIs, and structured MongoDB modeling.
  - `PredictX` (*The Prediction Arc*) — Cross-platform Flutter predictive maintenance with Firebase Realtime Database telemetry & FCM alerts.
  - `BhaukaalFlix` (*The Recommendation Arc*) — Python/Flask recommendation engine processing 10,000+ items via multi-parameter content filtering.
  - `Diabetes Predictor` (*The Classification Arc*) — Machine learning binary classifier achieving 85% accuracy with explicit educational disclaimer.
- **Deep-Dive Case Study Experience (`<ProjectModal />`)**:
  - Modal structure: Problem → Architectural Hypothesis → Data Flow → The Battle (Challenge & Obstacle) → Engineering Resolution → Verified Results → Repository links.
- **Chapter 03 — Field Experience**:
  - `India Space Lab` (Aerospace & Embedded Systems) — PID tuning for autonomous drone navigation, CanSat Ground Control System telemetry, SimScale FEA simulations.
  - `Banaras Locomotive Works, Indian Railways` (Software & EDP Systems) — Enterprise locomotive software workflows & operational dependency analysis.
  - `IIT (BHU), Varanasi` (Summer Training Program) — Technical research, engineering documentation & 1st Place at Exhibits Utthan 2026.
  - `Remote Contract` (Web Designer & Frontend Developer) — 5+ responsive React & Tailwind production deployments.
- **Chapter 04 — The Arsenal**:
  - Languages, Frontend, Backend & APIs, Databases, AI/ML, Core Engineering, Tools, and Simulation.
  - **Zero fake percentages** (no "React 95%"). Every skill is anchored to real-world architectural context and usage tier.
- **Chapter 05 — Technical Battles**:
  - Dedicated engineering battle breakdowns following `PROBLEM → THINK → BUILD → SOLVE`.
- **Chapter 06 — Victories & Interactive Certificate Lightbox (`<CertificateViewer />`)**:
  - **1st Place at "The Exhibits" UTTHAN, Institute Day 2026, IIT (BHU), Varanasi** for *DORO (Precision Hub)* (Stall No. 65, 29 June 2026).
  - High-resolution modal with pan/zoom inspecting the official uploaded IIT (BHU) Certificate of Excellence.
  - Top 7 Finalist MERN × AI Hackathon, Top 10 Finalist Summer of Codefest'25, Google Arcade Winner, and Accenture Data Analytics Certification.
- **Chapter 07 — The Archive**:
  - Compact showcase of 11+ GitHub repositories directly connected to [https://github.com/kani2304](https://github.com/kani2304).
- **Chapter 08 — Character Profile**:
  - Manga RPG stat card, verified portrait frame, academic history (VIT Bhopal University & Little Flower House), and operational attributes.
- **Chapter 09 — Final Panel**:
  - *"EVERY STORY NEEDS A NEXT CHAPTER. WHAT'S YOURS?"*
  - Instant click-to-copy email, direct `mailto:`, verified LinkedIn, GitHub, LeetCode, and phone channels.
- **Manga Audio Engine (`useSoundEffects`)**:
  - Built-in Web Audio API synthesizer for page rustles, ink clicks, and Hanko stamps (0KB audio files, 100% self-contained). Includes an explicit navbar toggle (`SFX: ON / OFF`) defaulting to silent for respect of user preference.
- **Accessibility & Performance**:
  - Semantic HTML5, full keyboard navigation (Escape to close modals), high-contrast ink-on-paper palette (`#111111` on `#F5F1E8`), zero horizontal overflow, and `prefers-reduced-motion` compliance.

---

## 🛠️ Tech Stack

- **Framework**: [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Bundler**: [Vite 8](https://vite.dev/)
- **Styling**: [Tailwind CSS 3.4](https://tailwindcss.com/) + PostCSS + Autoprefixer
- **Motion & Transitions**: [Framer Motion 13](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/) + Custom High-DPI Manga & Social SVGs
- **Celebration Effects**: [Canvas Confetti](https://www.npmjs.com/package/canvas-confetti)
- **Audio Synthesizer**: Web Audio API (zero external assets)

---

## 🚀 Quick Start

### 1. Installation
```bash
git clone https://github.com/kani2304/portfolio.git
cd portfolio
npm install
```

### 2. Development Mode
Run the local development server with Hot Module Replacement (HMR):
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 3. Production Build
Compile TypeScript and generate an optimized production bundle:
```bash
npm run build
```
The output will be placed in the `dist/` directory.

### 4. Production Preview
Test the production build locally:
```bash
npm run preview
```
Visit [http://localhost:4173](http://localhost:4173).

---

## 📦 Project Architecture

```
d:/portfolio/
├── public/
│   ├── assets/
│   │   ├── kanishk.jpg                  # Verified developer portrait
│   │   ├── iit-bhu-certificate.png      # Official IIT (BHU) Certificate
│   │   └── accenture-certificate.png    # Official Accenture Forage Certificate
├── src/
│   ├── types/
│   │   └── portfolio.ts                 # Strict TypeScript schemas for all data models
│   ├── data/
│   │   └── portfolio.ts                 # 🌟 SINGLE SOURCE OF TRUTH (Gumroad Customization Hub)
│   ├── components/
│   │   ├── manga/
│   │   │   ├── MangaPanel.tsx           # Reusable manga frame with ink borders & shadows
│   │   │   ├── ChapterHeader.tsx        # Volume chapter titles with Japanese kanji & stamps
│   │   │   ├── PanelNumber.tsx          # Authentic manga panel / page badges
│   │   │   ├── SpeechBubble.tsx         # Dialogue & thought bubbles with SVG tails
│   │   │   ├── SoundEffect.tsx          # Onomatopoeia text effects (*CLASH!*, *DON!!*)
│   │   │   └── JapaneseStamp.tsx        # Vermilion ink Hanko seal stamps
│   │   ├── ui/
│   │   │   ├── Navbar.tsx               # Manga chapter navigation & SFX toggle
│   │   │   ├── ProjectModal.tsx         # Detailed Case Study deep dive
│   │   │   ├── CertificateViewer.tsx    # High-resolution credential lightbox
│   │   │   ├── PageIndicator.tsx        # Bottom floating page & scroll tracker
│   │   │   ├── Footer.tsx               # Colophon & template attribution
│   │   │   └── Icons.tsx                # Custom SVG icons (GitHub, LinkedIn, LeetCode)
│   │   └── sections/
│   │       ├── HeroCover.tsx            # Volume 01 Cover
│   │       ├── ChapterOrigin.tsx        # Chapter 01 — Origin Story
│   │       ├── ChapterQuests.tsx        # Chapter 02 — Quests & Arcs
│   │       ├── ChapterExperience.tsx    # Chapter 03 — Field Experience
│   │       ├── TheArsenal.tsx           # Chapter 04 — The Arsenal (Skills)
│   │       ├── BattlesSection.tsx       # Chapter 05 — Technical Battles
│   │       ├── ChapterVictories.tsx     # Chapter 06 — Victories & Achievements
│   │       ├── TheArchive.tsx           # Chapter 07 — GitHub Repository Archive
│   │       ├── CharacterProfile.tsx     # Chapter 08 — Character Profile Card
│   │       └── FinalPanel.tsx           # Chapter 09 — Final Panel & Transmission
│   ├── hooks/
│   │   └── useSoundEffects.ts           # Sound toggle & effect dispatch hook
│   ├── utils/
│   │   └── audio.ts                     # Synthesized Web Audio engine
│   ├── App.tsx                          # Core Application orchestrator
│   ├── index.css                        # Manga textures, screentones & ink border rules
│   └── main.tsx                         # React 19 entry point
├── tailwind.config.js                   # Manga palette, fonts & halftone configs
├── tsconfig.json                        # TypeScript root config
└── package.json                         # Dependencies & build scripts
```

---

## 🎨 Design System & Color Tokens

| Token | Hex Code | Description | Role in System |
| :--- | :--- | :--- | :--- |
| **Ink Black** | `#111111` | Primary ink color | Borders, titles, high-contrast panels, deep shadows |
| **Vintage Paper** | `#F5F1E8` | Authentic printed manga tone | Body background, screentone canvas, tactile base |
| **Paper Card** | `#FAF7F0` | Brightened paper sheet | Foreground panel faces, speech bubbles |
| **Panel Gray** | `#D8D4CC` | Proofing / edge tint | Sub-borders, dividers, inactive states |
| **Deep Vermilion** | `#B3261E` | Shonen Jump cover red | Chapter accents, Hanko seals, critical badges, highlights |
| **Muted Charcoal** | `#6E6A62` | Editorial secondary | Technical metadata, timestamps, secondary labels |

### Typography Layers
1. **Display Heading**: `Bebas Neue` & `Syne` — High-impact, condensed, cinematic manga lettering.
2. **Editorial Serif**: `Playfair Display` — Dramatic chapter statements, philosophical quotes, and narrative leads.
3. **UI & Data**: `Plus Jakarta Sans` — Clean, legible modern sans-serif for body descriptions and cards.
4. **Technical & Code**: `JetBrains Mono` — Monospace alignment for badges, coordinates, and system specs.
5. **Japanese Accents**: `Noto Sans JP` — Authentic volume numbering, kanji chapter subtitles, and Hanko stamps.

---

## 🛒 Gumroad Commercial Customization Guide

This template has been built from the ground up with **clean architectural separation**. Future buyers can adapt this entire website into their own branded portfolio in under **5 minutes** without touching layout markup:

### Step 1: Update `src/data/portfolio.ts`
All personal data, projects, experience, skills, social links, and narrative text live in `src/data/portfolio.ts`. Replace the exported `portfolioData` object with your own information:
- Change `personal.name`, `roles`, and `heroStatement`.
- Edit `originPanels` with your personal learning journey.
- Add or modify `projects` with your case study problems, solutions, and links.
- Update `experiences` with your career arcs and internships.
- Add your technologies in `arsenal` with their architectural context.
- Input your engineering challenges in `battles`.
- Update your competitive wins in `victories`.

### Step 2: Swap Image Assets in `public/assets/`
- Replace `public/assets/kanishk.jpg` with your personal portrait photo.
- Add your award certificates to `public/assets/` and link their paths in `victories`.

### Step 3: Color Customization (Optional)
If a buyer wants a different signature accent (e.g., Prussian Blue `#1B365D`, Forest Green `#1E4D2B`, or Amber `#C27803`), update `vermilion` in `tailwind.config.js`:
```js
vermilion: {
  DEFAULT: '#1B365D', // Your custom accent color
}
```

---

## 📋 Quality Verification Checklist

- [x] **Desktop (1920px, 1440px, 1280px)**: Cinematic manga spread layout.
- [x] **Tablet (1024px, 768px)**: Balanced 2-column comic grids.
- [x] **Mobile (414px, 375px, 320px)**: Vertical manga reading flow, zero horizontal overflow.
- [x] **Interactive Modals**: Project case study modal & Certificate viewer lightbox open with ESC and backdrop dismissal.
- [x] **Official Certificates**: Actual uploaded IIT (BHU) Certificate of Excellence & Accenture Certificate viewable with pan/zoom.
- [x] **Verified Content**: 100% truthful data strictly matching resume, old portfolio, GitHub, and provided certificates.
- [x] **Audio Synthesizer**: Optional sound feedback with explicit navbar mute toggle.
- [x] **Zero TypeScript Errors**: Clean `tsc -b` execution with `verbatimModuleSyntax`.
- [x] **Production Build Verified**: Passes `npm run build` and `npm run preview`.

---

## 📜 License & Credits

Designed & Engineered for **Kanishk Giri**.  
All rights reserved © 2026.
