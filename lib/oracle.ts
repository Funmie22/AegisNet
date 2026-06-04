import { EventRecord, ActionRecord } from './types';

type ActionSuggestion = {
  agent: string;
  title: string;
  description: string;
  outcome?: string;
};

export function decideResponse(event: EventRecord): ActionSuggestion[] {
  // Simple rule-based decision engine for the demo
  if (event.severity === 'critical') {
    return [
      {
        agent: 'Liquidity Shield',
        title: 'Deploy Liquidity Shield',
        description: 'Inject treasury liquidity and rebalance LPs',
        outcome: 'queued',
      },
      {
        agent: 'Circuit Breaker',
        title: 'Activate Circuit Breaker',
        description: 'Pause vulnerable swaps and limit trading',
        outcome: 'queued',
      },
    ];
  }

  if (event.severity === 'medium') {
    return [
      {
        agent: 'Arbitrage Stabilizer',
        title: 'Arbitrage Stabilization',
        description: 'Execute corrective trades to reduce divergence',
        outcome: 'queued',
      },
    ];
  }

  return [];
}

export default decideResponse;
