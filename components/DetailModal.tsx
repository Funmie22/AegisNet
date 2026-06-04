import { ActionRecord, AgentStatus, EventRecord } from "../lib/types";

type DetailProps = {
  item: { type: "agent"; agent: AgentStatus } | { type: "event"; event: EventRecord } | { type: "action"; action: ActionRecord } | null;
  onClose: () => void;
};

export function DetailModal({ item, onClose }: DetailProps) {
  if (!item) return null;

  const title = item.type === "agent" ? item.agent.name : item.type === "event" ? item.event.title : item.action.title;
  const subtitle =
    item.type === "agent"
      ? item.agent.role
      : item.type === "event"
      ? item.event.source
      : item.action.agent;
  const description =
    item.type === "agent"
      ? item.agent.description
      : item.type === "event"
      ? item.event.summary
      : item.action.description;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="w-full max-w-2xl rounded-3xl bg-slate-950 p-6 text-slate-100 shadow-2xl shadow-black/40">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500">{item.type === "agent" ? "Agent detail" : item.type === "event" ? "Event detail" : "Action detail"}</p>
            <h2 className="mt-2 text-2xl font-semibold text-white">{title}</h2>
            <p className="mt-1 text-sm text-slate-400">{subtitle}</p>
          </div>
          <button onClick={onClose} className="rounded-full border border-slate-700 px-3 py-1 text-sm text-slate-400 hover:bg-slate-800">Close</button>
        </div>

        <div className="mt-6 space-y-4 text-slate-300">
          <p>{description}</p>
          {item.type === "agent" ? (
            <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
              <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Memory</p>
              <div className="mt-3 max-h-64 overflow-auto text-sm text-slate-300">
                {item.agent.memory.length === 0 ? (
                  <p className="text-slate-500">No memory captured yet.</p>
                ) : (
                  <ul className="space-y-2">
                    {item.agent.memory.map((entry, idx) => (
                      <li key={idx} className="leading-6">{entry}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ) : item.type === "event" ? (
            <div className="grid gap-3 rounded-2xl border border-slate-800 bg-slate-900/80 p-4 sm:grid-cols-2">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-slate-500">Severity</p>
                <p className="mt-2 text-white">{item.event.severity}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-slate-500">Timestamp</p>
                <p className="mt-2 text-white">{item.event.timestamp}</p>
              </div>
            </div>
          ) : (
            <div className="grid gap-3 rounded-2xl border border-slate-800 bg-slate-900/80 p-4 sm:grid-cols-2">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-slate-500">Outcome</p>
                <p className="mt-2 text-white">{item.action.outcome}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-slate-500">Timestamp</p>
                <p className="mt-2 text-white">{item.action.timestamp}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
