import { useEffect, useState } from "react";
import {
  Bookmark,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  FileCheck2,
  Minus,
  Plus,
  X,
} from "lucide-react";
import type { MedicalArticle } from "@/types/portal";

interface ArticleReaderModalProps {
  article: MedicalArticle | null;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onClose: () => void;
}

const FONT_SIZES = [
  { label: "Compact", bodyClass: "text-[15px] leading-[1.7]" },
  { label: "Standard", bodyClass: "text-[17px] leading-[1.75]" },
  { label: "Large", bodyClass: "text-[19px] leading-[1.78]" },
];

export function ArticleReaderModal({
  article,
  isSaved,
  onToggleSave,
  onClose,
}: ArticleReaderModalProps) {
  const [fontScaleIdx, setFontScaleIdx] = useState(1);
  const [copiedCitation, setCopiedCitation] = useState(false);

  useEffect(() => {
    if (!article) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [article, onClose]);

  if (!article) return null;

  const handleCopyCitation = () => {
    const refText = article.references[0]
      ? `${article.references[0].citation} ${article.references[0].journal}. DOI: ${article.references[0].doi}`
      : `${article.title}. MedPulse Dispatch. ${article.publishedAt}.`;
    navigator.clipboard?.writeText(refText).catch(() => {});
    setCopiedCitation(true);
    setTimeout(() => setCopiedCitation(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[#0F172A]/60 p-0 backdrop-blur-[2px] sm:p-6 lg:p-10"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reader-headline"
      onClick={onClose}
    >
      <div
        className="animate-modal-in relative my-auto w-full max-w-4xl overflow-hidden bg-white shadow-2xl sm:rounded-xl sm:border sm:border-[#E2E8F0]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Reader Utility Bar */}
        <div className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] bg-[#FAFBFD]/95 px-5 py-3 backdrop-blur-sm sm:px-8">
          <div className="flex items-center gap-2.5 text-[11px] font-bold tracking-[0.09em] uppercase">
            <span className="text-[#0B4F6C]">{article.specialty}</span>
            <span className="text-[#CBD5E1]">•</span>
            <span className="text-[#64748B]">{article.sourceTag}</span>
          </div>

          <div className="flex items-center gap-2">
            {/* Font-size Toggle (A- / A+) */}
            <div
              className="inline-flex items-center rounded-full border border-[#E2E8F0] bg-white px-1"
              role="group"
              aria-label="Adjust article reading font size"
            >
              <button
                type="button"
                onClick={() => setFontScaleIdx((i) => Math.max(0, i - 1))}
                disabled={fontScaleIdx === 0}
                className="inline-flex h-7 cursor-pointer items-center gap-0.5 px-2 text-xs font-semibold text-[#0F172A] disabled:cursor-not-allowed disabled:opacity-40"
                aria-label="Decrease font size"
              >
                A<Minus className="h-3 w-3" aria-hidden="true" />
              </button>
              <span className="border-x border-[#E2E8F0] px-2 text-[10px] font-semibold text-[#64748B]">
                {FONT_SIZES[fontScaleIdx].label}
              </span>
              <button
                type="button"
                onClick={() => setFontScaleIdx((i) => Math.min(FONT_SIZES.length - 1, i + 1))}
                disabled={fontScaleIdx === FONT_SIZES.length - 1}
                className="inline-flex h-7 cursor-pointer items-center gap-0.5 px-2 text-xs font-semibold text-[#0F172A] disabled:cursor-not-allowed disabled:opacity-40"
                aria-label="Increase font size"
              >
                A<Plus className="h-3 w-3" aria-hidden="true" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleCopyCitation}
              className="hidden h-8 cursor-pointer items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white px-3 text-xs font-semibold text-[#475569] transition-colors hover:border-[#0B4F6C] hover:text-[#0F172A] sm:inline-flex"
            >
              {copiedCitation ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#0B4F6C]" aria-hidden="true" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  Cite
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => onToggleSave(article.id)}
              className={`inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full border px-3 text-xs font-semibold transition-colors ${
                isSaved
                  ? "border-[#0B4F6C] bg-[#0B4F6C] text-white"
                  : "border-[#0B4F6C] bg-white text-[#0B4F6C] hover:bg-[#F4F8FA]"
              }`}
            >
              <Bookmark
                className={`h-3.5 w-3.5 ${isSaved ? "fill-white" : ""}`}
                aria-hidden="true"
              />
              {isSaved ? "Saved" : "Save"}
            </button>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#E2E8F0] bg-white text-[#0F172A] transition-colors hover:bg-[#F1F5F9]"
              aria-label="Close article reader"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Reader Body */}
        <article className="px-5 py-8 sm:px-10 sm:py-10">
          <div className="mx-auto max-w-[66ch]">
            <h1
              id="reader-headline"
              className="font-editorial text-2xl leading-[1.15] font-semibold tracking-[-0.02em] text-[#0F172A] sm:text-[2.2rem]"
            >
              {article.title}
            </h1>

            <p className="mt-3 text-base leading-[1.6] text-[#475569] sm:text-[17px]">
              {article.deck}
            </p>

            <div className="mt-5 flex flex-col gap-2 border-y border-[#E2E8F0] py-3.5 text-xs text-[#475569] sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="font-semibold text-[#0F172A]">
                  By {article.author.name}, {article.author.credentials}
                  <span className="font-normal text-[#64748B]">
                    {" "}
                    — {article.author.role}
                  </span>
                </div>
                <div className="mt-1 flex flex-wrap items-center gap-2 text-[11px]">
                  <span className="inline-flex items-center gap-1 font-semibold text-[#0B4F6C]">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Medically Reviewed by {article.medicallyReviewedBy.name},{" "}
                    {article.medicallyReviewedBy.credentials}
                  </span>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-2 text-[11px] tabular-nums text-[#64748B]">
                <span>{article.publishedAt}</span>
                <span>•</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3 w-3" aria-hidden="true" />
                  {article.readTimeMinutes} min read
                </span>
              </div>
            </div>

            {/* 30-Second Clinical Takeaway & Implications Box */}
            <div className="mt-6 rounded-[10px] border border-[#CBD5E1] border-l-4 border-l-[#0B4F6C] bg-[#F4F8FA] p-5">
              <div className="mb-2 flex items-center gap-2 text-xs font-bold tracking-[0.09em] uppercase text-[#0B4F6C]">
                <FileCheck2 className="h-4 w-4" aria-hidden="true" />
                30-Second Clinical Takeaway
              </div>
              <p className="mb-3 text-[13.5px] leading-[1.6] font-medium text-[#0F172A]">
                {article.takeaway30Sec}
              </p>
              <ul className="space-y-2 border-t border-[#CBD5E1]/70 pt-3 text-[13px] leading-[1.55] text-[#334155]">
                {article.clinicalImplications.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0B4F6C]" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <figure className="my-7">
              <div className="aspect-[16/9] w-full overflow-hidden rounded-[12px] bg-[#F1F5F9]">
                <img
                  src={article.image}
                  alt={article.imageAlt}
                  className="h-full w-full object-cover"
                />
              </div>
            </figure>

            <div className={`space-y-4 text-[#1E293B] ${FONT_SIZES[fontScaleIdx].bodyClass}`}>
              {article.bodyParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            {/* Author Biography */}
            <div className="mt-8 border-t border-[#E2E8F0] pt-5">
              <span className="text-[10px] font-bold tracking-[0.1em] uppercase text-[#64748B]">
                About the Author
              </span>
              <p className="mt-1 text-xs leading-[1.6] text-[#475569]">
                <strong className="text-[#0F172A]">
                  {article.author.name}, {article.author.credentials}
                </strong>{" "}
                ({article.author.affiliation}). {article.author.bio}
              </p>
            </div>

            {/* Source Citations / References */}
            <div className="mt-6 rounded-[10px] border border-[#E2E8F0] bg-[#FAFBFD] p-5">
              <h2 className="mb-3 text-xs font-bold tracking-[0.1em] uppercase text-[#0F172A]">
                Primary Sources &amp; Peer-Reviewed References
              </h2>
              <ol className="space-y-2.5 text-xs leading-[1.55] text-[#334155]">
                {article.references.map((ref, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="tabular-nums font-bold text-[#0B4F6C]">
                      [{idx + 1}]
                    </span>
                    <div>
                      <span>{ref.citation} </span>
                      <em className="font-medium text-[#0F172A]">{ref.journal}.</em>{" "}
                      <span className="tabular-nums font-mono text-[11px] text-[#0B4F6C]">
                        DOI: {ref.doi}
                      </span>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
