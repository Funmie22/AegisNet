"use client";
import React, { useEffect, useRef, useState } from 'react';
import { simulateRandomEvent } from '../lib/feed';
import createSimulation, { getEventTemplates } from '../lib/simulation';
import { AgentList } from '../components/AgentList';
import { EventFeed } from '../components/EventFeed';
import { ActionList } from '../components/ActionList';
import { DetailModal } from '../components/DetailModal';
import { AgentDetail } from '../components/AgentDetail';
import { AgentStatus } from '../lib/types';
import defaultAgents from '../lib/defaultAgents';

const sim = createSimulation();


export default function Page() {
  const [state, setState] = useState(sim.getState());
  const [agents, setAgents] = useState(defaultAgents);
  const [detail, setDetail] = useState<any | null>(null);
  const [selectedSource, setSelectedSource] = useState<string | null>(null);
  const [selectedCategoryName, setSelectedCategoryName] = useState<string | null>(null);
  const eventsRef = useRef<HTMLDivElement | null>(null);
  const actionsRef = useRef<HTMLDivElement | null>(null);

  function trigger(templateId: number) {
    const events = sim.triggerCategory(templateId);
    const newState = sim.getState();
    setState(newState);

    if (events.length > 0) {
      setSelectedSource(events[0].source);
      setSelectedCategoryName(events[0].title);
    }

    // update agent memories (simple heuristics for demo)
    setAgents((prev) =>
      prev.map((a) => {
        const mem = [...a.memory];
        events.forEach((ev) => {
          if (a.role === 'sentinel' && ev.source === 'market') {
            mem.unshift(`Detected ${ev.title} (${ev.severity}) @ ${new Date(ev.timestamp).toLocaleTimeString()}`);
          }
          if (a.role === 'oracle') {
            const firstAction = newState.actions[0];
            if (firstAction) mem.unshift(`Decided: ${firstAction.title} -> ${firstAction.agent}`);
          }
          if (a.role === 'execution') {
            newState.actions.forEach((act) => {
              if (act.agent === a.name) mem.unshift(`Executed: ${act.title} @ ${new Date(act.timestamp).toLocaleTimeString()}`);
            });
          }
        });
        return { ...a, memory: mem.slice(0, 50) };
      })
    );

    // scroll events and actions to top to highlight new items
    setTimeout(() => {
      eventsRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
      actionsRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
    }, 80);
  }

  const templates = getEventTemplates();

  useEffect(() => {
    // ensure initial scroll position
    eventsRef.current?.scrollTo({ top: 0 });
    actionsRef.current?.scrollTo({ top: 0 });
  }, []);

  return (
    <div className="min-h-screen">
      <div className="header-hero mb-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-100">AegisNet — Demo Dashboard</h1>
            <p className="text-sm text-slate-400">Autonomous agent demo — perception → coordination → execution</p>
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap gap-3 items-start sm:items-center">
            <div className={`pill ${state.riskLabel === 'Low' ? 'severity-low' : state.riskLabel === 'Medium' ? 'severity-medium' : 'severity-critical'}`}>
              <span>{state.riskLabel}</span>
            </div>
            <button onClick={() => simulateRandomEvent(sim) || setState(sim.getState())} className="rounded bg-slate-800 px-3 py-2 text-sm text-slate-100">
              Simulate Random Event
            </button>
            <div className="flex flex-wrap gap-2">
              {templates.map((t) => (
                <button
                  key={t.id}
                  onClick={() => trigger(t.id)}
                  className={
                    'pill px-3 py-2 text-sm font-semibold ' +
                    (t.severity === 'critical' ? 'severity-critical' : t.severity === 'medium' ? 'severity-medium' : 'severity-low')
                  }
                >
                  {t.title}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <main className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {selectedSource ? (
          <div className="md:col-span-3 mb-4 rounded-2xl border border-slate-800 bg-slate-950/80 p-4 text-sm text-slate-400">
            Showing <span className="text-white">{selectedCategoryName || selectedSource}</span> events and actions for <span className="text-white">{selectedSource}</span>.
          </div>
        ) : null}
        <section className="md:col-span-1">
          <h2 className="text-lg font-semibold text-slate-100">Agents</h2>
          <div className="mt-4">
            <AgentList agents={agents} onSelect={(a) => setDetail({ type: 'agent', agent: a })} />
          </div>
        </section>

        <section className="md:col-span-2">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h2 className="text-lg font-semibold text-slate-100">Events</h2>
              <p className="text-sm text-slate-400">Recent events detected by Aegis agents</p>
              <div className="mt-4 max-h-[56vh] overflow-auto" ref={eventsRef}>
                <EventFeed events={selectedSource ? state.events.filter((e) => e.source === selectedSource) : state.events} onSelect={(e) => setDetail({ type: 'event', event: e })} />
              </div>
            </div>
            <div>
              <h2 className="text-lg font-semibold text-slate-100">Actions</h2>
              <p className="text-sm text-slate-400">Actions recommended and executed by the Oracle + Executors</p>
              <div className="mt-4 max-h-[56vh] overflow-auto" ref={actionsRef}>
                <ActionList actions={selectedSource ? state.actions.filter((a) => a.source === selectedSource) : state.actions} onSelect={(a) => setDetail({ type: 'action', action: a })} />
              </div>
            </div>
          </div>
        </section>
      </main>

      <DetailModal item={detail} onClose={() => setDetail(null)} />
      <AgentDetail agent={detail?.type === 'agent' ? detail.agent : null} onClose={() => setDetail(null)} />
    </div>
  );
}
