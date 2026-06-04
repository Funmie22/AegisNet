"use client";
import React from 'react';

export default function Error({ error }: { error: Error }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 text-slate-100 p-6">
      <div className="max-w-xl rounded-3xl border border-slate-800 bg-slate-900/90 p-10 text-center shadow-2xl shadow-black/30">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Application error</p>
        <h1 className="mt-4 text-4xl font-bold">Something went wrong</h1>
        <p className="mt-3 text-slate-400">{error.message}</p>
      </div>
    </div>
  );
}
