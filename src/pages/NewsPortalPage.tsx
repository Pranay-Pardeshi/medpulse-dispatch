import { useEffect, useMemo, useState } from "react";
import {
  ADVISORY_BOARD,
  ARTICLES,
  CASE_CHALLENGE,
  CLINICAL_BRIEFINGS,
  CME_MODULES,
  CONFERENCES,
  MORNING_ROUNDS,
  SPECIALTIES,
  TICKER_ALERTS,
} from "@/data/medicalNews";
import type { ClinicalBriefing, CmeModule, Specialty } from "@/types/portal";
import { AlertTicker } from "@/components/portal/AlertTicker";
import { EditorialHeader } from "@/components/portal/EditorialHeader";
import { BroadsheetHero } from "@/components/portal/BroadsheetHero";
import { CaseChallengeSection } from "@/components/portal/CaseChallengeSection";
import { ResearchDigestSection } from "@/components/portal/ResearchDigestSection";
import { BriefingsStrip } from "@/components/portal/BriefingsStrip";
import { CmeConferencesSection } from "@/components/portal/CmeConferencesSection";
import { NewsletterBanner } from "@/components/portal/NewsletterBanner";
import { AdvisoryFooter, type PolicyDocKey } from "@/components/portal/AdvisoryFooter";
import { ArticleReaderModal } from "@/components/portal/ArticleReaderModal";
import { SavedArticlesDrawer } from "@/components/portal/SavedArticlesDrawer";
import {
  BriefingPlayerModal,
  CmeActivityModal,
  PhysicianAuthModal,
  PolicyModal,
} from "@/components/portal/PortalModals";

const SAVED_STORAGE_KEY = "medpulse_saved_article_ids_v1";

