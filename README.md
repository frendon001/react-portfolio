# React Portfolio

Personal portfolio website built with Next.js, React, and TypeScript. The application uses the Next.js App Router and is exported as a static site.

## Requirements

- Node.js 24
- npm 11

With nvm, select the project version before installing dependencies:

```bash
nvm install
nvm use
```

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` - Start the Next.js development server.
- `npm run test` - Run the Vitest test suite once.
- `npm run build` - Generate the production static export in `build/`.
- `npm run start` - Serve the generated `build/` directory locally.

Run the build before `npm run start`:

```bash
npm run build
npm run start
```

## Testing

The project uses Vitest, jsdom, and React Testing Library. Run the tests with:

```bash
npm run test
```

Component tests live alongside their components, for example `src/components/App.test.jsx`.

## Routes

- `/` - Portfolio home page.
- `/project/[id]` - Individual project details.

Project routes are generated at build time from the `projects` array in `src/components/data/myPortfolioData.json`. The currently generated routes are `/project/0` through `/project/5`.

## Project Structure

```text
src/
  app/
    layout.tsx              Root HTML layout and metadata
    page.tsx                Home route
    project/[id]/page.tsx   Static project detail routes
  components/               Portfolio UI components
    data/
      myPortfolioData.json  Experience, project summaries, and project details
public/
  assets/                   Images, styles, fonts, and legacy browser scripts
```

Keep static assets in `public/assets/` and reference them from the root path, for example `/assets/images/example.jpg`.

## Updating Content

Edit `src/components/data/myPortfolioData.json` to update:

- Work experience
- About information and skills
- Project cards
- Project detail pages and external links

When adding a project, add corresponding entries to both `projectSnapshots` and `projects`, keeping the array positions aligned. New project pages are included automatically in the next static build.

## Deployment

The project uses `output: 'export'` in `next.config.ts`, so `npm run build` produces a static site in `build/`. Deploy the contents of that directory to any static web host.