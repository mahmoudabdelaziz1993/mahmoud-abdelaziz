# Mahmoud Abdelaziz's Portfolio

![Portfolio Screenshot](https://github.com/mahmoudabdelaziz1993/mahmoud-abdelaziz/blob/scroll-snap/public/images/screencapture.png) <!-- Replace with actual screenshot URL if available -->

A modern, responsive personal portfolio website built with Next.js and Shadcn UI in TypeScript. This site showcases my expertise as a Senior Frontend Developer with 5+ years in React.js, Next.js, and TypeScript, focusing on high-performance SaaS and e-commerce platforms.

Live Demo: [https://mahmoudabdelaziz1993.github.io/mahmoud-abdelaziz/ar](https://mahmoudabdelaziz1993.github.io/mahmoud-abdelaziz/ar) (Arabic version; English support available via localization).

Connect to GitHub Repo: [https://github.com/mahmoudabdelaziz1993/mahmoud-abdelaziz](https://github.com/mahmoudabdelaziz1993/mahmoud-abdelaziz)

## Features

- **Bilingual Support**: Seamless localization for English and Arabic, making it accessible for GCC markets.
- **Dark Mode Toggle**: User-friendly theme switching with Shadcn UI components.
- **Responsive Design**: Mobile-first approach with Tailwind CSS for optimal viewing on all devices.
- **Sections Included**:
  - Hero introduction with professional summary.
  - Professional experience timeline.
  - Technical skills showcase.
  - Certifications list.
  - Interactive elements like curved paths and scroll-snap for enhanced UX.
- **Performance Optimizations**: Server-side rendering (SSR), static generation, and code-splitting via Next.js.
- **Accessibility**: WCAG-compliant components for inclusive user experience.

## Tech Stack

- **Core**: Next.js (React framework for SSR/SSG), TypeScript (for type safety).
- **UI/Styling**: Shadcn UI, Tailwind CSS.
- **State Management**: Built-in React hooks; extensible for Redux Toolkit if needed.
- **Tools**: pnpm (package manager), ESLint (linting), Git (version control).
- **Deployment**: GitHub Pages for static hosting; compatible with Vercel.

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- pnpm (install globally: `npm install -g pnpm`)

### Installation

1. Clone the repository:

   ```
   git clone https://github.com/mahmoudabdelaziz1993/mahmoud-abdelaziz.git
   cd mahmoud-abdelaziz
   ```

2. Install dependencies:
   ```
   pnpm install
   ```

### Running Locally

Run the development server:

```
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The site auto-updates on file changes.

For production build:

```
pnpm build
```

This is a static export, so the generated `out/` directory can be hosted on any static file server (for example, `npx serve out`) or deployed to GitHub Pages.

### Deployment

- **GitHub Pages**: Configure in repo settings for automatic deployment from the `main` branch.

## Folder Structure

- `app/`: Main application routes and pages (e.g., `page.tsx` for home).
- `components/`: Reusable UI components (e.g., Hero, Certifications).
- `data/`: Static data files (e.g., JSON for content).
- `lib/`: Utilities and themes.
- `public/`: Static assets like images.
- `registry/`: Shadcn UI component registry.

## About Me

Senior Frontend Developer based in Cairo, Egypt (willing to relocate to UAE or Saudi Arabia). Specializing in building scalable SaaS dashboards and e-commerce storefronts. Key experiences include:

- Architecting multi-tenant SaaS with Next.js at Sllm (Riyadh, Remote).
- Optimizing SEO and performance at E2E County.
- Developing reusable component libraries at U100.

Technical Skills: JavaScript/ES6+, TypeScript, React.js, Next.js, Tailwind CSS, Redux Toolkit, Node.js, and more.

Certifications: Udacity React Nanodegree, freeCodeCamp (JavaScript Algorithms, Responsive Web Design, Front-end Libraries).

LinkedIn: [linkedin.com/in/mahmoud-abdelaziz-salama](https://linkedin.com/in/mahmoud-abdelaziz-salama)  
GitHub: [github.com/mahmoudabdelaziz1993](https://github.com/mahmoudabdelaziz1993)  
Email: mahmoudabdelaziz1993@outlook.com

## Contributing

Feedback and contributions welcome! Fork the repo, create a branch, and submit a pull request.

## License

MIT License. See [LICENSE](LICENSE) for details.
