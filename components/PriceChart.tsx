'use client';

import { scaleLinear } from "d3-scale";
import { normalizeForChart } from "@/lib/indicators";
import type { BacktestResult, Candle } from "@/lib/types";

type PriceChartProps = {
  candles: Candle[];
  result: BacktestResult | null;
};

function buildPath(points: { x: number; y: number }[]) {
  if (!points.length) return "";
  return points
    .map((point, index) =>
      `${index === 0 ? "M" : "L"}${point.x.toFixed(2)},${(1 - point.y).toFixed(2)}`
    )
    .join(" ");
}

export function PriceChart({ candles, result }: PriceChartProps) {
  const pricePointsRaw = normalizeForChart(candles);
  const xScale = scaleLinear()
    .domain([0, Math.max(pricePointsRaw.length - 1, 1)])
    .range([0, 1]);
  const pricePoints = pricePointsRaw.map((point) => ({
    x: xScale(point.x),
    y: point.y
  }));
  const pricePath = buildPath(pricePoints);

  let equityPath = "";
  if (result?.equityCurve?.length) {
    const equityXs = scaleLinear()
      .domain([0, Math.max(result.equityCurve.length - 1, 1)])
      .range([0, 1]);
    const equityYs = scaleLinear()
      .domain([
        Math.min(...result.equityCurve.map((p) => p.value)),
        Math.max(...result.equityCurve.map((p) => p.value))
      ])
      .range([0, 1]);

    equityPath = buildPath(
      result.equityCurve.map((point, index) => ({
        x: equityXs(index),
        y: equityYs(point.value)
      }))
    );
  }

  return (
    <section className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6 shadow-lg shadow-black/30">
      <h2 className="text-lg font-semibold text-slate-100">Synthetic Market Regime</h2>
      <p className="mt-1 text-sm text-slate-400">
        Price action (blue) vs. adaptive equity progression (violet). Drag sliders to reshape
        behavior.
      </p>
      <div className="mt-6">
        <svg
          viewBox="0 0 1 1"
          className="h-72 w-full rounded-2xl bg-slate-950/60 ring-1 ring-slate-800"
          preserveAspectRatio="none"
        >
          <path
            d={pricePath}
            fill="none"
            stroke="url(#priceGradient)"
            strokeWidth={0.01}
            vectorEffect="non-scaling-stroke"
          />
          <path
            d={equityPath}
            fill="none"
            stroke="url(#equityGradient)"
            strokeWidth={0.01}
            vectorEffect="non-scaling-stroke"
          />
          <defs>
            <linearGradient id="priceGradient" gradientTransform="rotate(90)">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#2563eb" />
            </linearGradient>
            <linearGradient id="equityGradient" gradientTransform="rotate(90)">
              <stop offset="0%" stopColor="#a855f7" />
              <stop offset="100%" stopColor="#ec4899" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </section>
  );
}
