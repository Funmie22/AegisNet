export type Severity = 'low' | 'medium' | 'critical';

export interface EventRecord {
  id: number;
  title: string;
  summary: string;
  severity: Severity;
  source: string;
  timestamp: string;
}

export interface ActionRecord {
  id: number;
  agent: string;
  title: string;
  description: string;
  outcome: string;
  timestamp: string;
  eventId?: number;
  source?: string;
}

export interface AgentStatus {
  id: string;
  name: string;
  role: string;
  status: string;
  description: string;
  memory: string[];
}

export interface SimulationState {
  events: EventRecord[];
  // actions that have been executed
  actions: ActionRecord[];
  // recommended actions suggested by the oracle (may be executed later)
  recommendations: ActionRecord[];
  riskLabel: 'Low' | 'Medium' | 'Critical';
}
