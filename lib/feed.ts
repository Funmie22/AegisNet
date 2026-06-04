import createSimulation, { getEventTemplates } from './simulation';

export function simulateRandomEvent(sim: ReturnType<typeof createSimulation>) {
  const templates = getEventTemplates();
  // Weighted pick: critical more rare
  const weights = templates.map((t) => (t.severity === 'critical' ? 0.15 : t.severity === 'medium' ? 0.3 : 0.55));
  const total = weights.reduce((s, w) => s + w, 0);
  const r = Math.random() * total;
  let acc = 0;
  let idx = 0;
  for (let i = 0; i < weights.length; i++) {
    acc += weights[i];
    if (r <= acc) {
      idx = i;
      break;
    }
  }
  return sim.triggerEvent(idx);
}

export default simulateRandomEvent;
