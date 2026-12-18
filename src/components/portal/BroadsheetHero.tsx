import { Bookmark, CheckCircle2 } from "lucide-react";
import type { MedicalArticle, MorningRoundItem } from "@/types/portal";

interface BroadsheetHeroProps {
  leadArticle: MedicalArticle;
  quickBriefs: MorningRoundItem[];
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onOpenArticle: (id: string) => void;
}

export function BroadsheetHero({
  leadArticle,
  quickBriefs,
  savedIds,
  onToggleSave,
  onOpenArticle,
}: BroadsheetHeroProps) {
  const isLeadSaved = savedIds.includes(leadArticle.id);
  const briefs = quickBriefs.slice(0, 4);

  return (
    <section
      id="broadsheet-hero"
      className="border-b border-[#E2E8F0] bg-white"
      aria-label="Featured clinical headline and today's quick briefs"
    >
      <div className="mx-auto max-w-[1240px] px-4 pt-6 pb-10 sm:px-8 lg:pt-8 lg:pb-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.85fr_1fr] lg:gap-12">
          {/* LEFT (65%): One Clear Lead Story */}
          <article className="group flex flex-col">
            <button
              type="button"
              onClick={() => onOpenArticle(leadArticle.id)}
              className="block w-full cursor-pointer text-left focus:outline-none"
            >
              <div className="mb-4 aspect-[16/9] max-h-[340px] w-full overflow-hidden rounded-[12px] bg-[#F1F5F9]">
                <img
                  src={leadArticle.image}
                  alt={leadArticle.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
              </div>

              <div className="mb-2.5 flex items-center gap-2 text-[11px] font-bold tracking-[0.1em] uppercase text-[#0B4F6C]">
                <span>{leadArticle.specialty}</span>
                <span className="text-[#CBD5E1]" aria-hidden="true">
                  •
                </span>
                <span className="tabular-nums text-[#64748B]">
                  {leadArticle.readTimeMinutes} MIN READ
                </span>
              </div>

              <h1 className="font-editorial text-[1.75rem] leading-[1.14] font-semibold tracking-[-0.02em] text-[#0F172A] transition-colors duration-200 group-hover:text-[#0B4F6C] sm:text-[2.1rem] lg:text-[2.25rem]">
                {leadArticle.title}
              </h1>

              <p className="mt-2.5 line-clamp-2 text-[15px] leading-[1.55] text-[#475569]">
                {leadArticle.deck}
              </p>
            </button>

            <div className="mt-4 flex items-center justify-between gap-4 border-t border-[#E2E8F0] pt-3">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#475569]">
                <span className="font-semibold text-[#0F172A]">
                  {leadArticle.author.name}, {leadArticle.author.credentials}
                </span>
                <span className="text-[#CBD5E1]" aria-hidden="true">
                  •
                </span>
                <span className="inline-flex items-center gap-1 font-medium text-[#0B4F6C]">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Medically Reviewed
                </span>
              </div>

              <button
                type="button"
                onClick={() => onToggleSave(leadArticle.id)}
                className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium transition-colors ${
                  isLeadSaved
                    ? "bg-[#0B4F6C] text-white"
                    : "text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#0F172A]"
                }`}
                aria-label={isLeadSaved ? "Remove lead story from saved" : "Save lead story"}
              >
                <Bookmark
                  className={`h-3.5 w-3.5 ${isLeadSaved ? "fill-white" : ""}`}
                  aria-hidden="true"
                />
                <span>{isLeadSaved ? "Saved" : "Save"}</span>
              </button>
            </div>
          </article>

          {/* RIGHT (35%): Today's Quick Briefs (Max 4 Items) */}
          <aside
            className="flex flex-col border-t border-[#E2E8F0] pt-6 lg:border-t-0 lg:border-l lg:border-[#E2E8F0] lg:pt-0 lg:pl-10"
            aria-label="Today's Quick Briefs"
          >
            <div className="mb-2 flex items-center justify-between border-b border-[#E2E8F0] pb-3">
              <h2 className="font-editorial text-xl font-semibold tracking-[-0.01em] text-[#0F172A]">
                Today&rsquo;s Quick Briefs
              </h2>
              <span className="text-[11px] font-semibold tracking-[0.08em] uppercase text-[#64748B]">
                4 Briefs
              </span>
            </div>

            <div className="flex flex-1 flex-col divide-y divide-[#E2E8F0]">
              {briefs.map((item) => (
                <button
                  key={item.number}
                  type="button"
                  onClick={() => onOpenArticle(item.articleId)}
                  className="group flex cursor-pointer flex-col justify-center py-4 text-left transition-colors first:pt-3 last:pb-1 focus:outline-none"
                >
                  <span className="text-[10.5px] font-bold tracking-[0.1em] uppercase text-[#0B4F6C]">
                    {item.specialty}
                  </span>
                  <h3 className="font-editorial mt-1.5 line-clamp-2 text-[1.06rem] leading-[1.3] font-semibold text-[#0F172A] transition-colors duration-150 group-hover:text-[#0B4F6C]">
                    {item.headline}
                  </h3>
                  <span className="tabular-nums mt-1.5 text-[11.5px] font-medium text-[#64748B]">
                    2 min read
                  </span>
                </button>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
