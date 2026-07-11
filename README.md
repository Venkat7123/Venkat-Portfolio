# Premium Interactive Developer Portfolio

A premium, fully interactive, and responsive developer portfolio built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, and **Framer Motion**. Featuring high-end animations, glassmorphism UI layouts, video background transitions, custom routing, and interactive deep-dive sections for projects and skills.

## 🚀 Features

- **8 Interactive Scenes**: 
  - Welcome, Intro, About Me, Skills, Projects, Achievements, Contact, and Closing Outro.
- **Glassmorphism Design**: Sleek backdrop-blur styles, tailored HSL gradients, and gold-accent styling.
- **Adaptive Layout**: Desktop layouts feature custom responsive animations, while mobile/tablet views optimize layout structure (collapsing avatars, stacking content layouts, and adjusting spacing).
- **Skill Detail System**: Deep-dive views for individual skills featuring skill confidence levels, custom history timelines, certificates, and associated projects.
- **Project Deep Dives**: Detailed overlays/pages outlining architecture, problem-solution mappings, technologies, and repositories.
- **Custom Cursor**: A customized interactive hover cursor that automatically switches off for touch screen devices.
- **Responsive Nav**: Custom fixed navbar tracking path hashes in the address bar (Scene 2 through Scene 7).

## 🛠️ Technology Stack

- **Framework**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS & Vanilla CSS
- **Animations**: Framer Motion
- **Icons**: React Icons
- **Deployment**: Configured for Vercel

## ⚙️ Project Setup

### Installation

Clone the repository and install the dependencies:

```bash
npm install
```

### Run Locally

Start the development server:

```bash
npm run dev
```

### Production Build

Build the project for production:

```bash
npm run build
```

## 🌐 Deployment on Vercel

This project includes a `vercel.json` configuration to handle Single Page Application (SPA) routing, rewriting all sub-routes to `index.html` to support clean URL reloads.

To deploy using Vercel CLI:

```bash
npm install -g vercel
vercel
```
