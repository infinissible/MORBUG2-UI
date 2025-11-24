import InputPanel from "../components/InputPanel";
import MonitorPanel from "../components/MonitorPanel";

export default function DashboardLayout() {
  return (
    <div className="flex bg-slate-950 text-slate-100">
      {/* LEFT PANEL */}
      <aside className="flex w-[360px] flex-col border-r border-slate-800 bg-slate-900">
        <header className="flex items-center justify-between px-4 py-3 border-b border-slate-80">
          <h1 className="text-lg font-semibold tracking-tight">
            MORBUG2 Dashboard
          </h1>
          <span className="text-sm uppercase tracking-wide text-slate-400">
            Energy trailer
          </span>
        </header>

        <div className="px-4 pb-3">
          <InputPanel />
        </div>
      </aside>

      {/* RIGHT PANEL */}
      <main className="flex flex-1 flex-col">
        <header className="flex items-center justify-center border-b border-slate-800 bg-slate-900 px-4 py-3">
          <h1 className="text-lg font-semibold tracking-tight text-slate-100">
            Performance Overview
          </h1>
        </header>

        <div className="flex flex-1 flex-col p-4">
          <MonitorPanel />
        </div>
      </main>
    </div>
  );
}
