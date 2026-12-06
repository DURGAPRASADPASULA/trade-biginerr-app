import React from "react";
import { ArrowDown, CandlestickChart as ChartIcon, Github, ShieldCheck } from "lucide-react";
import { PaperTradingLab } from "./components/PaperTradingLab";
import { RiskCalculator } from "./components/RiskCalculator";
import { AcademySection } from "./components/AcademySection";

const TICKERS = [
  { sym: "NIFTY50", val: "24,350.40", chg: "+0.84%", up: true },
  { sym: "RELIANCE", val: "₹1,295.10", chg: "+1.12%", up: true },
  { sym: "TCS", val: "₹4,180.25", chg: "-0.31%", up: false },
  { sym: "HDFCBANK", val: "₹1,745.80", chg: "+0.56%", up: true },
  { sym: "BTCUSD", val: "$94,200", chg: "+2.15%", up: true },
];

export default function App() {
  const repeated = [...TICKERS, ...TICKERS];

  return (
    <div className="min-h-screen bg-[#070B12] text-slate-100">
      {/* Live Market Ticker Strip */}
      <div className="border-b border-slate-800/80 bg-[#04070C] py-2 overflow-hidden">
        <div className="animate-ticker flex items-center gap-8 px-4 font-mono text-xs">
          {repeated.map((t, i) => (
            <span key={`${t.sym}-${i}`} className="flex items-center gap-2 whitespace-nowrap">
              <span className="font-bold text-white">{t.sym}</span>
              <span className="text-slate-400">{t.val}</span>
              <span className={t.up ? "text-emerald-400" : "text-rose-400"}>
                {t.chg}
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-[#070B12]/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2.5 font-bold text-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500 text-slate-950">
              <ChartIcon className="w-5 h-5" />
            </span>
            <span>Trade-Biginerr</span>
          </a>

          <nav className="hidden sm:flex items-center gap-6 text-xs font-medium text-slate-300">
            <a href="#simulator" className="hover:text-emerald-400 transition-colors">
              Paper Simulator
            </a>
            <a href="#calculator" className="hover:text-emerald-400 transition-colors">
              Risk Calculator
            </a>
            <a href="#lessons" className="hover:text-emerald-400 transition-colors">
              Lessons
            </a>
            <a href="#quiz" className="hover:text-emerald-400 transition-colors">
              Quiz
            </a>
          </nav>

          <a
            href="https://github.com/DURGAPRASADPASULA/Trade-biginerr"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-emerald-500/50"
          >
            <Github className="w-3.5 h-3.5" />
            <span>GitHub</span>
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-800/80 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 font-mono text-xs text-emerald-300 mb-5">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>EDUCATIONAL SIMULATOR • ZERO REAL MONEY RISK</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.08]">
              Learn Trading From Scratch,{" "}
              <span className="text-emerald-400">Practice Safely.</span>
            </h1>

            <p className="mt-5 text-base sm:text-lg text-slate-400 max-w-2xl leading-relaxed">
              Built for beginners who want to master candlesticks, risk management,
              order types, and chart discipline with an interactive ₹1,00,000 paper
              trading sandbox.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#simulator"
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 px-5 py-3 text-sm font-bold text-slate-950 transition-colors"
              >
                <span>Open Paper Simulator</span>
                <ArrowDown className="w-4 h-4" />
              </a>
              <a
                href="#lessons"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:border-slate-500 transition-colors"
              >
                <span>Start 6-Module Roadmap</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-slate-800 bg-[#0D1422] p-6 space-y-4">
            <h2 className="font-mono text-xs uppercase tracking-wider text-slate-400">
              What You&apos;ll Master
            </h2>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
                <div className="font-mono text-lg font-bold text-emerald-400">₹1,00,000</div>
                <div className="text-slate-400 mt-1">Virtual Demo Capital</div>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
                <div className="font-mono text-lg font-bold text-sky-400">5 Assets</div>
                <div className="text-slate-400 mt-1">Nifty, Equities &amp; BTC</div>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
                <div className="font-mono text-lg font-bold text-amber-300">1–2% Rule</div>
                <div className="text-slate-400 mt-1">Risk &amp; Position Tool</div>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
                <div className="font-mono text-lg font-bold text-rose-400">6 Modules</div>
                <div className="text-slate-400 mt-1">Lessons + Live Quiz</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main>
        <PaperTradingLab />
        <RiskCalculator />
        <AcademySection />
      </main>

      <footer className="py-10 text-center text-xs text-slate-500">
        <p>
          Trade-Biginerr — Built by{" "}
          <a
            href="https://durga-prasad-portfolio-ten.vercel.app/"
            target="_blank"
            rel="noreferrer"
            className="text-emerald-400 hover:underline"
          >
            Pasula Durga Prasad
          </a>{" "}
          • Educational simulation only; not financial or investment advice.
        </p>
      </footer>
    </div>
  );
}
