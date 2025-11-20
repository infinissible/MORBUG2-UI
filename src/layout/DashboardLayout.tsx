import InputPanel from "../components/InputPanel";
import MonitorPanel from "../components/MonitorPanel";

export default function DashboardLayout() {
  return (
    <div className="flex bg-slate-50 text-slate-900">
      {/* LEFT PANEL */}
      <aside className="flex w-[360px] flex-col border-r border-slate-200 bg-white">
        <header className="flex items-center justify-between px-4 py-3">
          <h1 className="text-lg font-semibold tracking-tight">
            MORBUG2 Dashboard
          </h1>
          <span className="text-xs text-slate-500">Energy trailer</span>
        </header>

        <div className="px-4 pb-3">
          <InputPanel />
        </div>
      </aside>

      {/* RIGHT PANEL */}
      <main className="flex flex-1 flex-col">
        <header className="flex items-center justify-center border-b border-slate-200 px-4 py-3 bg-white">
          <h1 className="text-lg font-semibold tracking-tight">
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
