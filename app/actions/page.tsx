"use client";
import React, { useEffect, useRef, useState } from 'react';
import createSimulation from '../../lib/simulation';
import { ActionList } from '../../components/ActionList';

const sim = createSimulation();

export default function ActionsPage() {
  const [state, setState] = useState(sim.getState());
  const actionsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    actionsRef.current?.scrollTo({ top: 0 });
  }, []);

  return (
    <div className="min-h-screen">
      <div className="header-hero mb-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-100">Actions</h1>
            <p className="text-sm text-slate-400">Actions recommended and executed by the Oracle + Executors</p>
          </div>
        </div>
      </div>

      <main>
        <div className="mb-4">
          <h2 className="text-sm font-semibold text-slate-200 mb-2">Recommended Actions</h2>
          <div style={{ maxHeight: '28vh', overflow: 'auto' }}>
            <ActionList actions={state.recommendations ?? []} onSelect={() => {}} />
          </div>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-slate-200 mb-2">Executed Actions</h2>
          <div ref={actionsRef} style={{ maxHeight: '36vh', overflow: 'auto' }}>
            <ActionList actions={state.actions} onSelect={() => {}} />
          </div>
        </div>
      </main>
    </div>
  );
}
