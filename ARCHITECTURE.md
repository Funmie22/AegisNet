# AegisNet — Architecture Overview

Core idea: a distributed, agent-first network that perceives on-chain + off-chain signals, coordinates via an Oracle Brain, and executes mitigation actions through autonomous execution agents. Agents are discoverable and composable.

Components

- Aegis Agents (Perception): Market, Governance, Social, Forensics — they emit `Event` records.
- Oracle Brain (Coordination): Aggregates signals, classifies severity, simulates outcomes, selects strategies.
- Execution Agents (Action): Liquidity Shield, Circuit Breaker, Arbitrage Stabilizer, Alert Propagation.
- Somnia-native Layer: on-chain agent registry, discovery, and event-driven invocation (simulated in this prototype).

Data model

- `EventRecord`: timestamped events with `severity` and `source`.
- `ActionRecord`: planned and executed mitigation steps tied to an agent.

Demo flow

1. Aegis agents emit events (simulated feed).
2. Oracle evaluates and recommends actions.
3. Execution agents perform mocked actions.
4. Dashboard visualizes events, actions, and agent memory.

Why this wins

- Demonstrates multi-agent autonomy, composability, and real-time response.
- Highlights Somnia features: agent discovery, on-chain stateful memory, and autonomous invocation.

How to extend to Somnia L1

- Replace the registry/simulation with on-chain agent registration and event streams.
- Map `ActionRecord` to on-chain transactions with safety constraints and governance checks.
