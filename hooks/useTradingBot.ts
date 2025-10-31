'use client';

import { useEffect, useMemo, useState } from "react";
import { generateSyntheticSeries } from "@/lib/data";
import { runBacktest } from "@/lib/strategy";
import type { BacktestResult, StrategyParams } from "@/lib/types";

const DEFAULT_PARAMS: StrategyParams = {
  fastLength: 9,
  slowLength: 34,
  rsiLength: 13,
  rsiUpper: 57,
  rsiLower: 43,
  riskReward: 1.9,
  maxConcurrent: 2,
  trailingStop: 0.012
};

export function useTradingBot() {
  const [params, setParams] = useState<StrategyParams>(DEFAULT_PARAMS);
  const [result, setResult] = useState<BacktestResult | null>(null);

  const data = useMemo(() => generateSyntheticSeries(720), []);

  useEffect(() => {
    const nextResult = runBacktest(data, params);
    setResult(nextResult);
  }, [data, params]);

  const updateParam = <K extends keyof StrategyParams>(key: K, value: StrategyParams[K]) => {
    setParams((prev) => ({
      ...prev,
      [key]: value
    }));
  };

  return {
    params,
    setParams,
    updateParam,
    result,
    data
  };
}
