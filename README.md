<div align="center">
<img width="1200" height="475" alt="DentAI Banner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# DentAI - AI-Powered Dental Growth Landing Page

A modern, high-performance landing page built with React, TypeScript, Tailwind CSS, and Framer Motion. Designed for dental practices looking to showcase AI-driven growth solutions.

## Features

- **Modern Tech Stack**: React 19 + TypeScript + Vite + Tailwind CSS v4
- **Smooth Animations**: Framer Motion for engaging scroll and hover effects
- **Responsive Design**: Fully responsive layout using Tailwind's grid system
- **Professional UI**: Clean, dental-themed design with mint accent colors
- **Key Sections**:
  - Hero with animated AI visualization
  - Features highlighting core value propositions
  - Client testimonials with ratings
  - Call-to-action with statistics
  - Professional footer

## Quick Start

### Prerequisites
- Node.js 18+

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/dentai-landing.git
   cd dentai-landing
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

## Project Structure

```
dentai-landing/
├── src/
│   ├── components/
│   │   ├── BackgroundGradient.tsx
│   │   ├── CTA.tsx
│   │   ├── Features.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── Navbar.tsx
│   │   └── Testimonials.tsx
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── vite.config.ts
├── tsconfig.json
├── tailwind.config.js
├── package.json
└── README.md
```

## Tech Stack

- **React** 19 - UI library
- **TypeScript** - Type-safe JavaScript
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** v4 - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Lucide React** - Icon library

## Customization

### Colors
Edit the CSS variables in `src/index.css`:
- `--color-brand-primary` - Main brand color (currently black)
- `--color-brand-accent` - Accent color (currently mint green #00FF94)

### Content
Update the content in each component file under `src/components/`:
- `Hero.tsx` - Main headline and subtext
- `Features.tsx` - Feature cards and descriptions
- `Testimonials.tsx` - Client testimonials data
- `CTA.tsx` - Call-to-action section
- `Navbar.tsx` - Navigation links

## License

MIT
