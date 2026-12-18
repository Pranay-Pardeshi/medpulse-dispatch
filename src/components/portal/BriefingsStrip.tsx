import { Headphones, Play, Video } from "lucide-react";
import type { ClinicalBriefing } from "@/types/portal";

interface BriefingsStripProps {
  briefings: ClinicalBriefing[];
  onPlayBriefing: (briefing: ClinicalBriefing) => void;
}

export function BriefingsStrip({ briefings, onPlayBriefing }: BriefingsStripProps) {
  return (
    <section
      id="clinical-briefings"
      className="bg-[#0F172A] py-16 text-white lg:py-20"
      aria-labelledby="briefings-heading"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#7DD3FC]">
              Audio &amp; Video Briefings
            </span>
            <h2
              id="briefings-heading"
              className="font-editorial mt-1.5 text-2xl font-semibold tracking-[-0.015em] text-white sm:text-[1.9rem]"
            >
              Morning Rounds &amp; Congress Takeaways
            </h2>
          </div>
          <p className="text-xs text-slate-400">
            Concise faculty commentary engineered for between-consult listening
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {briefings.map((item) => {
            const isVideo = item.format === "VIDEO BRIEFING";
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onPlayBriefing(item)}
                className="group flex cursor-pointer flex-col justify-between rounded-[12px] border border-white/12 bg-[#162138] p-6 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#7DD3FC]/40 hover:bg-[#1B2944] focus:outline-none"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[10.5px] font-bold tracking-[0.08em] uppercase text-[#7DD3FC]">
                      {isVideo ? (
                        <Video className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Headphones className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      {item.specialty}
                    </span>
                    <span className="tabular-nums rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-slate-200">
                      {item.duration}
                    </span>
                  </div>

                  <h3 className="font-editorial line-clamp-3 text-[1.12rem] leading-[1.32] font-semibold text-white transition-colors group-hover:text-[#BAE6FD]">
                    {item.title}
                  </h3>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                  <span className="truncate pr-2 text-[11.5px] text-slate-400">
                    {item.speaker}
                  </span>
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0B4F6C] text-white transition-transform duration-200 group-hover:scale-105 group-hover:bg-[#0E6488]">
                    <Play className="h-3.5 w-3.5 fill-white" aria-hidden="true" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
