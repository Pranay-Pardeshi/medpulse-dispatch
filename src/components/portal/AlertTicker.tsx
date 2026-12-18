import { useState } from "react";
import { Pause, Play, X } from "lucide-react";
import type { TickerAlert } from "@/types/portal";

interface AlertTickerProps {
  alerts: TickerAlert[];
  onSelectArticle: (articleId: string) => void;
}

export function AlertTicker({ alerts, onSelectArticle }: AlertTickerProps) {
  const [isPaused, setIsPaused] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div
      className="h-8 max-h-8 overflow-hidden bg-[#072B3B] text-white"
      role="region"
      aria-label="Breaking clinical alerts"
    >
      <div className="mx-auto flex h-8 max-w-[1240px] items-center justify-between gap-3 px-4 sm:px-8">
        <div className="flex shrink-0 items-center gap-2 pr-2">
          <span className="h-1.5 w-1.5 rounded-full bg-[#EF4444]" aria-hidden="true" />
          <span className="text-[10px] font-bold tracking-[0.12em] uppercase text-[#BAE6FD] whitespace-nowrap">
            Alert Wire
          </span>
        </div>

        <div
          className={`ticker-container relative flex h-8 flex-1 items-center overflow-hidden ${
            isPaused ? "ticker-paused" : ""
          }`}
        >
          <div className="animate-ticker items-center gap-8 pr-16">
            {[...alerts, ...alerts].map((alert, idx) => (
              <button
                key={`${alert.id}-${idx}`}
                type="button"
                onClick={() => onSelectArticle(alert.articleId)}
                className="group inline-flex shrink-0 cursor-pointer items-center gap-2 text-left text-[11.5px] leading-none text-slate-200 transition-colors hover:text-white"
              >
                <span
                  className={`px-1.5 py-0.5 text-[9.5px] font-bold tracking-[0.07em] uppercase ${
                    alert.isUrgent
                      ? "bg-[#B91C1C] text-white"
                      : "bg-white/15 text-[#BAE6FD]"
                  }`}
                >
                  {alert.tag}
                </span>
                <span className="whitespace-nowrap transition-opacity group-hover:underline">
                  {alert.text}
                </span>
                <span className="ml-4 text-white/25" aria-hidden="true">
                  •
                </span>
              </button>
            ))}
          </div>
          {/* Right-edge horizontal fade mask */}
          <div
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#072B3B] via-[#072B3B]/80 to-transparent"
            aria-hidden="true"
          />
        </div>

        <div className="flex shrink-0 items-center gap-1 pl-2">
          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
            aria-label={isPaused ? "Resume clinical alerts" : "Pause clinical alerts"}
            title={isPaused ? "Resume" : "Pause"}
          >
            {isPaused ? (
              <Play className="h-3 w-3" aria-hidden="true" />
            ) : (
              <Pause className="h-3 w-3" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={() => setDismissed(true)}
            className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
            aria-label="Close alert bar"
            title="Dismiss"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
