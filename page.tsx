"use client";

import React, { useEffect, useRef, useState } from "react";
import { simulateRandomEvent } from "./lib/feed";
import createSimulation, { getEventTemplates } from "./lib/simulation";
import { AgentList } from "./components/AgentList";
import { EventFeed } from "./components/EventFeed";
import { ActionList } from "./components/ActionList";
import { DetailModal } from "./components/DetailModal";
import { AgentDetail } from "./components/AgentDetail";
import { AgentStatus } from "./lib/types";

const sim = createSimulation();

const defaultAgents: AgentStatus[] = [
  {
    id: "a1",
    name: "Market Sentinel",
    role: "sentinel",
    status: "idle",
    description: "Monitors market signals",
    memory: [],
  },
  {
    id: "a2",
    name: "Oracle Brain",
    role: "oracle",
    status: "idle",
    description: "Coordinates decisions",
    memory: [],
  },
  {
    id: "a3",
    name: "Liquidity Shield",
    role: "execution",
    status: "idle",
    description: "Executes liquidity protections",
    memory: [],
  },
];

export default function Page() {
  const [state, setState] = useState(sim.getState());
  const [agents, setAgents] = useState(defaultAgents);
  const [detail, setDetail] = useState<any | null>(null);

  const eventsRef = useRef<HTMLDivElement | null>(null);
  const actionsRef = useRef<HTMLDivElement | null>(null);

  function trigger(templateId: number) {
    const ev = sim.triggerEvent(templateId);

    const newState = sim.getState();

    setState(newState);

    // Update agent memories
    setAgents((prev) =>
      prev.map((a) => {
        const mem = [...a.memory];

        if (a.role === "sentinel" && ev.source === "market") {
          mem.unshift(
            `Detected ${ev.title} (${ev.severity}) @ ${new Date(
              ev.timestamp
            ).toLocaleTimeString()}`
          );
        }

        if (a.role === "oracle") {
          const firstAction = newState.actions[0];

          if (firstAction) {
            mem.unshift(
              `Decided: ${firstAction.title} -> ${firstAction.agent}`
            );
          }
        }

        if (a.role === "execution") {
          newState.actions.forEach((act) => {
            if (act.agent === a.name) {
              mem.unshift(
                `Executed: ${act.title} @ ${new Date(
                  act.timestamp
                ).toLocaleTimeString()}`
              );
            }
          });
        }

        return {
          ...a,
          memory: mem.slice(0, 50),
        };
      })
    );

    // Auto scroll
    setTimeout(() => {
      eventsRef.current?.scrollTo({
        top: 0,
        behavior: "smooth",
      });

      actionsRef.current?.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }, 80);
  }

  const templates = getEventTemplates();

  useEffect(() => {
    eventsRef.current?.scrollTo({ top: 0 });
    actionsRef.current?.scrollTo({ top: 0 });
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden p-4 md:p-6">
      {/* Header */}
      <header className="mb-6 flex flex-row flex-wrap items-start justify-between gap-4">
        {/* Title */}
        <div className="min-w-0 flex-1">
          <h1 className="text-lg font-bold text-slate-100 md:text-2xl">
            AegisNet — Demo Dashboard
          </h1>

          <p className="mt-1 text-xs text-slate-400 md:text-sm">
            Autonomous agent demo — perception → coordination → execution
          </p>
        </div>

        {/* Controls */}
        <div className="flex flex-row flex-wrap items-center justify-end gap-2">
          {/* Risk Badge */}
          <div
            className={`badge w-fit ${
              state.riskLabel === "Low"
                ? "risk-low"
                : state.riskLabel === "Medium"
                ? "risk-medium"
                : "risk-critical"
            }`}
          >
            <span>{state.riskLabel}</span>
          </div>

          {/* Random Event */}
          <button
            onClick={() =>
              simulateRandomEvent(sim) || setState(sim.getState())
            }
            className="rounded bg-slate-800 px-3 py-2 text-xs text-slate-100 transition hover:bg-slate-700 md:text-sm"
          >
            Simulate Event
          </button>

          {/* Template Buttons */}
          <div className="flex flex-row flex-wrap gap-2">
            {templates.map((t) => (
              <button
                key={t.id}
                onClick={() => trigger(t.id)}
                className="rounded bg-slate-800 px-3 py-2 text-xs text-slate-100 transition hover:bg-slate-700 md:text-sm"
              >
                {t.title}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Main Layout */}
      <main className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {/* Agents */}
        <section className="w-full min-w-0 md:col-span-1">
          <h2 className="text-lg font-semibold text-slate-100">Agents</h2>

          <div className="mt-4">
            <AgentList
              agents={agents}
              onSelect={(a) =>
                setDetail({
                  type: "agent",
                  agent: a,
                })
              }
            />
          </div>
        </section>

        {/* Events + Actions */}
        <section className="w-full min-w-0 md:col-span-2">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Events */}
            <div className="min-w-0">
              <h2 className="text-lg font-semibold text-slate-100">
                Events
              </h2>

              <p className="text-sm text-slate-400">
                Recent events detected by Aegis agents
              </p>

              <div
                ref={eventsRef}
                className="mt-4 overflow-auto"
                style={{ maxHeight: "56vh" }}
              >
                <EventFeed
                  events={state.events}
                  onSelect={(e) =>
                    setDetail({
                      type: "event",
                      event: e,
                    })
                  }
                />
              </div>
            </div>

            {/* Actions */}
            <div className="min-w-0">
              <h2 className="text-lg font-semibold text-slate-100">
                Actions
              </h2>

              <p className="text-sm text-slate-400">
                Actions recommended and executed by the Oracle +
                Executors
              </p>

              <div
                ref={actionsRef}
                className="mt-4 overflow-auto"
                style={{ maxHeight: "56vh" }}
              >
                <ActionList
                  actions={state.actions}
                  onSelect={(a) =>
                    setDetail({
                      type: "action",
                      action: a,
                    })
                  }
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Modals */}
      <DetailModal item={detail} onClose={() => setDetail(null)} />

      <AgentDetail
        agent={detail?.type === "agent" ? detail.agent : null}
        onClose={() => setDetail(null)}
      />
    </div>
  );
}