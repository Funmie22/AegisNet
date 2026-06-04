// simulation.ts

import {
  EventRecord,
  ActionRecord,
  SimulationState,
  Severity,
} from "./types";

import { decideResponse } from "./oracle";
import { executeAction } from "./execution";

export function getEventTemplates() {
  return [
    {
      id: 0,
      title: "Minor Price Drop",
      summary: "Small volatility detected",
      severity: "low",
      source: "market",
    },

    {
      id: 1,
      title: "Whale Movement",
      summary: "Large wallet moved funds",
      severity: "medium",
      source: "on-chain",
    },

    {
      id: 2,
      title: "Liquidity Drain",
      summary: "Rapid LP withdrawals",
      severity: "critical",
      source: "on-chain",
    },

    {
      id: 3,
      title: "Social Panic",
      summary: "Spike of panic posts",
      severity: "medium",
      source: "social",
    },
  ];
}

export function createSimulation() {
  let state: SimulationState = {
    events: [],
    actions: [],
    recommendations: [],
    riskLabel: "Low",
  };

  let eventCounter = 1;
  let actionCounter = 1;

  function computeRiskLabel(severity: string) {
    if (severity === "critical") return "Critical";

    if (severity === "medium") return "Medium";

    return "Low";
  }

  /**
   * Trigger SINGLE event only
   */
  function triggerEvent(templateId: number) {
    const templates = getEventTemplates();

    const tpl =
      templates.find((t) => t.id === templateId) ?? templates[0];

    // Clear previous dashboard state
    state.events = [];
    state.actions = [];
    state.recommendations = [];

    const ev: EventRecord = {
      id: eventCounter++,
      title: tpl.title,
      summary: tpl.summary,
      severity: tpl.severity as Severity,
      source: tpl.source,
      timestamp: new Date().toISOString(),
    };

    // Add selected event only
    state.events.unshift(ev);

    // Update risk label
    state.riskLabel = computeRiskLabel(ev.severity);

    // Ask Oracle for responses
    const suggestions = decideResponse(ev);

    suggestions.forEach((sugg) => {
      const act: ActionRecord = {
        id: actionCounter++,
        agent: sugg.agent,
        title: sugg.title,
        description: sugg.description,
        outcome: sugg.outcome ?? "recommended",
        timestamp: new Date().toISOString(),
        eventId: ev.id,
        source: ev.source,
      };

      // Store recommendation
      state.recommendations.unshift(act);

      // Execute action
      const executed = executeAction({ ...act });

      state.actions.unshift(executed);
    });

    return ev;
  }

  /**
   * Trigger CATEGORY
   * (Currently behaves same as single event)
   */
  function triggerCategory(templateId: number) {
    const templates = getEventTemplates();

    const tpl =
      templates.find((t) => t.id === templateId) ?? templates[0];

    // Clear previous state
    state.events = [];
    state.actions = [];
    state.recommendations = [];

    const ev: EventRecord = {
      id: eventCounter++,
      title: tpl.title,
      summary: tpl.summary,
      severity: tpl.severity as Severity,
      source: tpl.source,
      timestamp: new Date().toISOString(),
    };

    // Add ONLY selected event
    state.events.unshift(ev);

    // Risk update
    state.riskLabel = computeRiskLabel(ev.severity);

    // Generate actions
    const suggestions = decideResponse(ev);

    suggestions.forEach((sugg) => {
      const act: ActionRecord = {
        id: actionCounter++,
        agent: sugg.agent,
        title: sugg.title,
        description: sugg.description,
        outcome: sugg.outcome ?? "recommended",
        timestamp: new Date().toISOString(),
        eventId: ev.id,
        source: ev.source,
      };

      state.recommendations.unshift(act);

      const executed = executeAction({ ...act });

      state.actions.unshift(executed);
    });

    return [ev];
  }

  function getState() {
    return JSON.parse(
      JSON.stringify(state)
    ) as SimulationState;
  }

  function reset() {
    state = {
      events: [],
      actions: [],
      recommendations: [],
      riskLabel: "Low",
    };

    eventCounter = 1;
    actionCounter = 1;
  }

  return {
    triggerEvent,
    triggerCategory,
    getState,
    reset,
  };
}

export default createSimulation;