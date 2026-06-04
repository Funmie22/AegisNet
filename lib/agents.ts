import { AgentStatus, EventRecord, ActionRecord } from "./types";

type Subscriber = (payload: { event?: EventRecord; action?: ActionRecord }) => void;

class AgentRegistry {
  private agents: AgentStatus[] = [];
  private subs: Record<string, Subscriber[]> = {};

  register(agent: AgentStatus) {
    this.agents = [...this.agents.filter((a) => a.id !== agent.id), agent];
  }

  list() {
    return this.agents;
  }

  discoverByRole(role: string) {
    return this.agents.filter((a) => a.role === role);
  }

  callAgent(agentId: string, payload: { event?: EventRecord; action?: ActionRecord }) {
    const subs = this.subs[agentId] ?? [];
    subs.forEach((s) => s(payload));
  }

  subscribe(agentId: string, fn: Subscriber) {
    this.subs[agentId] = [...(this.subs[agentId] ?? []), fn];
    return () => {
      this.subs[agentId] = (this.subs[agentId] ?? []).filter((s) => s !== fn);
    };
  }
}

export const registry = new AgentRegistry();

export function bootstrapRegistry(agents: AgentStatus[]) {
  agents.forEach((a) => registry.register(a));
}
