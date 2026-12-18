import { useEffect } from "react";
import { Bookmark, Clock, Trash2, X } from "lucide-react";
import type { MedicalArticle } from "@/types/portal";

interface SavedArticlesDrawerProps {
  open: boolean;
  onClose: () => void;
  savedArticles: MedicalArticle[];
  suggestedArticle: MedicalArticle;
  onOpenArticle: (id: string) => void;
  onRemoveSaved: (id: string) => void;
  onQuickSave: (id: string) => void;
}

export function SavedArticlesDrawer({
  open,
  onClose,
  savedArticles,
  suggestedArticle,
  onOpenArticle,
  onRemoveSaved,
  onQuickSave,
}: SavedArticlesDrawerProps) {
  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#0F172A]/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Saved articles reading list"
      onClick={onClose}
    >
      <aside
        className="animate-drawer-in flex h-full w-full max-w-md flex-col border-l border-[#E2E8F0] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E2E8F0] bg-[#FAFBFD] px-6 py-4">
          <div>
            <div className="flex items-center gap-2">
              <Bookmark className="h-4 w-4 fill-[#0B4F6C] text-[#0B4F6C]" aria-hidden="true" />
              <h2 className="font-editorial text-lg font-semibold text-[#0F172A]">
                Reading List
              </h2>
            </div>
            <p className="mt-0.5 text-xs text-[#64748B]">
              <span className="tabular-nums font-semibold text-[#0F172A]">
                {savedArticles.length}
              </span>{" "}
              {savedArticles.length === 1 ? "saved study" : "saved studies"}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#E2E8F0] bg-white text-[#0F172A] transition-colors hover:bg-[#F1F5F9]"
            aria-label="Close reading list"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="editorial-scroll flex-1 overflow-y-auto p-6">
          {savedArticles.length === 0 ? (
            <div className="rounded-[12px] border border-[#E2E8F0] bg-[#FAFBFD] p-6 text-center">
              <Bookmark className="mx-auto h-7 w-7 text-[#64748B]" aria-hidden="true" />
              <h3 className="font-editorial mt-3 text-lg font-semibold text-[#0F172A]">
                Your Reading List is Empty
              </h3>
              <p className="mt-1.5 text-xs leading-[1.6] text-[#64748B]">
                Bookmark clinical trials and guideline updates to review between consults.
              </p>

              <div className="mt-5 border-t border-[#E2E8F0] pt-4 text-left">
                <span className="block text-[10px] font-bold tracking-[0.09em] uppercase text-[#0B4F6C]">
                  Recommended Save
                </span>
                <p className="mt-1 text-xs font-semibold text-[#0F172A]">
                  {suggestedArticle.title}
                </p>
                <button
                  type="button"
                  onClick={() => onQuickSave(suggestedArticle.id)}
                  className="mt-3 inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#0B4F6C] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#07374C]"
                >
                  <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                  Save Lead Story
                </button>
              </div>
            </div>
          ) : (
            <ul className="space-y-3">
              {savedArticles.map((art) => (
                <li
                  key={art.id}
                  className="rounded-[10px] border border-[#E2E8F0] bg-white p-4 transition-colors hover:bg-[#FAFBFD]"
                >
                  <div className="mb-1.5 flex items-center justify-between gap-2">
                    <span className="text-[10.5px] font-bold tracking-[0.09em] uppercase text-[#0B4F6C]">
                      {art.specialty}
                    </span>
                    <button
                      type="button"
                      onClick={() => onRemoveSaved(art.id)}
                      className="inline-flex cursor-pointer items-center gap-1 text-[11px] font-medium text-[#64748B] hover:text-[#B91C1C]"
                      aria-label={`Remove ${art.title} from reading list`}
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Remove
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenArticle(art.id);
                    }}
                    className="block w-full cursor-pointer text-left"
                  >
                    <h3 className="font-editorial text-base leading-snug font-semibold text-[#0F172A] transition-colors hover:text-[#0B4F6C]">
                      {art.title}
                    </h3>
                  </button>

                  <div className="mt-2 flex items-center justify-between text-[11px] text-[#64748B]">
                    <span>
                      {art.author.name}, {art.author.credentials}
                    </span>
                    <span className="inline-flex items-center gap-1 tabular-nums">
                      <Clock className="h-3 w-3" aria-hidden="true" />
                      {art.readTimeMinutes} min
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </aside>
    </div>
  );
}
