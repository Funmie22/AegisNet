"use client";
import React, { useEffect, useState } from 'react';

function Toggle({ label, storageKey, defaultOn = false }: { label: string; storageKey: string; defaultOn?: boolean }) {
  const [on, setOn] = useState<boolean>(() => {
    try {
      const v = localStorage.getItem(storageKey);
      return v ? v === '1' : defaultOn;
    } catch { return defaultOn }
  });

  useEffect(() => {
    try { localStorage.setItem(storageKey, on ? '1' : '0'); } catch {}
  }, [on, storageKey]);

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 card">
      <div>
        <div className="text-sm font-semibold text-white">{label}</div>
        <div className="text-xs text-slate-400">Toggle {label.toLowerCase()}</div>
      </div>
      <button onClick={() => setOn(!on)} className={`px-3 py-1 rounded ${on ? 'bg-green-500 text-white' : 'bg-slate-700 text-white'}`}>{on ? 'On' : 'Off'}</button>
    </div>
  );
}

export default function SettingsPage() {
  return (
    <div className="min-h-screen">
      <div className="header-hero mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-100">Settings</h1>
            <p className="text-sm text-slate-400">Configure demo behavior and preferences</p>
          </div>
        </div>
      </div>

      <main className="space-y-4">
        <Toggle label="Auto-simulate events" storageKey="aegis:autosim" defaultOn={false} />
        <Toggle label="Show timestamps" storageKey="aegis:timestamps" defaultOn={true} />
        <Toggle label="Enable compact mode" storageKey="aegis:compact" defaultOn={false} />
      </main>
    </div>
  );
}
