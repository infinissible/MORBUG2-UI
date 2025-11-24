// src/components/MonitorPanel/MonitorPanel.tsx
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const powerData = [
  { t: "10:00", power: 2.5 },
  { t: "10:05", power: 3.1 },
  { t: "10:10", power: 4.0 },
  { t: "10:15", power: 4.8 },
  { t: "10:20", power: 3.9 },
  { t: "10:25", power: 4.3 },
];

const socData = [
  { t: "10:00", soc: 72 },
  { t: "10:05", soc: 73 },
  { t: "10:10", soc: 74 },
  { t: "10:15", soc: 75 },
  { t: "10:20", soc: 76 },
  { t: "10:25", soc: 77 },
];

export default function MonitorPanel() {
  return (
    <div className="flex-1 min-h-0">
      {/* OUTER window */}
      <div className="flex h-full flex-col rounded-lg border border-slate-800 bg-slate-900 p-3">
        <div className="flex min-h-0 flex-1 flex-col gap-3">
          {/* Inverter Power card */}
          <div className="flex min-h-0 flex-1 flex-col rounded-md border border-slate-800 bg-slate-950/60 p-3">
            <header className="mb-2 flex items-center justify-center">
              <h2 className="text-xs font-semibold text-slate-200 tracking-wide uppercase text-center">
                Inverter Power
              </h2>
            </header>

            <div className="min-h-0 flex-1">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={powerData}
                  margin={{ top: 8, right: 16, left: 8, bottom: 24 }}
                >
                  <CartesianGrid stroke="#1f2937" strokeDasharray="3 3" />
                  <XAxis
                    dataKey="t"
                    tick={{ fontSize: 10, fill: "#9ca3af" }}
                    tickLine={{ stroke: "#4b5563" }}
                    axisLine={{ stroke: "#4b5563" }}
                    label={{
                      value: "Time",
                      position: "insideBottom",
                      offset: -4,
                      fill: "#9ca3af",
                      fontSize: 10,
                    }}
                  />
                  <YAxis
                    unit=" kW"
                    tick={{ fontSize: 10, fill: "#9ca3af" }}
                    tickLine={{ stroke: "#4b5563" }}
                    axisLine={{ stroke: "#4b5563" }}
                    label={{
                      value: "Power (kW)",
                      angle: -90,
                      position: "insideLeft",
                      offset: 10,
                      fill: "#9ca3af",
                      fontSize: 10,
                    }}
                  />
                  <Tooltip
                    contentStyle={{
                      fontSize: "0.75rem",
                      backgroundColor: "#020617",
                      borderColor: "#1f2937",
                    }}
                    labelStyle={{ fontSize: "0.75rem", color: "#e5e7eb" }}
                  />
                  <Line
                    type="monotone"
                    dataKey="power"
                    name="Power"
                    stroke="#38bdf8" // sky-400
                    strokeWidth={2}
                    dot={{ r: 2 }}
                    activeDot={{ r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Battery SOC card */}
          <div className="flex min-h-0 flex-1 flex-col rounded-md border border-slate-800 bg-slate-950/60 p-3">
            <header className="mb-2 flex items-center justify-center">
              <h2 className="text-xs font-semibold text-slate-200 tracking-wide uppercase text-center">
                Battery SOC
              </h2>
            </header>

            <div className="min-h-0 flex-1">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={socData}
                  margin={{ top: 8, right: 16, left: 8, bottom: 24 }}
                >
                  <CartesianGrid stroke="#1f2937" strokeDasharray="3 3" />
                  <XAxis
                    dataKey="t"
                    tick={{ fontSize: 10, fill: "#9ca3af" }}
                    tickLine={{ stroke: "#4b5563" }}
                    axisLine={{ stroke: "#4b5563" }}
                    label={{
                      value: "Time",
                      position: "insideBottom",
                      offset: -4,
                      fill: "#9ca3af",
                      fontSize: 10,
                    }}
                  />
                  <YAxis
                    unit=" %"
                    domain={[60, 100]}
                    tick={{ fontSize: 10, fill: "#9ca3af" }}
                    tickLine={{ stroke: "#4b5563" }}
                    axisLine={{ stroke: "#4b5563" }}
                    label={{
                      value: "State of Charge (%)",
                      angle: -90,
                      position: "insideLeft",
                      offset: 10,
                      fill: "#9ca3af",
                      fontSize: 10,
                    }}
                  />
                  <Tooltip
                    contentStyle={{
                      fontSize: "0.75rem",
                      backgroundColor: "#020617",
                      borderColor: "#1f2937",
                    }}
                    labelStyle={{ fontSize: "0.75rem", color: "#e5e7eb" }}
                  />
                  <Line
                    type="monotone"
                    dataKey="soc"
                    name="SOC"
                    stroke="#22c55e" // emerald-500
                    strokeWidth={2}
                    dot={{ r: 2 }}
                    activeDot={{ r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
