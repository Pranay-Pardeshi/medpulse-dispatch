import { useEffect, useState } from "react";
import { Headphones, Pause, Play, Video } from "lucide-react";
import type { ClinicalBriefing } from "@/types/portal";

interface BriefingsStripProps {
  briefings: ClinicalBriefing[];
  onPlayBriefing: (briefing: ClinicalBriefing) => void;
}

export function BriefingsStrip({ briefings, onPlayBriefing }: BriefingsStripProps) {
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [progressById, setProgressById] = useState<Record<string, number>>({});

  useEffect(() => {
    if (!playingId) return;
    const timer = window.setInterval(() => {
      setProgressById((prev) => {
        const current = prev[playingId] ?? 14;
        return {
          ...prev,
          [playingId]: current >= 100 ? 0 : current + 4,
        };
      });
    }, 500);
    return () => window.clearInterval(timer);
  }, [playingId]);

  const togglePlay = (id: string) => {
    setPlayingId((prev) => (prev === id ? null : id));
    setProgressById((prev) => ({
      ...prev,
      [id]: prev[id] ?? 14,
    }));
  };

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
            const isPlaying = playingId === item.id;
            const progress = progressById[item.id] ?? 0;

            return (
              <div
                key={item.id}
                className={`group flex flex-col justify-between rounded-[12px] border p-6 transition-all duration-200 ${
                  isPlaying
                    ? "border-[#7DD3FC]/50 bg-[#1B2944]"
                    : "border-white/12 bg-[#162138] hover:-translate-y-0.5 hover:border-[#7DD3FC]/40 hover:bg-[#1B2944]"
                }`}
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

                  <button
                    type="button"
                    onClick={() => onPlayBriefing(item)}
                    className="block w-full cursor-pointer text-left focus:outline-none"
                  >
                    <h3 className="font-editorial text-[1.1rem] leading-[1.34] font-semibold text-white transition-colors group-hover:text-[#BAE6FD]">
                      {item.title}
                    </h3>
                  </button>
                </div>

                <div className="mt-6 border-t border-white/10 pt-4">
                  {/* Subtle live progress bar shown when active or started */}
                  {(isPlaying || progress > 0) && (
                    <div
                      className="mb-3 h-1 w-full overflow-hidden rounded-full bg-white/12"
                      role="progressbar"
                      aria-valuenow={progress}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label={`${item.title} playback progress`}
                    >
                      <div
                        className="h-full rounded-full bg-[#7DD3FC] transition-all duration-300"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  )}

                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <span className="block text-[11.5px] leading-snug text-slate-300">
                        {item.speaker}
                      </span>
                      <button
                        type="button"
                        onClick={() => onPlayBriefing(item)}
                        className="mt-0.5 cursor-pointer text-[11px] font-medium text-[#7DD3FC] hover:underline"
                      >
                        {isPlaying ? "Playing • Open notes" : "Key takeaways"}
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => togglePlay(item.id)}
                      className={`inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full transition-transform duration-200 hover:scale-105 ${
                        isPlaying
                          ? "bg-[#7DD3FC] text-[#0F172A]"
                          : "bg-[#0B4F6C] text-white hover:bg-[#0E6488]"
                      }`}
                      aria-label={isPlaying ? `Pause ${item.title}` : `Play ${item.title}`}
                    >
                      {isPlaying ? (
                        <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Play className="h-3.5 w-3.5 fill-white" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
