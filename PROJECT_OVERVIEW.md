# AegisNet Project Overview

## What AegisNet Does

AegisNet is a small interactive demo application built with Next.js, React, TypeScript, and Tailwind CSS. It simulates an autonomous crisis response network composed of three agent roles:

- **Sentinel**: detects events in the environment,
- **Oracle**: decides what actions should be taken,
- **Execution**: carries out actions in response to events.

The application presents a dashboard where users can trigger simulated market, on-chain, and social risk events, then watch the system generate and execute response actions automatically.

## Core Concepts

The demo is centered around a lightweight simulation engine in `lib/` and a dashboard UI in `app/page.tsx`.

### Simulation Engine

The simulation engine is built from a few cooperating modules:

- `lib/types.ts`: defines the core data types used throughout the app, including `EventRecord`, `ActionRecord`, `AgentStatus`, and `SimulationState`.
- `lib/simulation.ts`: creates the live simulation instance and manages state for events, actions, and risk label.
- `lib/oracle.ts`: contains a simple rule-based decision engine that suggests actions based on event severity.
- `lib/execution.ts`: mocks action execution and marks recommended actions as executed.
- `lib/feed.ts`: provides a helper to randomly choose and trigger event templates.
- `lib/agents.ts`: includes a minimal agent registry model for registering agents and subscribing to events; this registry is not currently used by the UI but demonstrates how the architecture could be extended for more complex agent communication.

### UI and Dashboard Flow

The page at `app/page.tsx` is the main user interface for AegisNet. It:

1. Imports the simulation engine and event templates.
2. Initializes a simulation instance and a default set of agents.
3. Stores the shared state of the simulation in React state.
4. Provides buttons to generate events either randomly or by selecting a template.
5. Displays lists of agents, recent events, and actions.
6. Supports detail views for selected agents, events, or actions.

## How the Page Works

The page uses client-side React to manage interaction and display.

### Initial Setup

- `sim` is created once using `createSimulation()`.
- `defaultAgents` defines the example agents shown in the dashboard.
- React state includes `state` (simulation state), `agents`, `detail`, and refs for scrolling lists.

### Triggering Events

When the user clicks `Simulate Random Event` or a specific `Trigger` button, the page calls the simulation engine:

- `simulateRandomEvent(sim)` chooses an event template using weighted randomness.
- `sim.triggerEvent(templateId)` creates a new `EventRecord` and stores it at the top of the events list.
- The oracle suggests one or more actions based on severity.
- Each suggested action is passed to `executeAction()`, which returns an executed action record.
- The state is updated and the UI re-renders.

### Agent Memory and Display

`setAgents()` updates each displayed agent with new memory entries based on action and event activity:

- The `sentinel` agent records detected market events.
- The `oracle` agent logs the first recommended action.
- The `execution` agent logs actions executed by its name.

This maintains a simple, visible audit trail inside each agent’s detail view.

### Component Structure

The page uses several reusable components:

- `AgentList` shows each agent with name, role, status, and a details button.
- `EventFeed` lists events with severity, summary, source, and inspect buttons.
- `ActionList` shows actions taken by each agent and includes a view button.
- `DetailModal` renders details for an event, action, or agent when selected.
- `AgentDetail` renders an agent-specific modal showing its memory log.

### Styling and Layout

The application uses Tailwind CSS for styling, with custom classes in `styles/globals.css` for visual polish:

- `risk-low`, `risk-medium`, `risk-critical` badges show risk severity visually.
- `.card` styling is used across list items for a consistent dashboard look.
- `.badge` and utility classes help create a modern dark-mode dashboard.

## Production and Tooling

The repository also includes production-ready support files added to complete the project:

- `next.config.js`: production tuning and security headers.
- `.eslintrc.cjs` and `.prettierrc`: linting and formatting configuration.
- `Dockerfile` and `.dockerignore`: containerized production deployment.
- `.github/workflows/ci.yml`: CI workflow to lint, test, and build on push/PR.

## What the Application Demonstrates

AegisNet is a demo of event-driven agent coordination.

It demonstrates:

- how a rule-based decision engine can convert events into actions,
- how a React/Next.js UI can reflect simulation state in real time,
- how the system architecture separates perception, decision, and execution layers,
- how lightweight state and data models make a demo easy to extend.

## How to Run It

After installing dependencies, the project can be started in production with:

```bash
npm run build
npm start
```

The app is then available at `http://localhost:3000`.

## Conclusion

This project is a complete demo prototype that maps simulated events to autonomous agent actions, with a polished UI showing agents, events, actions, and details. The page works by updating React state after each event trigger and rendering a dashboard that makes each step of the simulation visible.
