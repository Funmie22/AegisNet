"use client";
import React, { useEffect, useRef, useState } from 'react';
import createSimulation, { getEventTemplates } from '../../lib/simulation';
import { EventFeed } from '../../components/EventFeed';
import { simulateRandomEvent } from '../../lib/feed';

const sim = createSimulation();

export default function EventsPage() {
  const [state, setState] = useState(sim.getState());
  const [selectedSource, setSelectedSource] = useState<string | null>(null);
  const [selectedCategoryName, setSelectedCategoryName] = useState<string | null>(null);
  const eventsRef = useRef<HTMLDivElement | null>(null);
  const templates = getEventTemplates();

  function trigger(id: number) {
    const events = sim.triggerCategory(id);
    setState(sim.getState());
    if (events.length > 0) {
      setSelectedSource(events[0].source);
      setSelectedCategoryName(events[0].title);
    }
    setTimeout(() => eventsRef.current?.scrollTo({ top: 0, behavior: 'smooth' }), 60);
  }

  useEffect(() => {
    eventsRef.current?.scrollTo({ top: 0 });
  }, []);

  return (
    <div className="min-h-screen">
      <div className="header-hero mb-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-100">Events</h1>
            <p className="text-sm text-slate-400">Recent events detected by Aegis agents</p>
          </div>
          <div className="flex flex-col sm:flex-row flex-wrap gap-3 items-start sm:items-center">
            <button onClick={() => { simulateRandomEvent(sim); setState(sim.getState()); }} className="rounded bg-slate-800 px-3 py-2 text-sm text-slate-100">Simulate Random Event</button>
            <div className="flex flex-wrap gap-2">
              {templates.map((t) => (
                <button key={t.id} onClick={() => trigger(t.id)} className="pill px-3 py-2 text-sm font-semibold">
                  {t.title}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <main>
        {selectedSource ? (
          <div className="mb-4 rounded-2xl border border-slate-800 bg-slate-950/80 p-4 text-sm text-slate-400">
            Loaded category: <span className="text-white">{selectedCategoryName || selectedSource}</span> — showing all events from <span className="text-white">{selectedSource}</span>
          </div>
        ) : null}
        <div ref={eventsRef} style={{ maxHeight: '68vh', overflow: 'auto' }}>
          <EventFeed events={selectedSource ? state.events.filter((e) => e.source === selectedSource) : state.events} onSelect={() => {}} />
        </div>
      </main>
    </div>
  );
}
