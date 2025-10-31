'use client';

import type { StrategyParams } from "@/lib/types";

type ParameterFormProps = {
  params: StrategyParams;
  onChange: <K extends keyof StrategyParams>(key: K, value: StrategyParams[K]) => void;
};

const sliders: {
  key: keyof StrategyParams;
  label: string;
  min: number;
  max: number;
  step: number;
  formatter?: (value: number) => string;
}[] = [
  { key: "fastLength", label: "Fast Average", min: 2, max: 20, step: 1 },
  { key: "slowLength", label: "Slow Average", min: 10, max: 100, step: 1 },
  { key: "rsiLength", label: "RSI Length", min: 5, max: 30, step: 1 },
  { key: "rsiUpper", label: "RSI Upper Threshold", min: 50, max: 80, step: 1 },
  { key: "rsiLower", label: "RSI Lower Threshold", min: 20, max: 50, step: 1 },
  { key: "riskReward", label: "Risk / Reward", min: 1, max: 3, step: 0.1 },
  { key: "maxConcurrent", label: "Max Concurrent Trades", min: 1, max: 5, step: 1 },
  {
    key: "trailingStop",
    label: "Trailing Stop",
    min: 0,
    max: 0.05,
    step: 0.002,
    formatter: (value) => `${(value * 100).toFixed(1)}%`
  }
];

export function ParameterForm({ params, onChange }: ParameterFormProps) {
  return (
    <section className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6 shadow-lg shadow-black/30">
      <h2 className="text-lg font-semibold text-slate-100">Adaptive Signal Parameters</h2>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {sliders.map((slider) => (
          <label key={slider.key} className="flex flex-col gap-2">
            <span className="text-sm text-slate-300">{slider.label}</span>
            <input
              type="range"
              min={slider.min}
              max={slider.max}
              step={slider.step}
              value={params[slider.key] as number}
              onChange={(event) => onChange(slider.key, Number(event.target.value))}
              className="accent-primary-500"
            />
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>{slider.min}</span>
              <span>
                {slider.formatter
                  ? slider.formatter(params[slider.key] as number)
                  : (params[slider.key] as number).toFixed(
                      slider.step >= 1 ? 0 : 1
                    )}
              </span>
              <span>{slider.max}</span>
            </div>
          </label>
        ))}
      </div>
    </section>
  );
}
