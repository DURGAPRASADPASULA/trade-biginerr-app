import React, { useState } from "react";
import { Calculator, ShieldAlert } from "lucide-react";

export function RiskCalculator() {
  const [capital, setCapital] = useState(100000);
  const [riskPct, setRiskPct] = useState(1);
  const [entry, setEntry] = useState(500);
  const [stopLoss, setStopLoss] = useState(480);
  const [target, setTarget] = useState(550);

  const riskRupees = Math.max(0, (capital * riskPct) / 100);
  const riskPerShare = Math.abs(entry - stopLoss);
  const maxShares =
    riskPerShare > 0 ? Math.floor(riskRupees / riskPerShare) : 0;
  const rewardPerShare = Math.abs(target - entry);
  const rrRatio =
    riskPerShare > 0 ? (rewardPerShare / riskPerShare).toFixed(2) : "0.00";
  const potentialProfit = maxShares * rewardPerShare;

  return (
    <section id="calculator" className="py-16 border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-widest text-amber-400">
              Discipline First
            </p>
            <h2 className="mt-1 text-3xl sm:text-4xl font-bold text-white">
              Position Size &amp; Risk Calculator
            </h2>
            <p className="mt-3 text-sm text-slate-400 leading-relaxed">
              Professional traders calculate exact share quantity before entering
              any setup so one bad trade never wipes out their account.
            </p>
            <div className="mt-5 flex items-start gap-3 rounded-xl border border-amber-500/25 bg-amber-500/5 p-4 text-xs text-amber-200">
              <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span>
                Rule of thumb: keep risk per trade between <strong>1%–2%</strong>{" "}
                and look for setups with Risk-to-Reward of at least{" "}
                <strong>1 : 2</strong>.
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-2xl border border-slate-800 bg-[#0D1422] p-6">
            <div className="flex items-center gap-2 mb-5 text-sm font-bold text-white">
              <Calculator className="w-4 h-4 text-emerald-400" />
              <span>Calculate Safe Position Size</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs text-slate-400 mb-1">
                  Capital (₹)
                </label>
                <input
                  type="number"
                  value={capital}
                  onChange={(e) => setCapital(Number(e.target.value) || 0)}
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-sm text-white"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">
                  Risk % per Trade
                </label>
                <input
                  type="number"
                  step="0.5"
                  value={riskPct}
                  onChange={(e) => setRiskPct(Number(e.target.value) || 0)}
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-sm text-white"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">
                  Entry Price (₹)
                </label>
                <input
                  type="number"
                  value={entry}
                  onChange={(e) => setEntry(Number(e.target.value) || 0)}
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-sm text-white"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">
                  Stop-Loss (₹)
                </label>
                <input
                  type="number"
                  value={stopLoss}
                  onChange={(e) => setStopLoss(Number(e.target.value) || 0)}
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-sm text-white"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">
                  Target Price (₹)
                </label>
                <input
                  type="number"
                  value={target}
                  onChange={(e) => setTarget(Number(e.target.value) || 0)}
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-sm text-white"
                />
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 border-t border-slate-800 pt-5">
              <div>
                <div className="text-[11px] text-slate-400 uppercase">Max Qty</div>
                <div className="font-mono text-2xl font-bold text-emerald-400">
                  {maxShares}
                </div>
              </div>
              <div>
                <div className="text-[11px] text-slate-400 uppercase">
                  Max Risk (₹)
                </div>
                <div className="font-mono text-xl font-bold text-rose-400">
                  ₹{riskRupees.toLocaleString("en-IN")}
                </div>
              </div>
              <div>
                <div className="text-[11px] text-slate-400 uppercase">
                  Target Profit
                </div>
                <div className="font-mono text-xl font-bold text-sky-400">
                  ₹{potentialProfit.toLocaleString("en-IN")}
                </div>
              </div>
              <div>
                <div className="text-[11px] text-slate-400 uppercase">
                  Risk : Reward
                </div>
                <div className="font-mono text-xl font-bold text-amber-300">
                  1 : {rrRatio}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
