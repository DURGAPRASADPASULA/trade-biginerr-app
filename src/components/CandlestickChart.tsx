import React, { useState } from "react";
import type { Candle } from "../data/tradingData";

interface CandlestickChartProps {
  candles: Candle[];
  symbol: string;
}

export function CandlestickChart({ candles, symbol }: CandlestickChartProps) {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const width = 720;
  const height = 270;
  const padL = 16;
  const padR = 64;
  const padT = 18;
  const padB = 28;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const lows = candles.map((c) => c.low);
  const highs = candles.map((c) => c.high);
  const minP = Math.min(...lows) * 0.999;
  const maxP = Math.max(...highs) * 1.001;
  const span = Math.max(1e-6, maxP - minP);

  const toY = (price: number) =>
    padT + ((maxP - price) / span) * plotH;

  const step = plotW / Math.max(1, candles.length);
  const candleW = Math.max(6, Math.min(14, step * 0.6));

  // Simple 5-period moving average overlay for trend teaching
  const smaPoints = candles
    .map((_, idx) => {
      const slice = candles.slice(Math.max(0, idx - 4), idx + 1);
      const avg = slice.reduce((acc, c) => acc + c.close, 0) / slice.length;
      const x = padL + idx * step + step / 2;
      const y = toY(avg);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

  const activeCandle =
    hoverIdx !== null ? candles[hoverIdx] : candles[candles.length - 1];

  return (
    <div className="relative rounded-xl border border-slate-800 bg-[#0B111D] p-3">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-3 font-mono text-slate-300">
          <span className="font-bold text-white">{symbol}</span>
          <span>O: {activeCandle.open.toFixed(2)}</span>
          <span className="text-emerald-400">H: {activeCandle.high.toFixed(2)}</span>
          <span className="text-rose-400">L: {activeCandle.low.toFixed(2)}</span>
          <span className="text-amber-300">C: {activeCandle.close.toFixed(2)}</span>
        </div>
        <span className="font-mono text-[11px] text-sky-400">
          — 5-Candle Trend Line
        </span>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto select-none"
        onMouseLeave={() => setHoverIdx(null)}
      >
        {/* Horizontal price gridlines */}
        {[0, 0.25, 0.5, 0.75, 1].map((t) => {
          const y = padT + t * plotH;
          const price = maxP - t * span;
          return (
            <g key={t}>
              <line
                x1={padL}
                y1={y}
                x2={width - padR}
                y2={y}
                stroke="#1E293B"
                strokeDasharray="3 3"
              />
              <text
                x={width - padR + 6}
                y={y + 4}
                fill="#64748B"
                fontSize="10"
                fontFamily="monospace"
              >
                {price.toFixed(1)}
              </text>
            </g>
          );
        })}

        {/* Moving average trendline */}
        <polyline
          fill="none"
          stroke="#38BDF8"
          strokeWidth="1.6"
          strokeLinejoin="round"
          points={smaPoints}
          opacity={0.85}
        />

        {/* Candlesticks */}
        {candles.map((c, idx) => {
          const xCenter = padL + idx * step + step / 2;
          const bull = c.close >= c.open;
          const color = bull ? "#10B981" : "#F43F5E";
          const yHigh = toY(c.high);
          const yLow = toY(c.low);
          const yOpen = toY(c.open);
          const yClose = toY(c.close);
          const bodyTop = Math.min(yOpen, yClose);
          const bodyH = Math.max(2, Math.abs(yClose - yOpen));

          return (
            <g
              key={`${c.time}-${idx}`}
              onMouseEnter={() => setHoverIdx(idx)}
              className="cursor-crosshair"
            >
              {hoverIdx === idx && (
                <line
                  x1={xCenter}
                  y1={padT}
                  x2={xCenter}
                  y2={height - padB}
                  stroke="#475569"
                  strokeDasharray="2 2"
                />
              )}
              <line
                x1={xCenter}
                y1={yHigh}
                x2={xCenter}
                y2={yLow}
                stroke={color}
                strokeWidth="1.6"
              />
              <rect
                x={xCenter - candleW / 2}
                y={bodyTop}
                width={candleW}
                height={bodyH}
                rx={1.5}
                fill={color}
              />
            </g>
          );
        })}

        {/* Time labels */}
        {candles.map((c, idx) => {
          if (idx % 6 !== 0 && idx !== candles.length - 1) return null;
          const xCenter = padL + idx * step + step / 2;
          return (
            <text
              key={`t-${idx}`}
              x={xCenter}
              y={height - 8}
              textAnchor="middle"
              fill="#64748B"
              fontSize="10"
              fontFamily="monospace"
            >
              {c.time}
            </text>
          );
        })}
      </svg>
    </div>
  );
}
