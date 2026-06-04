"use client";
import React, { useState } from 'react';

export default function MobileShell() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="md:hidden w-full flex items-center justify-between p-4 border-b border-white/5 bg-transparent">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-indigo-500 shadow-sm flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 2L3 6v6c0 6 3.5 11 9 13 5.5-2 9-7 9-13V6l-9-4z" fill="white" opacity="0.95"/></svg>
          </div>
          <div>
            <div className="text-white font-semibold">AegisNet</div>
            <div className="text-xs text-slate-400">Autonomous demo</div>
          </div>
        </div>

        <button aria-label="Open menu" className="p-2 rounded-md bg-white/3" onClick={() => setOpen(true)}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4 6h16M4 12h16M4 18h16" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </button>
      </div>

      {open && (
        <div className="mobile-aside fixed inset-0 z-50 flex">
          <div className="w-72 p-6 border-r border-white/5 bg-dashboard">
            <div className="mb-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-600 to-indigo-500 shadow-md flex items-center justify-center">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 2L3 6v6c0 6 3.5 11 9 13 5.5-2 9-7 9-13V6l-9-4z" fill="white" opacity="0.95"/></svg>
                </div>
                <div>
                  <div className="text-white font-semibold">AegisNet</div>
                  <div className="text-xs text-slate-400">Autonomous agent demo</div>
                </div>
              </div>
            </div>

            <nav className="space-y-1 text-slate-300">
              <a href="/" className="nav-item active">Dashboard</a>
              <a href="/agents" className="nav-item">Agents</a>
              <a href="/events" className="nav-item">Events</a>
              <a href="/actions" className="nav-item">Actions</a>
              <a href="/settings" className="nav-item">Settings</a>
            </nav>

            <div className="mt-auto pt-6">
              <div className="rounded-xl p-4 bg-card-border border border-white/3">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-semibold text-white">System Status</div>
                    <div className="text-xs text-slate-400">Operational</div>
                  </div>
                  <div className="live-dot"></div>
                </div>
                <div className="mt-3 text-xs text-slate-400">All systems nominal</div>
              </div>
            </div>
          </div>

          <div className="flex-1 bg-black/40" onClick={() => setOpen(false)} />
        </div>
      )}
    </>
  );
}