export function NewsPortalPage() {
  const [selectedSpecialty, setSelectedSpecialty] = useState<Specialty>("All Specialties");
  const [searchQuery, setSearchQuery] = useState("");
  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(SAVED_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return [];
  });

  const [activeArticleId, setActiveArticleId] = useState<string | null>(null);
  const [savedDrawerOpen, setSavedDrawerOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [signedInPhysician, setSignedInPhysician] = useState<string | null>(null);
  const [activeBriefing, setActiveBriefing] = useState<ClinicalBriefing | null>(null);
  const [activeCme, setActiveCme] = useState<CmeModule | null>(null);
  const [activePolicy, setActivePolicy] = useState<PolicyDocKey | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // ignore storage errors
    }
  }, [savedIds]);

  const toggleSaveArticle = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const leadArticle = useMemo(
    () => ARTICLES.find((a) => a.placement === "hero-lead") ?? ARTICLES[0],
    []
  );

  const specialtyCounts = useMemo(() => {
    const counts: Record<string, number> = { "All Specialties": ARTICLES.length };
    for (const spec of SPECIALTIES) {
      if (spec !== "All Specialties") {
        counts[spec] = ARTICLES.filter((a) => a.specialty === spec).length;
      }
    }
    return counts;
  }, []);

  const isFiltered =
    selectedSpecialty !== "All Specialties" || searchQuery.trim().length > 0;

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ARTICLES.filter((article) => {
      if (!isFiltered && article.placement === "hero-lead") {
        return false;
      }
      if (
        selectedSpecialty !== "All Specialties" &&
        article.specialty !== selectedSpecialty
      ) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        article.title,
        article.deck,
        article.specialty,
        article.sourceTag,
        article.badge ?? "",
        article.author.name,
        article.takeaway30Sec,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [selectedSpecialty, searchQuery, isFiltered]);

  const activeArticle = useMemo(
    () => ARTICLES.find((a) => a.id === activeArticleId) ?? null,
    [activeArticleId]
  );

  const savedArticles = useMemo(
    () => ARTICLES.filter((a) => savedIds.includes(a.id)),
    [savedIds]
  );

  const clearFilters = () => {
    setSelectedSpecialty("All Specialties");
    setSearchQuery("");
  };

  return (
    <div id="top" className="min-h-screen bg-[#FAFBFD] text-[#0F172A]">
      {/* Bar 1: Slim 32px Breaking Alert Bar */}
      <AlertTicker alerts={TICKER_ALERTS} onSelectArticle={setActiveArticleId} />

      {/* Bar 2: Single-Line Sticky Navbar */}
      <EditorialHeader
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        savedCount={savedIds.length}
        onOpenSavedDrawer={() => setSavedDrawerOpen(true)}
        onOpenAuthModal={() => setAuthModalOpen(true)}
        signedInPhysician={signedInPhysician}
        onSelectSpecialty={setSelectedSpecialty}
        specialtyCounts={specialtyCounts}
      />

      <main>
        {isFiltered ? (
          <>
            <ResearchDigestSection
              articles={filteredArticles}
              selectedSpecialty={selectedSpecialty}
              onSelectSpecialty={setSelectedSpecialty}
              searchQuery={searchQuery}
              savedIds={savedIds}
              onToggleSave={toggleSaveArticle}
              onOpenArticle={setActiveArticleId}
              onClearFilters={clearFilters}
            />
            <CaseChallengeSection challenge={CASE_CHALLENGE} />
          </>
        ) : (
          <>
            {/* Above-the-Fold 2-Column Hero */}
            <BroadsheetHero
              leadArticle={leadArticle}
              quickBriefs={MORNING_ROUNDS}
              savedIds={savedIds}
              onToggleSave={toggleSaveArticle}
              onOpenArticle={setActiveArticleId}
            />

            {/* Clean 3-Column Article Grid + Minimal Specialty Tabs */}
            <ResearchDigestSection
              articles={filteredArticles}
              selectedSpecialty={selectedSpecialty}
              onSelectSpecialty={setSelectedSpecialty}
              searchQuery={searchQuery}
              savedIds={savedIds}
              onToggleSave={toggleSaveArticle}
              onOpenArticle={setActiveArticleId}
              onClearFilters={clearFilters}
            />

            {/* Interactive Case Challenge of the Week */}
            <CaseChallengeSection challenge={CASE_CHALLENGE} />
          </>
        )}

        {/* Audio & Video Clinical Briefings */}
        <BriefingsStrip
          briefings={CLINICAL_BRIEFINGS}
          onPlayBriefing={setActiveBriefing}
        />

        {/* Accredited CME & Conferences */}
        <CmeConferencesSection
          cmeModules={CME_MODULES}
          conferences={CONFERENCES}
          onStartCme={setActiveCme}
        />

        {/* Physician Daily Briefing Newsletter */}
        <NewsletterBanner />
      </main>

      {/* Medical Advisory Board & Governance Footer */}
      <AdvisoryFooter advisors={ADVISORY_BOARD} onOpenPolicy={setActivePolicy} />

      {/* Interactive Modals & Drawers */}
      <ArticleReaderModal
        article={activeArticle}
        isSaved={activeArticle ? savedIds.includes(activeArticle.id) : false}
        onToggleSave={toggleSaveArticle}
        onClose={() => setActiveArticleId(null)}
      />

      <SavedArticlesDrawer
        open={savedDrawerOpen}
        onClose={() => setSavedDrawerOpen(false)}
        savedArticles={savedArticles}
        suggestedArticle={leadArticle}
        onOpenArticle={setActiveArticleId}
        onRemoveSaved={toggleSaveArticle}
        onQuickSave={(id) => {
          if (!savedIds.includes(id)) toggleSaveArticle(id);
        }}
      />

      <BriefingPlayerModal
        key={activeBriefing?.id ?? "none"}
        briefing={activeBriefing}
        onClose={() => setActiveBriefing(null)}
      />

      <CmeActivityModal
        key={activeCme?.id ?? "none"}
        module={activeCme}
        onClose={() => setActiveCme(null)}
      />

      <PhysicianAuthModal
        open={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onSignIn={setSignedInPhysician}
      />

      <PolicyModal docKey={activePolicy} onClose={() => setActivePolicy(null)} />
    </div>
  );
}
