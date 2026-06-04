import '../styles/globals.css';
import React from 'react';
import MobileShell from '../components/MobileShell';

export const metadata = {
  title: 'AegisNet Demo',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="app-shell min-h-screen flex bg-dashboard">
          <div className="hidden md:block w-72 flex-shrink-0 p-6 border-r border-white/5">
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

          <main className="flex-1 p-8 md:p-8">{children}</main>

          <MobileShell />
        </div>
      </body>
    </html>
  );
}
