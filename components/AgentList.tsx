"use client";
import React from 'react';
import { AgentStatus } from '../lib/types';

type Props = { agents: AgentStatus[]; onSelect: (a: AgentStatus) => void };

export function AgentList({ agents, onSelect }: Props) {
  return (
    <div className="space-y-3">
      {agents.map((a) => (
        <div key={a.id} className="card hover:shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between">
          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="w-10 h-10 rounded-md bg-slate-800 flex items-center justify-center text-indigo-300">{a.name.charAt(0)}</div>
            <div>
              <div className="text-sm font-semibold text-white">{a.name}</div>
              <div className="text-xs text-slate-400">{a.role}</div>
            </div>
          </div>

          <div className="flex items-center gap-3 mt-3 md:mt-0">
            <div className="text-xs text-slate-400 capitalize">{a.status}</div>
            <button className="rounded-md bg-slate-700 px-3 py-1 text-xs text-white" onClick={() => onSelect(a)}>
              Details
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
