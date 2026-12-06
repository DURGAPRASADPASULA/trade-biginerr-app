import React, { useState } from "react";
import { BookOpen, CheckCircle2, HelpCircle, Sparkles } from "lucide-react";
import { LESSONS, QUIZ_QUESTIONS } from "../data/tradingData";

export function AcademySection() {
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const toggleComplete = (id: string) => {
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const score = QUIZ_QUESTIONS.reduce(
    (acc, q) => (answers[q.id] === q.correctIndex ? acc + 1 : acc),
    0
  );

  return (
    <>
      <section id="lessons" className="py-16 border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
                Structured Curriculum
              </p>
              <h2 className="mt-1 text-3xl sm:text-4xl font-bold text-white">
                Beginner Trading Roadmap
              </h2>
            </div>
            <div className="font-mono text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 rounded-full px-3.5 py-1.5">
              Completed {completedIds.length} / {LESSONS.length} Modules
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {LESSONS.map((lesson) => {
              const done = completedIds.includes(lesson.id);
              return (
                <article
                  key={lesson.id}
                  className={`flex flex-col justify-between rounded-2xl border p-6 transition-colors ${
                    done
                      ? "border-emerald-500/45 bg-emerald-500/[0.04]"
                      : "border-slate-800 bg-[#0D1422]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-emerald-400 font-bold">
                        MODULE {lesson.number}
                      </span>
                      <span className="text-slate-400">
                        {lesson.level} · {lesson.duration}
                      </span>
                    </div>

                    <h3 className="mt-3 text-xl font-bold text-white">
                      {lesson.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                      {lesson.summary}
                    </p>

                    <ul className="mt-4 space-y-2 border-t border-slate-800 pt-4 text-xs text-slate-300">
                      {lesson.keyPoints.map((pt) => (
                        <li key={pt} className="flex items-start gap-2">
                          <BookOpen className="w-3.5 h-3.5 text-sky-400 shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-800 space-y-3">
                    <div className="flex items-start gap-2 text-xs text-amber-300">
                      <Sparkles className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                      <span>{lesson.proTip}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleComplete(lesson.id)}
                      className={`w-full inline-flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold transition-colors ${
                        done
                          ? "bg-emerald-500 text-slate-950"
                          : "border border-slate-700 bg-slate-900 text-slate-200 hover:border-emerald-500/50"
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{done ? "Completed" : "Mark as Learned"}</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quick Knowledge Quiz */}
      <section id="quiz" className="py-16 border-b border-slate-800/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
                Test Your Basics
              </p>
              <h2 className="mt-1 text-3xl font-bold text-white">
                Quick Beginner Quiz
              </h2>
            </div>
            <div className="font-mono text-sm font-bold text-amber-300">
              Score: {score} / {QUIZ_QUESTIONS.length}
            </div>
          </div>

          <div className="space-y-5">
            {QUIZ_QUESTIONS.map((q, idx) => {
              const picked = answers[q.id];
              const isAnswered = picked !== undefined;
              return (
                <div
                  key={q.id}
                  className="rounded-2xl border border-slate-800 bg-[#0D1422] p-6"
                >
                  <div className="flex items-start gap-2.5 text-sm font-semibold text-white">
                    <HelpCircle className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                    <span>
                      {idx + 1}. {q.question}
                    </span>
                  </div>

                  <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {q.options.map((opt, optIdx) => {
                      const isSelected = picked === optIdx;
                      const isCorrect = optIdx === q.correctIndex;
                      let style =
                        "border-slate-700 bg-slate-950 text-slate-300 hover:border-slate-500";
                      if (isAnswered) {
                        if (isCorrect) {
                          style =
                            "border-emerald-500 bg-emerald-500/15 text-emerald-300";
                        } else if (isSelected) {
                          style = "border-rose-500 bg-rose-500/15 text-rose-300";
                        }
                      }
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() =>
                            setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                          }
                          className={`rounded-lg border px-3.5 py-2.5 text-left text-xs font-medium transition-colors ${style}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  {isAnswered && (
                    <p className="mt-3 text-xs text-slate-400">
                      {q.explanation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
