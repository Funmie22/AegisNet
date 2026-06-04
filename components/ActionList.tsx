"use client";
import React from 'react';
import { ActionRecord } from '../lib/types';

type Props = { actions: ActionRecord[]; onSelect: (a: ActionRecord) => void };

export function ActionList({ actions, onSelect }: Props) {
  return (
    <div className="space-y-3">
      {actions.map((a) => (
        <div key={a.id} className="card item flex flex-col md:flex-row items-start md:items-center justify-between">
          <div className="w-full md:w-auto">
            <div className="text-sm font-semibold text-white">{a.title}</div>
            <div className="text-xs text-slate-400">{a.agent} • <span className="timestamp">{new Date(a.timestamp).toLocaleTimeString()}</span></div>
            <div className="mt-2 text-sm text-slate-300">{a.description}</div>
          </div>

          <div className="flex flex-col items-start md:items-end gap-3 mt-3 md:mt-0">
            <div className="text-xs text-slate-400">{a.outcome}</div>
            <button className="rounded-md bg-slate-700 px-3 py-1 text-xs text-white" onClick={() => onSelect(a)}>
              View
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
