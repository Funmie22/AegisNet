# AegisNet — Demo

This repository contains a prototype demo for AegisNet — an autonomous multi-agent crisis response network.

Quick commands:

Install deps:

```bash
npm install
```

Run dev server:

```bash
npm run dev
```

Run tests:

```bash
npm test
```

Production build and run:

```bash
npm install
npm run build
npm start
```

Docker (build + run):

```bash
docker build -t aegisnet:latest .
docker run -p 3000:3000 aegisnet:latest
```

CI:

- A GitHub Actions workflow is included at `.github/workflows/ci.yml` to lint, test, and build on PRs/pushes.

Linting & formatting:

```bash
npm run lint
npm run format
```

The `app/` folder contains a minimal Next.js dashboard. The `lib/` folder contains a lightweight simulation engine used in the demo and tests.

Styling (Tailwind):

This prototype uses Tailwind for quick UI polish. Install the extra dev deps if you want to enable styles:

```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

Then run the dev server:

```bash
npm run dev
```

Recording the demo:

- Follow the [DEMO_SCRIPT.md](DEMO_SCRIPT.md) storyboard and use the `Simulate Random Event` and `Trigger` buttons to generate events during recording.

Simulation helpers:

- Use `lib/simulation.ts` to trigger events programmatically from Node/REPL.
- Use `lib/feed.ts`'s `simulateRandomEvent(sim)` to generate random market/governance/social events against a simulation instance.

Example (node):

```js
import createSimulation from './lib/simulation';
import { simulateRandomEvent } from './lib/feed';

const sim = createSimulation();
simulateRandomEvent(sim);
console.log(sim.getState());
```
