import { useState } from "react";

type Status = "ok" | "warn" | "error" | "unknown";

function StatusDot({ status }: { status: Status }) {
  const color =
    status === "ok"
      ? "bg-emerald-400"
      : status === "warn"
      ? "bg-amber-400"
      : status === "error"
      ? "bg-rose-500"
      : "bg-slate-500";

  return <span className={`inline-block h-2.5 w-2.5 rounded-full ${color}`} />;
}

export default function InputPanel() {
  // status (dummy for now)
  const [inverterStatus] = useState<Status>("ok");
  const [bmsStatus] = useState<Status>("ok");
  const [onlineStatus] = useState<Status>("warn");
  const [inverterConnected, setInverterConnected] = useState(false);

  // live values (dummy for now)
  const [batteryVoltage] = useState(52.3); // V
  const [batteryCurrent] = useState(45.2); // A
  const [batteryTemp] = useState(28.5); // °C
  const [batterySoc] = useState(78); // %
  const [inverterPower] = useState(4.6); // kW

  const batteryPowerKw = (batteryVoltage * batteryCurrent) / 1000;

  // control inputs (dummy for now)
  const [chargePower, setChargePower] = useState(5);
  const [dischargePower, setDischargePower] = useState(5);
  const [socUpper, setSocUpper] = useState(90);
  const [socLower, setSocLower] = useState(20);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const [chargeStart, setChargeStart] = useState(0);
  const [chargeEnd, setChargeEnd] = useState(24);

  const [dischargeStart, setDischargeStart] = useState(0);
  const [dischargeEnd, setDischargeEnd] = useState(24);

  const handleToggleInverter = () => {
    const next = !inverterConnected;
    setInverterConnected(next);
    setStatusMsg(next ? "Inverter connection ON" : "Inverter connection OFF");
  };

  const handleApplySettings = () => {
    setStatusMsg(
      `Applied settings: Pchg=${chargePower} kW, Pdis=${dischargePower} kW, ` +
        `SOC=${socLower}–${socUpper} %, ` +
        `Charge Time=${chargeStart}–${chargeEnd} hr, ` +
        `Discharge Time=${dischargeStart}–${dischargeEnd} hr, `
    );
  };

  return (
    <div className="flex flex-col gap-3 pb-2">
      {/* TOP: Status + connection switch */}
      <section className="rounded-lg border border-slate-800 bg-slate-900 px-3 py-2.5">
        <h2 className="mb-2 text-xs font-semibold text-slate-200 uppercase tracking-wide">
          Status
        </h2>

        <div className="space-y-1.5 text-xs">
          <StatusRow label="Inverter" status={inverterStatus} />
          <StatusRow label="BMS" status={bmsStatus} />
          <StatusRow label="Online" status={onlineStatus} />
        </div>

        <div className="mt-3 flex items-center justify-between">
          <span className="text-xs text-slate-400">Inverter connection</span>
          <button
            type="button"
            onClick={handleToggleInverter}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition ${
              inverterConnected ? "bg-emerald-500" : "bg-slate-600"
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-slate-950 shadow transition ${
                inverterConnected ? "translate-x-5" : "translate-x-1"
              }`}
            />
          </button>
        </div>
      </section>

      {/* MIDDLE: Latest values – Battery pack as vertical list */}
      <section className="rounded-lg border border-slate-800 bg-slate-900 px-3 py-2.5">
        <h2 className="mb-2 text-xs font-semibold text-slate-200 uppercase tracking-wide">
          System Overview
        </h2>

        <div className="mb-1 text-[0.7rem] font-medium text-slate-400">
          Battery pack
        </div>
        <div className="space-y-1.5 text-xs">
          <ValueRow label="Voltage" value={`${batteryVoltage.toFixed(1)} V`} />
          <ValueRow label="Current" value={`${batteryCurrent.toFixed(1)} A`} />
          <ValueRow label="Power" value={`${batteryPowerKw.toFixed(2)} kW`} />
          <ValueRow label="SOC" value={`${batterySoc.toFixed(0)} %`} />
          <ValueRow
            label="Temperature"
            value={`${batteryTemp.toFixed(1)} °C`}
          />
        </div>

        <div className="mt-3 mb-1 text-[0.7rem] font-medium text-slate-400">
          Inverter
        </div>
        <div className="space-y-1.5 text-xs">
          <ValueRow
            label="Output power"
            value={`${inverterPower.toFixed(2)} kW`}
          />
        </div>
      </section>

      {/* BOTTOM: control limits */}
      <section className="rounded-lg border border-slate-800 bg-slate-900 px-3 py-2.5">
        <h2 className="mb-2 text-xs font-semibold text-slate-200 uppercase tracking-wide">
          Control limits
        </h2>

        <div className="grid grid-cols-2 gap-2 text-xs">
          <LabeledNumberInput
            label="Charge Power"
            unit="kW"
            value={chargePower}
            onChange={setChargePower}
          />
          <LabeledNumberInput
            label="Discharge Power"
            unit="kW"
            value={dischargePower}
            onChange={setDischargePower}
          />
          <LabeledNumberInput
            label="SOC Upper"
            unit="%"
            value={socUpper}
            onChange={setSocUpper}
          />
          <LabeledNumberInput
            label="SOC Lower"
            unit="%"
            value={socLower}
            onChange={setSocLower}
          />
          <TimeRangeInput
            label="Charge Time Period"
            start={chargeStart}
            end={chargeEnd}
            onStartChange={setChargeStart}
            onEndChange={setChargeEnd}
          />

          <TimeRangeInput
            label="Discharge Time Period"
            start={dischargeStart}
            end={dischargeEnd}
            onStartChange={setDischargeStart}
            onEndChange={setDischargeEnd}
          />
        </div>

        <button
          type="button"
          onClick={handleApplySettings}
          className="mt-3 w-full rounded-md bg-sky-600 px-3 py-1.5 text-xs font-medium text-slate-50 hover:bg-sky-500"
        >
          Apply settings
        </button>

        {statusMsg && (
          <p className="mt-2 text-[0.7rem] text-slate-400">{statusMsg}</p>
        )}
      </section>
    </div>
  );
}

function StatusRow({ label, status }: { label: string; status: Status }) {
  const base =
    status === "ok"
      ? "OK"
      : status === "warn"
      ? "Warning"
      : status === "error"
      ? "Error"
      : "Unknown";

  const text =
    label === "Online" && status === "ok"
      ? "Online"
      : label === "Online" && status === "warn"
      ? "Degraded"
      : base;

  return (
    <div className="flex items-center justify-between">
      <span className="text-slate-300">{label}</span>
      <span className="flex items-center gap-1">
        <StatusDot status={status} />
        <span className="text-slate-400">{text}</span>
      </span>
    </div>
  );
}

function ValueRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-slate-300">{label}</span>
      <span className="font-mono text-xs text-slate-100">{value}</span>
    </div>
  );
}

type LabeledNumberInputProps = {
  label: string;
  unit?: string;
  value: number;
  onChange: (v: number) => void;
};

function LabeledNumberInput({
  label,
  unit,
  value,
  onChange,
}: LabeledNumberInputProps) {
  return (
    <label className="flex flex-col gap-0.5 text-xs">
      <span className="text-slate-300">{label}</span>
      <div className="flex items-center gap-1">
        <input
          type="number"
          className="h-7 w-full rounded border border-slate-700 bg-slate-950 px-1.5 text-xs font-mono text-slate-100 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
        />
        {unit && (
          <span className="w-8 text-[0.7rem] text-slate-500">{unit}</span>
        )}
      </div>
    </label>
  );
}

function TimeRangeInput({
  label,
  start,
  end,
  onStartChange,
  onEndChange,
}: {
  label: string;
  start: number;
  end: number;
  onStartChange: (v: number) => void;
  onEndChange: (v: number) => void;
}) {
  return (
    <label className="col-span-2 flex flex-col gap-0.5 text-xs">
      <span className="text-slate-300">{label}</span>
      <div className="flex items-center gap-2">
        <div className="flex w-full items-center gap-1">
          <input
            type="number"
            value={start}
            onChange={(e) => onStartChange(Number(e.target.value))}
            className="h-7 w-full rounded border border-slate-700 bg-slate-950 px-1.5 text-xs font-mono text-slate-100 focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
          />
          <span className="text-[0.7rem] text-slate-500">hr</span>
        </div>

        <span className="text-xs text-slate-500">→</span>

        <div className="flex w-full items-center gap-1">
          <input
            type="number"
            value={end}
            onChange={(e) => onEndChange(Number(e.target.value))}
            className="h-7 w-full rounded border border-slate-700 bg-slate-950 px-1.5 text-xs font-mono text-slate-100 focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
          />
          <span className="text-[0.7rem] text-slate-500">hr</span>
        </div>
      </div>
    </label>
  );
}
