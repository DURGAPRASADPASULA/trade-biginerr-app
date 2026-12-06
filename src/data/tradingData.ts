export interface Candle {
  time: string;
  open: number;
  high: number;
  low: number;
  close: number;
}

export interface MarketAsset {
  symbol: string;
  name: string;
  category: "Index" | "Indian Equity" | "Crypto";
  basePrice: number;
  volatility: number;
  description: string;
}

export interface Lesson {
  id: string;
  number: string;
  title: string;
  level: "Beginner" | "Core" | "Execution";
  duration: string;
  summary: string;
  keyPoints: string[];
  proTip: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const MARKET_ASSETS: MarketAsset[] = [
  {
    symbol: "NIFTY50",
    name: "Nifty 50 Index",
    category: "Index",
    basePrice: 24350,
    volatility: 0.0045,
    description: "Benchmark Indian large-cap equity index of 50 top NSE companies.",
  },
  {
    symbol: "RELIANCE",
    name: "Reliance Industries",
    category: "Indian Equity",
    basePrice: 1295,
    volatility: 0.007,
    description: "Liquid blue-chip stock ideal for learning support, resistance & breakouts.",
  },
  {
    symbol: "TCS",
    name: "Tata Consultancy Services",
    category: "Indian Equity",
    basePrice: 4180,
    volatility: 0.0055,
    description: "Steady IT bellwether with clean trend structures for beginners.",
  },
  {
    symbol: "HDFCBANK",
    name: "HDFC Bank Ltd",
    category: "Indian Equity",
    basePrice: 1745,
    volatility: 0.006,
    description: "High-volume banking heavyweight great for practicing stop-loss discipline.",
  },
  {
    symbol: "BTCUSD",
    name: "Bitcoin / USD",
    category: "Crypto",
    basePrice: 94200,
    volatility: 0.011,
    description: "High-volatility 24/7 digital asset showing why position sizing matters.",
  },
];

export function generateInitialCandles(
  basePrice: number,
  volatility: number,
  count = 28
): Candle[] {
  const candles: Candle[] = [];
  let price = basePrice * 0.985;
  const now = new Date();

  for (let i = count; i > 0; i--) {
    const dt = new Date(now.getTime() - i * 15 * 60 * 1000);
    const label = dt.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
    const drift = (Math.sin(i * 0.45) * 0.3 + (Math.random() - 0.47)) * volatility;
    const open = Number(price.toFixed(2));
    const close = Number(Math.max(1, open * (1 + drift)).toFixed(2));
    const wickUp = Math.random() * volatility * open * 0.8;
    const wickDown = Math.random() * volatility * open * 0.8;
    const high = Number((Math.max(open, close) + wickUp).toFixed(2));
    const low = Number(Math.max(1, Math.min(open, close) - wickDown).toFixed(2));
    candles.push({ time: label, open, high, low, close });
    price = close;
  }
  return candles;
}

export function generateNextCandle(prev: Candle, volatility: number): Candle {
  const now = new Date();
  const label = now.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
  const drift = (Math.random() - 0.485) * volatility * 1.4;
  const open = prev.close;
  const close = Number(Math.max(1, open * (1 + drift)).toFixed(2));
  const wickUp = Math.random() * volatility * open * 0.75;
  const wickDown = Math.random() * volatility * open * 0.75;
  const high = Number((Math.max(open, close) + wickUp).toFixed(2));
  const low = Number(Math.max(1, Math.min(open, close) - wickDown).toFixed(2));
  return { time: label, open, high, low, close };
}

export const LESSONS: Lesson[] = [
  {
    id: "candlesticks",
    number: "01",
    title: "Candlestick Anatomy & OHLC",
    level: "Beginner",
    duration: "4 min",
    summary:
      "Every candlestick summarizes a battle between buyers and sellers using four prices: Open, High, Low, and Close.",
    keyPoints: [
      "Green (Bullish) candle: Close is higher than Open—buyers won the interval.",
      "Red (Bearish) candle: Close is lower than Open—sellers pushed price down.",
      "Upper & lower wicks show rejected price extremes; long lower wicks near support signal buying demand.",
    ],
    proTip:
      "Never judge one candle in isolation—always read it alongside the previous 5–10 candles and overall trend.",
  },
  {
    id: "support-resistance",
    number: "02",
    title: "Support, Resistance & Trendlines",
    level: "Beginner",
    duration: "5 min",
    summary:
      "Markets move in waves. Identifying zones where buyers step in (support) and sellers take profit (resistance) gives structure to every trade.",
    keyPoints: [
      "Support is a price floor where demand repeatedly absorbs selling pressure.",
      "Resistance is a ceiling where supply stalls upward rallies.",
      "Old resistance often flips into new support once price breaks out cleanly with volume.",
    ],
    proTip:
      "Treat support and resistance as zones rather than razor-thin exact rupees.",
  },
  {
    id: "risk-management",
    number: "03",
    title: "Position Sizing & the 1–2% Rule",
    level: "Core",
    duration: "6 min",
    summary:
      "Beginners focus on entries; professionals survive by controlling how much they can lose if a trade goes wrong.",
    keyPoints: [
      "Risk at most 1% to 2% of your total trading capital on any single setup.",
      "Position Size = (Account Risk in ₹) ÷ (Entry Price − Stop-Loss Price).",
      "Aim for at least a 1:2 Risk-to-Reward ratio so you can stay profitable even with a 40% win rate.",
    ],
    proTip:
      "Decide your exact Stop-Loss BEFORE clicking Buy—never widen a stop-loss out of hope.",
  },
  {
    id: "indicators",
    number: "04",
    title: "Moving Averages & RSI Momentum",
    level: "Core",
    duration: "5 min",
    summary:
      "Indicators don't predict the future—they summarize trend direction and momentum cleanly on your chart.",
    keyPoints: [
      "20 EMA / 50 SMA show short- and medium-term trend slope at a glance.",
      "RSI (14) above 70 flags stretched bullish momentum; below 30 flags oversold conditions.",
      "Use indicators to confirm price action, not override clear market structure.",
    ],
    proTip:
      "Keep charts clean: 1 trend moving average + volume or RSI beats 8 overlapping indicators.",
  },
  {
    id: "order-types",
    number: "05",
    title: "Market, Limit & Stop-Loss Orders",
    level: "Execution",
    duration: "4 min",
    summary:
      "Choosing the right order type protects you from slippage during volatile market opens.",
    keyPoints: [
      "Market Order: Fills immediately at the best available price—fast, but vulnerable to spread slippage.",
      "Limit Order: Fills ONLY at your chosen price or better—essential for patient entries.",
      "Stop-Loss (SL) Order: Automatically exits your position if price hits your invalidation level.",
    ],
    proTip:
      "Use Limit orders in thin markets and always attach a Stop-Loss immediately after entry.",
  },
  {
    id: "psychology",
    number: "06",
    title: "Trading Psychology & Journaling",
    level: "Execution",
    duration: "5 min",
    summary:
      "Fear of missing out (FOMO) and revenge trading erase weeks of disciplined gains in minutes.",
    keyPoints: [
      "Log every trade with entry reason, stop-loss, emotion, and screenshot.",
      "Set a daily max-loss limit: after 2 consecutive losses, step away from charts.",
      "Boring, repeatable process beats chasing viral stock tips.",
    ],
    proTip:
      "Practice at least 30 simulated trades in the Paper Simulator above before risking real money.",
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "q1",
    question:
      "If your capital is ₹1,00,000 and you follow the 1% risk rule, what is your maximum loss allowed per trade?",
    options: ["₹500", "₹1,000", "₹5,000", "₹10,000"],
    correctIndex: 1,
    explanation:
      "1% of ₹1,00,000 equals ₹1,000. Capping loss per trade lets you survive long losing streaks calmly.",
  },
  {
    id: "q2",
    question:
      "What does a long lower wick on a candle near a known support zone usually indicate?",
    options: [
      "Buyers stepped in strongly and rejected lower prices",
      "The exchange is closed",
      "Trading volume dropped to zero",
      "Guaranteed 10x rally tomorrow",
    ],
    correctIndex: 0,
    explanation:
      "Price dipped down during the interval, but strong buying demand pushed it back up before close.",
  },
  {
    id: "q3",
    question:
      "You buy a stock at ₹200 with a Stop-Loss at ₹190 and Target at ₹225. What is your Risk-to-Reward ratio?",
    options: ["1 : 1", "1 : 1.5", "1 : 2.5", "2.5 : 1"],
    correctIndex: 2,
    explanation:
      "Risk = ₹10 (200 - 190). Reward = ₹25 (225 - 200). Ratio = 10 : 25 = 1 : 2.5.",
  },
  {
    id: "q4",
    question: "Which order guarantees your maximum buy price (or better)?",
    options: ["Market Order", "Limit Order", "Trailing Stop", "After-Market Guess"],
    correctIndex: 1,
    explanation:
      "A Buy Limit order only executes at your specified limit price or lower.",
  },
];
