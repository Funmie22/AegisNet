import { AgentStatus } from './types';

export const defaultAgents: AgentStatus[] = [
  { id: 'a1', name: 'Market Sentinel', role: 'sentinel', status: 'idle', description: 'Monitors market signals', memory: [] },
  { id: 'a2', name: 'Oracle Brain', role: 'oracle', status: 'idle', description: 'Coordinates decisions', memory: [] },
  { id: 'a3', name: 'Liquidity Shield', role: 'execution', status: 'idle', description: 'Executes liquidity protections', memory: [] },
];

export default defaultAgents;
