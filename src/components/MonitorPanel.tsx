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
      <div className="flex h-full flex-col rounded-lg border border-slate-200  p-3">
        <div className="flex min-h-0 flex-1 flex-col gap-3">
          {/* Inverter Power card */}
          <div className="flex min-h-0 flex-1 flex-col rounded-md border border-slate-200 bg-white p-3">
            <header className="mb-2 flex items-center justify-center">
              <h2 className="text-sm font-semibold text-slate-700 text-center">
                Inverter Power
              </h2>
            </header>

            <div className="min-h-0 flex-1">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={powerData}
                  margin={{ top: 8, right: 16, left: 8, bottom: 24 }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis
                    dataKey="t"
                    tick={{ fontSize: 10, fill: "#64748b" }}
                    label={{
                      value: "Time",
                      position: "insideBottom",
                      offset: -4,
                      fill: "#64748b",
                      fontSize: 10,
                    }}
                  />
                  <YAxis
                    unit=" kW"
                    tick={{ fontSize: 10, fill: "#64748b" }}
                    label={{
                      value: "Power (kW)",
                      angle: -90,
                      position: "insideLeft",
                      offset: 10,
                      fill: "#64748b",
                      fontSize: 10,
                    }}
                  />
                  <Tooltip
                    contentStyle={{ fontSize: "0.75rem" }}
                    labelStyle={{ fontSize: "0.75rem" }}
                  />
                  <Line
                    type="monotone"
                    dataKey="power"
                    name="Power"
                    stroke="#2563eb"
                    strokeWidth={2}
                    dot={{ r: 2 }}
                    activeDot={{ r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Battery SOC card */}
          <div className="flex min-h-0 flex-1 flex-col rounded-md border border-slate-200 bg-white p-3">
            <header className="mb-2 flex items-center justify-center">
              <h2 className="text-sm font-semibold text-slate-700 text-center">
                Battery SOC
              </h2>
            </header>

            <div className="min-h-0 flex-1">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={socData}
                  margin={{ top: 8, right: 16, left: 8, bottom: 24 }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis
                    dataKey="t"
                    tick={{ fontSize: 10, fill: "#64748b" }}
                    label={{
                      value: "Time",
                      position: "insideBottom",
                      offset: -4,
                      fill: "#64748b",
                      fontSize: 10,
                    }}
                  />
                  <YAxis
                    unit=" %"
                    domain={[60, 100]}
                    tick={{ fontSize: 10, fill: "#64748b" }}
                    label={{
                      value: "State of Charge (%)",
                      angle: -90,
                      position: "insideLeft",
                      offset: 10,
                      fill: "#64748b",
                      fontSize: 10,
                    }}
                  />
                  <Tooltip
                    contentStyle={{ fontSize: "0.75rem" }}
                    labelStyle={{ fontSize: "0.75rem" }}
                  />
                  <Line
                    type="monotone"
                    dataKey="soc"
                    name="SOC"
                    stroke="#16a34a"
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
