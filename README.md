# Rhoy’s portfolio

A responsive, interactive phone portfolio based on the supplied PDF and the complete screen flow. Built with Next.js App Router, React, TypeScript, and Tailwind CSS v4.

## Getting started

Use Node.js 24 (the version in `.nvmrc`) and npm.

```bash
npm install
npm run dev
```

Open [localhost:3000](http://localhost:3000).

```bash
npm run lint
npm run typecheck
npm run build
npm start
```

## Project structure

```text
public/
  assets/MudashirCV.pdf      Supplied CV used by all download links
src/
  app/
    globals.css             Tailwind theme, font imports, and small visual effects
    layout.tsx              Document layout and search/social metadata
    page.tsx                Server-rendered introduction and page composition
  components/
    icon.tsx                Shared, typed SVG icons
    social-links.tsx        LinkedIn, GitHub, and Instagram links
    phone/
      apps.ts              Typed configuration for the six portfolio apps
      portfolio-phone.tsx   Client boundary, clock, navigation, and focus management
      lock-screen.tsx       Lock-screen clock, notifications, and unlock control
      unlock-control.tsx    Pointer drag, tap, and keyboard unlocking
      home-screen.tsx       Portfolio app launcher
      app-content.tsx       Routes the selected app to its screen
      screen-heading.tsx    Shared accessible screen heading
      screens/              About, work, stack, journey, exploring, and contact
      wallpaper.tsx         Decorative sunset built with Tailwind utilities
  data/
    portfolio.ts            Profile, social links, stack, and interests
    projects.ts             Four selected projects with screenshots and highlights
    experience.ts           Current role and supplied experience details
```

The introduction stays a Server Component. The interactive phone is the only client boundary. Its small, typed screen state is enough for navigation; there is no router inside the phone or global state library. The clock and focus effects clean up after themselves.

Tailwind utilities handle layout, typography, responsive sizes, and interaction states. Shared colors and fonts live in the `@theme` block. The phone uses CSS container units so its contents scale with its frame. The wallpaper is drawn with CSS, so it needs no image downloads. Fonts are served locally through bundled Fontsource files.

## Personalizing the portfolio

- Edit `src/data/portfolio.ts` for the hero copy, biography, availability, social profiles, stack, and interests.
- The supplied LinkedIn, GitHub, Instagram, and email address are connected. The mail icon in the home-screen dock opens `mailto:roheemohmudashir@gmail.com`. The email address is not displayed on Contact.
- Edit `src/data/projects.ts` to maintain project descriptions, live links, local `image` paths, and descriptive `imageAlt` text. Work uses real project images, preserves their proportions, and lets visitors open each image at full size.
- Edit `src/data/experience.ts` to maintain roles and responsibilities. Dates are omitted because none were supplied.
- `public/assets/MudashirCV.pdf` contains the supplied CV, copied without modification. Replace this file to update every CV download link.
- Update metadata in `src/app/layout.tsx` and the favicon in `src/app/icon.svg`.
- The lock-screen clock uses `Africa/Lagos`. Change both formatters in `portfolio-phone.tsx` if needed.

## Interactions and accessibility

Unlock the phone to explore About, Work, Stack, Journey, Exploring, and Contact. The home screen includes a profile card, availability and current-role widgets, the app launcher, and quick contact/profile links. Notifications open Work and Contact directly. On mobile, the phone fills the viewport; desktop keeps the introduction beside the framed phone.

Slide the unlock arrow right with a mouse, touch, or pen, or tap the control. Short and cancelled drags return the arrow to the start without unlocking. Keyboard users can activate the same control with Enter or Space.

Filter Work by mobile or web, expand project highlights and role details, or follow the Exploring screen’s contact action. Use Home or the bottom home indicator to return. Escape returns from an app to the home screen, then locks the phone. All controls support keyboard activation, screen changes move focus to the new heading, and motion respects the system’s reduced-motion setting.

Contact sharing uses the browser clipboard API and displays a helpful fallback when clipboard access fails. CV downloads work without JavaScript. No contact form or external service is required.

## Image assets

The About photo is stored at `public/images/rhoy-portrait.jpeg`. It uses the supplied portrait with a responsive crop; the bottom profile-details block has been removed.

Work contains only Lily Finance, Jemras Homes, Fenómeno, and Swiftvia. The supplied Lily, Jemras, and Fenómeno screenshots and the existing Swiftvia screenshot are stored locally in `public/images/projects/` and optimized through Next.js. The temporary image-collection scripts have been removed. Each project requires an image; live URLs are optional and visit buttons appear only when a URL is configured.

## Deployment

Deploy to a platform that supports Next.js, or run `npm run build` followed by `npm start` on your Node.js server. The application requires no environment variables or external API keys.
