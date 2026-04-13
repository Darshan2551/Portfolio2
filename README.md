# Darshan T Portfolio

Premium multi-page personal portfolio built in React, TypeScript, Tailwind CSS, and Framer Motion.

## Project structure

```text
.
├── docs/
│   └── strategy.md
├── public/
│   └── resume/
│       └── Darshan-T-Resume.pdf
├── src/
│   ├── components/
│   ├── data/
│   ├── hooks/
│   ├── pages/
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

## Local run

```bash
npm install
npm run dev
```

Default local URL:

```text
http://localhost:4173
```

Routes:

```text
/
/about
/projects
/journey
/contact
```

## Production build

```bash
npm run build
npm run preview
```

## Deployment

### Vercel

1. Push the project to GitHub.
2. Import the repository in Vercel.
3. Framework preset: `Vite`
4. Build command: `npm run build`
5. Output directory: `dist`

### Netlify

1. Create a new site from Git.
2. Build command: `npm run build`
3. Publish directory: `dist`

### GitHub Pages

1. Set the correct `base` in `vite.config.ts` if deploying to a repo subpath.
2. Build with `npm run build`.
3. Add SPA route fallback handling, or switch to `HashRouter` before using GitHub Pages.
4. Publish the `dist` directory through GitHub Actions or Pages settings.

## Further improvements

- Add real project screenshots or short demo GIFs for each featured repository
- Connect the contact form to EmailJS, Formspree, or a serverless function
- Add a blog or notes section for backend and AI learnings
- Add a featured metrics panel pulled from GitHub or Shields endpoints
- Add Lighthouse and Playwright checks to the deployment pipeline
