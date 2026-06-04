import { describe, it, expect } from 'vitest';
import { createSimulation, getEventTemplates } from '../lib/simulation';

describe('SimulationEngine', () => {
  it('creates events and actions when triggering critical events', () => {
    const sim = createSimulation();
    const templates = getEventTemplates();
    // pick a template that is critical if available
    const criticalIdx = templates.find((t: any) => t.severity === 'critical')?.id ?? 0;
    sim.triggerEvent(criticalIdx);
    const state = sim.getState();
    expect(state.events.length).toBeGreaterThan(0);
    expect(state.actions.length).toBeGreaterThanOrEqual(1);
    expect(state.riskLabel).toMatch(/Low|Medium|Critical/);
  });
});
