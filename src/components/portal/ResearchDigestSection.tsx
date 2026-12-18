import { Bookmark, SearchX } from "lucide-react";
import type { MedicalArticle, Specialty } from "@/types/portal";
import { SpecialtyFilterStrip } from "./SpecialtyFilterStrip";

interface ResearchDigestSectionProps {
  articles: MedicalArticle[];
  selectedSpecialty: Specialty;
  onSelectSpecialty: (specialty: Specialty) => void;
  searchQuery: string;
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onOpenArticle: (id: string) => void;
  onClearFilters: () => void;
}

export function ResearchDigestSection({
  articles,
  selectedSpecialty,
  onSelectSpecialty,
  searchQuery,
  savedIds,
  onToggleSave,
  onOpenArticle,
  onClearFilters,
}: ResearchDigestSectionProps) {
  const isFiltered = selectedSpecialty !== "All Specialties" || searchQuery.trim().length > 0;

  return (
    <section
      id="research-digest"
      className="border-b border-[#E2E8F0] bg-[#FAFBFD] py-16 lg:py-20"
      aria-labelledby="research-digest-heading"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-8">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#0B4F6C]">
              Research &amp; Clinical Digests
            </span>
            <h2
              id="research-digest-heading"
              className="font-editorial mt-1.5 text-2xl font-semibold tracking-[-0.015em] text-[#0F172A] sm:text-[1.9rem]"
            >
              {isFiltered
                ? `${
                    selectedSpecialty === "All Specialties"
                      ? "Search Results"
                      : selectedSpecialty
                  }`
                : "Latest Peer-Reviewed Coverage"}
            </h2>
          </div>
        </div>

        {/* Sleek Horizontal Text-Tab Specialty Filter */}
        <SpecialtyFilterStrip
          selectedSpecialty={selectedSpecialty}
          onSelectSpecialty={onSelectSpecialty}
          searchQuery={searchQuery}
          onClearFilters={onClearFilters}
          filteredCount={articles.length}
        />

        {articles.length === 0 ? (
          <div className="rounded-[12px] border border-[#E2E8F0] bg-white px-6 py-16 text-center">
            <SearchX className="mx-auto h-8 w-8 text-[#64748B]" aria-hidden="true" />
            <h3 className="font-editorial mt-3 text-xl font-semibold text-[#0F172A]">
              No matching dispatches found
            </h3>
            <p className="mx-auto mt-1.5 max-w-md text-sm text-[#475569]">
              Try searching terms like &ldquo;FDA&rdquo;, &ldquo;Cardiology&rdquo;, &ldquo;AI&rdquo;,
              or reset the active specialty filter.
            </p>
            <button
              type="button"
              onClick={onClearFilters}
              className="mt-5 inline-flex cursor-pointer items-center rounded-full bg-[#0B4F6C] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#07374C]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => {
              const saved = savedIds.includes(article.id);
              return (
                <article
                  key={article.id}
                  className="group flex flex-col overflow-hidden rounded-[12px] border border-[#E2E8F0] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#CBD5E1] hover:shadow-md"
                >
                  <button
                    type="button"
                    onClick={() => onOpenArticle(article.id)}
                    className="block w-full cursor-pointer text-left focus:outline-none"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden bg-[#F1F5F9]">
                      <img
                        src={article.image}
                        alt={article.imageAlt}
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                  </button>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      {/* Data Point 1: Category Tag */}
                      <span className="block text-[11px] font-bold tracking-[0.1em] uppercase text-[#0B4F6C]">
                        {article.specialty}
                      </span>

                      {/* Data Point 2: Clean 3-line max Headline (no mid-word ellipsis) */}
                      <button
                        type="button"
                        onClick={() => onOpenArticle(article.id)}
                        className="mt-2 block w-full cursor-pointer text-left focus:outline-none"
                      >
                        <h3 className="font-editorial line-clamp-3 text-[1.18rem] leading-[1.28] font-semibold tracking-[-0.012em] text-[#0F172A] transition-colors duration-150 group-hover:text-[#0B4F6C]">
                          {article.title}
                        </h3>
                      </button>
                    </div>

                    {/* Data Point 3: Author / Read Time + Subtle Bookmark Icon */}
                    <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#E2E8F0] pt-4">
                      <span className="text-[11.5px] leading-snug text-[#64748B]">
                        <span className="font-medium text-[#0F172A]">
                          {article.author.name}, {article.author.credentials}
                        </span>{" "}
                        • <span className="tabular-nums whitespace-nowrap">{article.readTimeMinutes} min read</span>
                      </span>

                      <button
                        type="button"
                        onClick={() => onToggleSave(article.id)}
                        className={`inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full transition-colors ${
                          saved
                            ? "bg-[#0B4F6C] text-white"
                            : "text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#0B4F6C]"
                        }`}
                        aria-label={
                          saved
                            ? `Remove ${article.title} from saved articles`
                            : `Save ${article.title}`
                        }
                        title={saved ? "Saved" : "Save for later"}
                      >
                        <Bookmark
                          className={`h-3.5 w-3.5 ${saved ? "fill-white" : ""}`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
