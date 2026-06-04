"use client";
import React from 'react';
import { EventRecord } from '../lib/types';

type Props = { events: EventRecord[]; onSelect: (e: EventRecord) => void };

export function EventFeed({ events, onSelect }: Props) {
  return (
    <div className="space-y-3">
      {events.map((e) => (
        <div key={e.id} className="card item">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between">
            <div className="flex items-start gap-3 w-full md:w-auto">
              <div>
                <div className="text-sm font-semibold text-white">{e.title}</div>
                <div className="text-xs text-slate-400">{e.summary}</div>
                <div className="mt-2 timestamp">{e.source} • {new Date(e.timestamp).toLocaleTimeString()}</div>
              </div>
            </div>

            <div className="flex items-center gap-2 mt-3 md:mt-0">
              <div className={e.severity === 'critical' ? 'pill severity-critical' : e.severity === 'medium' ? 'pill severity-medium' : 'pill severity-low'}>
                {e.severity.toUpperCase()}
              </div>
            </div>
          </div>
          <div className="mt-2 text-xs flex items-center justify-between">
            <div className="text-slate-400">{e.source}</div>
            <button className="text-xs text-sky-400" onClick={() => onSelect(e)}>Inspect</button>
          </div>
        </div>
      ))}
    </div>
  );
}
