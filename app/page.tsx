'use client';

import { useMemo } from "react";
import { ParameterForm } from "@/components/ParameterForm";
import { PriceChart } from "@/components/PriceChart";
import { TradeTable } from "@/components/TradeTable";
import { MetricCard } from "@/components/MetricCard";
import { useTradingBot } from "@/hooks/useTradingBot";

export default function Page() {
  const { params, updateParam, result, data } = useTradingBot();

  type MetricDescriptor = {
    label: string;
    value: string;
    accent: "positive" | "negative" | "neutral";
  };

  const metrics = useMemo<MetricDescriptor[]>(() => {
    if (!result) {
      return [
        { label: "Win Ratio", value: "0%", accent: "neutral" },
        { label: "Net Return", value: "0%", accent: "neutral" },
        { label: "Max Drawdown", value: "0%", accent: "neutral" },
        { label: "Profit Factor", value: "0.00", accent: "neutral" },
        { label: "Expectancy", value: "$0.00", accent: "neutral" },
        { label: "Sharpe Ratio", value: "0.00", accent: "neutral" }
      ];
    }

    const winAccent = result.winRate >= 65 ? "positive" : result.winRate >= 50 ? "neutral" : "negative";
    const netAccent = result.netReturnPct >= 0 ? "positive" : "negative";
    const drawdownAccent = result.maxDrawdownPct <= 15 ? "positive" : "negative";
    const expectancyAccent = result.expectancy >= 0 ? "positive" : "negative";

    return [
      { label: "Win Ratio", value: `${result.winRate.toFixed(2)}%`, accent: winAccent },
      { label: "Net Return", value: `${result.netReturnPct.toFixed(2)}%`, accent: netAccent },
      { label: "Max Drawdown", value: `${result.maxDrawdownPct.toFixed(2)}%`, accent: drawdownAccent },
      { label: "Profit Factor", value: result.profitFactor.toFixed(2), accent: netAccent },
      { label: "Expectancy", value: `$${result.expectancy.toFixed(2)}`, accent: expectancyAccent },
      { label: "Sharpe Ratio", value: result.sharpe.toFixed(2), accent: result.sharpe >= 1 ? "positive" : "neutral" }
    ];
  }, [result]);

  return (
    <>
      <header className="space-y-6">
        <span className="inline-flex items-center gap-2 rounded-full border border-primary-500/40 bg-primary-500/10 px-4 py-1 text-xs uppercase tracking-widest text-primary-200">
          Adaptive Edge Engine
        </span>
        <div>
          <h1 className="text-4xl font-semibold tracking-tight text-slate-50 md:text-5xl">
            Multi-Regime Trading Automation
          </h1>
          <p className="mt-4 max-w-2xl text-base text-slate-400 md:text-lg">
            Stress-test entries, adjust response curves, and monitor the adaptive engine&apos;s
            resilience metrics in real time. Recalibrate the signal stack to pursue asymmetric
            performance.
          </p>
        </div>
      </header>

      <section className="grid gap-6 md:grid-cols-3">
        {metrics.map((metric) => (
          <MetricCard
            key={metric.label}
            label={metric.label}
            value={metric.value}
            accent={metric.accent}
          />
        ))}
      </section>

      <PriceChart candles={data} result={result} />

      <ParameterForm params={params} onChange={updateParam} />

      <TradeTable trades={result?.trades ?? []} />
    </>
  );
}
