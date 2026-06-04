"use client";
import React from 'react';
import { AgentList } from '../../components/AgentList';
import defaultAgents from '../../lib/defaultAgents';

export default function AgentsPage() {
  return (
    <div className="min-h-screen">
      <div className="header-hero mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-100">Agents</h1>
            <p className="text-sm text-slate-400">Active autonomous agents</p>
          </div>
        </div>
      </div>

      <main>
        <section>
          <div className="mt-4">
            <AgentList agents={defaultAgents} onSelect={() => {}} />
          </div>
        </section>
      </main>
    </div>
  );
}
