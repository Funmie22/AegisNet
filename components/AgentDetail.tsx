import { AgentStatus } from "../lib/types";

type Props = {
  agent: AgentStatus | null;
  onClose: () => void;
};

export function AgentDetail({ agent, onClose }: Props) {
  if (!agent) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />
      <div className="relative z-10 w-full max-w-2xl rounded-2xl bg-slate-900/95 p-6">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-xl font-semibold text-white">{agent.name}</h3>
            <p className="text-sm text-slate-400">{agent.role} — {agent.status}</p>
          </div>
          <button onClick={onClose} className="text-slate-400">Close</button>
        </div>
        <div className="mt-4 space-y-2 text-sm text-slate-300">
          <p className="text-slate-400">{agent.description}</p>
          <div className="mt-4">
            <h4 className="text-sm font-semibold text-white">Memory</h4>
            <div className="mt-2 max-h-64 overflow-auto rounded-md border border-slate-800 bg-slate-950/80 p-3">
              {agent.memory.length === 0 ? (
                <p className="text-slate-500">No memory yet.</p>
              ) : (
                <ul className="space-y-2">
                  {agent.memory.map((m, idx) => (
                    <li key={idx} className="text-xs text-slate-300">{m}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
