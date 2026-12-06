import React, { useEffect, useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Pause,
  Play,
  RotateCcw,
  StepForward,
  Wallet,
} from "lucide-react";
import {
  generateInitialCandles,
  generateNextCandle,
  MARKET_ASSETS,
  type Candle,
  type MarketAsset,
} from "../data/tradingData";
import { CandlestickChart } from "./CandlestickChart";

interface Position {
  symbol: string;
  qty: number;
  avgPrice: number;
}

interface TradeLog {
  id: string;
  time: string;
  symbol: string;
  side: "BUY" | "SELL";
  qty: number;
  price: number;
}

const INITIAL_CASH = 100000;

export function PaperTradingLab() {
  const [selectedAsset, setSelectedAsset] = useState<MarketAsset>(
    MARKET_ASSETS[0]
  );
  const [candlesByAsset, setCandlesByAsset] = useState<Record<string, Candle[]>>(
    () => {
      const map: Record<string, Candle[]> = {};
      for (const a of MARKET_ASSETS) {
        map[a.symbol] = generateInitialCandles(a.basePrice, a.volatility);
      }
      return map;
    }
  );
  const [liveRunning, setLiveRunning] = useState(true);
  const [cash, setCash] = useState<number>(INITIAL_CASH);
  const [positions, setPositions] = useState<Record<string, Position>>({});
  const [trades, setTrades] = useState<TradeLog[]>([]);
  const [qtyInput, setQtyInput] = useState<number>(1);
  const [feedback, setFeedback] = useState<string | null>(null);

  const stepMarket = () => {
    setCandlesByAsset((prev) => {
      const next: Record<string, Candle[]> = {};
      for (const asset of MARKET_ASSETS) {
        const list = prev[asset.symbol];
        const nextCandle = generateNextCandle(
          list[list.length - 1],
          asset.volatility
        );
        next[asset.symbol] = [...list.slice(1), nextCandle];
      }
      return next;
    });
  };

  useEffect(() => {
    if (!liveRunning) return;
    const id = window.setInterval(stepMarket, 2400);
    return () => window.clearInterval(id);
  }, [liveRunning]);

  const candles = candlesByAsset[selectedAsset.symbol];
  const currentCandle = candles[candles.length - 1];
  const firstCandle = candles[0];
  const currentPrice = currentCandle.close;
  const pctChange =
    ((currentPrice - firstCandle.open) / firstCandle.open) * 100;

  const showToast = (msg: string) => {
    setFeedback(msg);
    window.setTimeout(() => setFeedback(null), 2600);
  };

  const handleBuy = () => {
    const qty = Math.max(1, Math.floor(qtyInput));
    const cost = qty * currentPrice;
    if (cost > cash) {
      showToast("Insufficient virtual cash — reduce quantity or reset simulator.");
      return;
    }
    setCash((prev) => Number((prev - cost).toFixed(2)));
    setPositions((prev) => {
      const existing = prev[selectedAsset.symbol];
      if (!existing) {
        return {
          ...prev,
          [selectedAsset.symbol]: {
            symbol: selectedAsset.symbol,
            qty,
            avgPrice: currentPrice,
          },
        };
      }
      const totalQty = existing.qty + qty;
      const weightedAvg =
        (existing.qty * existing.avgPrice + cost) / totalQty;
      return {
        ...prev,
        [selectedAsset.symbol]: {
          symbol: selectedAsset.symbol,
          qty: totalQty,
          avgPrice: Number(weightedAvg.toFixed(2)),
        },
      };
    });
    setTrades((prev) => [
      {
        id: `${Date.now()}-buy`,
        time: new Date().toLocaleTimeString(),
        symbol: selectedAsset.symbol,
        side: "BUY",
        qty,
        price: currentPrice,
      },
      ...prev.slice(0, 7),
    ]);
    showToast(`Bought ${qty} ${selectedAsset.symbol} @ ₹${currentPrice.toFixed(2)}`);
  };

  const handleSell = () => {
    const qty = Math.max(1, Math.floor(qtyInput));
    const existing = positions[selectedAsset.symbol];
    if (!existing || existing.qty < qty) {
      showToast(`Not enough ${selectedAsset.symbol} units held to sell.`);
      return;
    }
    const proceeds = qty * currentPrice;
    setCash((prev) => Number((prev + proceeds).toFixed(2)));
    setPositions((prev) => {
      const copy = { ...prev };
      const remaining = existing.qty - qty;
      if (remaining <= 0) {
        delete copy[selectedAsset.symbol];
      } else {
        copy[selectedAsset.symbol] = { ...existing, qty: remaining };
      }
      return copy;
    });
    setTrades((prev) => [
      {
        id: `${Date.now()}-sell`,
        time: new Date().toLocaleTimeString(),
        symbol: selectedAsset.symbol,
        side: "SELL",
        qty,
        price: currentPrice,
      },
      ...prev.slice(0, 7),
    ]);
    showToast(`Sold ${qty} ${selectedAsset.symbol} @ ₹${currentPrice.toFixed(2)}`);
  };

  const handleReset = () => {
    setCash(INITIAL_CASH);
    setPositions({});
    setTrades([]);
    showToast("Demo account reset to ₹1,00,000");
  };

  const holdingsValue = Object.values(positions).reduce((sum, pos) => {
    const list = candlesByAsset[pos.symbol];
    const last = list[list.length - 1].close;
    return sum + pos.qty * last;
  }, 0);

  const totalEquity = cash + holdingsValue;
  const netPnl = totalEquity - INITIAL_CASH;
  const activeHolding = positions[selectedAsset.symbol];

  return (
    <section id="simulator" className="py-16 border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
              Practice Without Risk
            </p>
            <h2 className="mt-1 text-3xl sm:text-4xl font-bold text-white">
              Paper Trading Sandbox
            </h2>
            <p className="mt-2 text-sm text-slate-400 max-w-xl">
              Select a simulated asset, watch real-time candlestick price action,
              and practice executing Buy &amp; Sell orders using ₹1,00,000 in virtual capital.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setLiveRunning((p) => !p)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-medium text-slate-200 hover:border-emerald-500/50"
            >
              {liveRunning ? (
                <>
                  <Pause className="w-3.5 h-3.5 text-amber-400" />
                  <span>Pause Feed</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Resume Feed</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={stepMarket}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-medium text-slate-200 hover:border-sky-500/50"
            >
              <StepForward className="w-3.5 h-3.5 text-sky-400" />
              <span>Next Candle</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-medium text-slate-300 hover:border-rose-500/50"
            >
              <RotateCcw className="w-3.5 h-3.5 text-rose-400" />
              <span>Reset ₹1L</span>
            </button>
          </div>
        </div>

        {/* Account summary bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="rounded-xl border border-slate-800 bg-[#0D1422] p-4">
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <Wallet className="w-4 h-4 text-emerald-400" />
              <span>Virtual Cash</span>
            </div>
            <div className="mt-1 font-mono text-xl font-bold text-white">
              ₹{cash.toLocaleString("en-IN", { maximumFractionDigits: 2 })}
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-[#0D1422] p-4">
            <div className="text-xs text-slate-400">Holdings Value</div>
            <div className="mt-1 font-mono text-xl font-bold text-white">
              ₹{holdingsValue.toLocaleString("en-IN", { maximumFractionDigits: 2 })}
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-[#0D1422] p-4">
            <div className="text-xs text-slate-400">Total Equity</div>
            <div className="mt-1 font-mono text-xl font-bold text-sky-300">
              ₹{totalEquity.toLocaleString("en-IN", { maximumFractionDigits: 2 })}
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-[#0D1422] p-4">
            <div className="text-xs text-slate-400">Simulated Net P&amp;L</div>
            <div
              className={`mt-1 font-mono text-xl font-bold ${
                netPnl >= 0 ? "text-emerald-400" : "text-rose-400"
              }`}
            >
              {netPnl >= 0 ? "+" : ""}₹
              {netPnl.toLocaleString("en-IN", { maximumFractionDigits: 2 })}
            </div>
          </div>
        </div>

        {/* Asset tabs */}
        <div className="flex flex-wrap gap-2 mb-5">
          {MARKET_ASSETS.map((asset) => {
            const active = asset.symbol === selectedAsset.symbol;
            return (
              <button
                key={asset.symbol}
                type="button"
                onClick={() => setSelectedAsset(asset)}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                  active
                    ? "bg-emerald-500 text-slate-950"
                    : "border border-slate-800 bg-slate-900/70 text-slate-300 hover:border-slate-600"
                }`}
              >
                {asset.symbol} · {asset.category}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Chart */}
          <div className="lg:col-span-8 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 px-1">
              <div>
                <h3 className="text-lg font-bold text-white">
                  {selectedAsset.name}
                </h3>
                <p className="text-xs text-slate-400">
                  {selectedAsset.description}
                </p>
              </div>
              <div className="text-right">
                <div className="font-mono text-2xl font-bold text-white">
                  ₹{currentPrice.toLocaleString("en-IN", { maximumFractionDigits: 2 })}
                </div>
                <div
                  className={`inline-flex items-center gap-0.5 font-mono text-xs font-semibold ${
                    pctChange >= 0 ? "text-emerald-400" : "text-rose-400"
                  }`}
                >
                  {pctChange >= 0 ? (
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  ) : (
                    <ArrowDownRight className="w-3.5 h-3.5" />
                  )}
                  <span>{pctChange.toFixed(2)}% session</span>
                </div>
              </div>
            </div>

            <CandlestickChart candles={candles} symbol={selectedAsset.symbol} />
          </div>

          {/* Order Ticket & Recent Trades */}
          <div className="lg:col-span-4 space-y-4">
            <div className="rounded-xl border border-slate-800 bg-[#0D1422] p-5">
              <h4 className="text-sm font-bold uppercase tracking-wider text-white">
                Demo Order Ticket
              </h4>
              <p className="mt-1 text-xs text-slate-400">
                Held {selectedAsset.symbol}:{" "}
                <span className="font-mono text-white">
                  {activeHolding ? `${activeHolding.qty} units` : "0 units"}
                </span>
              </p>

              <div className="mt-4">
                <label className="block text-xs text-slate-400 mb-1.5">
                  Quantity
                </label>
                <input
                  type="number"
                  min={1}
                  value={qtyInput}
                  onChange={(e) => setQtyInput(Number(e.target.value) || 1)}
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-sm text-white focus:border-emerald-500 focus:outline-none"
                />
                <p className="mt-1.5 font-mono text-[11px] text-slate-400">
                  Order Value: ₹
                  {(Math.max(1, qtyInput) * currentPrice).toLocaleString(
                    "en-IN",
                    { maximumFractionDigits: 2 }
                  )}
                </p>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={handleBuy}
                  className="rounded-lg bg-emerald-500 hover:bg-emerald-400 px-4 py-2.5 text-sm font-bold text-slate-950 transition-colors"
                >
                  BUY
                </button>
                <button
                  type="button"
                  onClick={handleSell}
                  className="rounded-lg bg-rose-500 hover:bg-rose-400 px-4 py-2.5 text-sm font-bold text-white transition-colors"
                >
                  SELL
                </button>
              </div>

              {feedback && (
                <div className="mt-3 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-300">
                  {feedback}
                </div>
              )}
            </div>

            <div className="rounded-xl border border-slate-800 bg-[#0D1422] p-5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-3">
                Recent Paper Orders
              </h4>
              {trades.length === 0 ? (
                <p className="text-xs text-slate-500">
                  No trades executed yet. Place a BUY order to start practicing.
                </p>
              ) : (
                <ul className="space-y-2 text-xs">
                  {trades.map((t) => (
                    <li
                      key={t.id}
                      className="flex items-center justify-between border-b border-slate-800/80 pb-1.5"
                    >
                      <span
                        className={`font-mono font-bold ${
                          t.side === "BUY" ? "text-emerald-400" : "text-rose-400"
                        }`}
                      >
                        {t.side} {t.qty} {t.symbol}
                      </span>
                      <span className="font-mono text-slate-400">
                        ₹{t.price.toFixed(2)}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
