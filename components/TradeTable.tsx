'use client';

import type { Trade } from "@/lib/types";

type TradeTableProps = {
  trades: Trade[];
};

export function TradeTable({ trades }: TradeTableProps) {
  return (
    <section className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6 shadow-lg shadow-black/30">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-100">Recent Executions</h2>
        <span className="text-xs uppercase tracking-wide text-slate-500">
          {trades.length} trades
        </span>
      </div>
      <div className="mt-4 overflow-x-auto">
        <table className="min-w-full text-left text-sm text-slate-300">
          <thead className="text-xs uppercase tracking-wider text-slate-500">
            <tr>
              <th className="px-3 py-2">Direction</th>
              <th className="px-3 py-2">Entry</th>
              <th className="px-3 py-2">Exit</th>
              <th className="px-3 py-2">Return</th>
              <th className="px-3 py-2">Holding</th>
              <th className="px-3 py-2">Outcome</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {trades.slice(-12).reverse().map((trade) => (
              <tr key={trade.id} className="hover:bg-slate-800/30">
                <td className="px-3 py-2 font-medium capitalize text-slate-200">
                  {trade.direction}
                </td>
                <td className="px-3 py-2 text-slate-400">
                  {trade.entryPrice.toFixed(2)}
                  <span className="ml-2 text-xs text-slate-500">
                    {new Date(trade.entryTime).toLocaleString()}
                  </span>
                </td>
                <td className="px-3 py-2 text-slate-400">
                  {trade.exitPrice.toFixed(2)}
                  <span className="ml-2 text-xs text-slate-500">
                    {new Date(trade.exitTime).toLocaleString()}
                  </span>
                </td>
                <td
                  className={`px-3 py-2 font-semibold ${
                    trade.returnPct >= 0 ? "text-emerald-400" : "text-rose-400"
                  }`}
                >
                  {trade.returnPct.toFixed(2)}%
                </td>
                <td className="px-3 py-2 text-slate-400">{trade.holdingPeriods} bars</td>
                <td className="px-3 py-2 text-slate-400 capitalize">{trade.reason}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
