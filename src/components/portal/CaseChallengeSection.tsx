import { useMemo, useState } from "react";
import { CheckCircle2, RotateCcw, Users } from "lucide-react";
import type { CaseChallenge } from "@/types/portal";

interface CaseChallengeSectionProps {
  challenge: CaseChallenge;
}

export function CaseChallengeSection({ challenge }: CaseChallengeSectionProps) {
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);

  const voteStats = useMemo(() => {
    const baseTotal = challenge.options.reduce((sum, opt) => sum + opt.votes, 0);
    const total = selectedOptionId ? baseTotal + 1 : baseTotal;
    return {
      total,
      byId: Object.fromEntries(
        challenge.options.map((opt) => {
          const count = opt.votes + (selectedOptionId === opt.id ? 1 : 0);
          const pct = Math.round((count / total) * 100);
          return [opt.id, { count, pct }];
        })
      ),
    };
  }, [challenge.options, selectedOptionId]);

  const selectedOption = challenge.options.find((o) => o.id === selectedOptionId);

  return (
    <section
      id="case-challenge"
      className="border-b border-[#E2E8F0] bg-white py-16 lg:py-20"
      aria-labelledby="case-challenge-heading"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#0B4F6C]">
                {challenge.weekLabel} • {challenge.specialty}
              </span>
              <h2
                id="case-challenge-heading"
                className="font-editorial mt-1.5 text-2xl font-semibold tracking-[-0.015em] text-[#0F172A] sm:text-[1.9rem]"
              >
                Case Challenge of the Week
              </h2>
            </div>

            <div className="flex items-center gap-3 text-xs text-[#64748B]">
              <span className="inline-flex items-center gap-1.5">
                <Users className="h-3.5 w-3.5 text-[#0B4F6C]" aria-hidden="true" />
                <strong className="tabular-nums text-[#0F172A]">
                  {voteStats.total.toLocaleString()}
                </strong>{" "}
                physicians voted
              </span>
              {selectedOptionId && (
                <button
                  type="button"
                  onClick={() => setSelectedOptionId(null)}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#E2E8F0] bg-[#FAFBFD] px-3 py-1 text-[11px] font-semibold text-[#475569] transition-colors hover:border-[#0B4F6C] hover:text-[#0F172A]"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  Reset
                </button>
              )}
            </div>
          </div>

          {/* Focused Single-Card Clinical Vignette */}
          <div className="overflow-hidden rounded-[12px] border border-[#E2E8F0] bg-[#FAFBFD]">
            <div className="border-b border-[#E2E8F0] bg-white p-6 sm:p-8">
              <h3 className="font-editorial text-xl leading-snug font-semibold text-[#0F172A]">
                {challenge.title}
              </h3>

              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {challenge.vitalSigns.map((vital) => (
                  <div
                    key={vital.label}
                    className="rounded-lg border border-[#E2E8F0] bg-[#FAFBFD] px-3.5 py-2.5"
                  >
                    <span className="block text-[10px] font-bold tracking-[0.08em] uppercase text-[#64748B]">
                      {vital.label}
                    </span>
                    <span className="tabular-nums mt-0.5 block text-xs font-semibold text-[#0F172A]">
                      {vital.value}
                    </span>
                  </div>
                ))}
              </div>

              <p className="mt-5 text-[15px] leading-[1.68] text-[#334155]">
                {challenge.patientVignette}
              </p>
            </div>

            <div className="p-6 sm:p-8">
              <p className="mb-4 text-sm font-semibold text-[#0F172A]">{challenge.question}</p>

              <div className="space-y-2.5" role="radiogroup" aria-label={challenge.question}>
                {challenge.options.map((opt) => {
                  const isSelected = selectedOptionId === opt.id;
                  const stats = voteStats.byId[opt.id];
                  const hasVoted = selectedOptionId !== null;

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => setSelectedOptionId(opt.id)}
                      className={`relative w-full cursor-pointer overflow-hidden rounded-[10px] border text-left transition-all ${
                        hasVoted
                          ? opt.isCorrect
                            ? "border-[#0B4F6C] bg-white"
                            : isSelected
                            ? "border-[#B91C1C] bg-[#FEF2F2]"
                            : "border-[#E2E8F0] bg-white"
                          : "border-[#E2E8F0] bg-white hover:border-[#0B4F6C]"
                      }`}
                    >
                      {hasVoted && (
                        <div
                          className={`pointer-events-none absolute inset-y-0 left-0 transition-all duration-500 ${
                            opt.isCorrect ? "bg-[#0B4F6C]/10" : "bg-slate-200/45"
                          }`}
                          style={{ width: `${stats.pct}%` }}
                          aria-hidden="true"
                        />
                      )}

                      <div className="relative flex items-center justify-between gap-4 px-4 py-3.5">
                        <div className="flex items-start gap-3">
                          <span
                            className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-bold ${
                              hasVoted && opt.isCorrect
                                ? "border-[#0B4F6C] bg-[#0B4F6C] text-white"
                                : isSelected
                                ? "border-[#0F172A] bg-[#0F172A] text-white"
                                : "border-[#CBD5E1] bg-[#FAFBFD] text-[#0F172A]"
                            }`}
                          >
                            {opt.label}
                          </span>
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-[13.5px] font-semibold text-[#0F172A]">
                                {opt.shortTitle}
                              </span>
                              {hasVoted && opt.isCorrect && (
                                <span className="inline-flex items-center gap-1 rounded-full bg-[#0B4F6C] px-2 py-0.5 text-[10px] font-semibold text-white">
                                  <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                                  Recommended
                                </span>
                              )}
                            </div>
                            <p className="mt-0.5 text-xs leading-[1.5] text-[#64748B]">
                              {opt.detail}
                            </p>
                          </div>
                        </div>

                        {hasVoted && (
                          <span className="tabular-nums shrink-0 text-sm font-bold text-[#0F172A]">
                            {stats.pct}%
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              {selectedOption && (
                <div className="mt-6 rounded-[10px] border border-[#CBD5E1] bg-white p-5">
                  <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0B4F6C]">
                      Evidence-Based Explanation
                    </span>
                    <span
                      className={`text-[11px] font-semibold ${
                        selectedOption.isCorrect ? "text-[#0B4F6C]" : "text-[#B91C1C]"
                      }`}
                    >
                      {selectedOption.isCorrect
                        ? "Aligned with ACC/AHA Guidelines"
                        : `Selected Option ${selectedOption.label} — Recommended: Option A`}
                    </span>
                  </div>
                  <p className="text-[13.5px] leading-[1.65] text-[#334155]">
                    {challenge.explanation}
                  </p>
                  <p className="mt-3 text-xs font-medium text-[#0F172A]">
                    Clinical Takeaway: <span className="font-normal text-[#475569]">{challenge.keyTakeaway}</span>
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
