import { useEffect, useRef, useState } from "react";
import { Bookmark, ChevronDown, Menu, Search, UserCheck, X } from "lucide-react";
import type { Specialty } from "@/types/portal";
import { SPECIALTIES } from "@/data/medicalNews";

interface EditorialHeaderProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  savedCount: number;
  onOpenSavedDrawer: () => void;
  onOpenAuthModal: () => void;
  signedInPhysician: string | null;
  onSelectSpecialty: (spec: Specialty) => void;
  specialtyCounts: Record<string, number>;
}

export function EditorialHeader({
  searchQuery,
  onSearchChange,
  savedCount,
  onOpenSavedDrawer,
  onOpenAuthModal,
  signedInPhysician,
  onSelectSpecialty,
  specialtyCounts,
}: EditorialHeaderProps) {
  const [specialtiesOpen, setSpecialtiesOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setSpecialtiesOpen(false);
      }
    }
    function handleShortcut(e: KeyboardEvent) {
      if (
        e.key === "/" &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA"
      ) {
        e.preventDefault();
        setSearchOpen(true);
        setTimeout(() => searchInputRef.current?.focus(), 40);
      } else if (e.key === "Escape" && searchOpen && !searchQuery) {
        setSearchOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleShortcut);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleShortcut);
    };
  }, [searchOpen, searchQuery]);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    setSpecialtiesOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2E8F0] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1240px] items-center justify-between gap-2 px-3 sm:h-16 sm:gap-4 sm:px-8">
        {/* Left: Mobile Menu + Wordmark */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-[#0F172A] transition-colors hover:bg-[#F1F5F9] sm:h-9 sm:w-9 lg:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-4 w-4 sm:h-5 sm:w-5" /> : <Menu className="h-4 w-4 sm:h-5 sm:w-5" />}
          </button>

          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap focus:outline-none"
          >
            <span className="hidden h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#0B4F6C] text-white sm:inline-flex">
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M3 12h4l2.5-6 4 12 2.5-6H21" />
              </svg>
            </span>
            <span className="font-editorial whitespace-nowrap text-[17px] font-bold tracking-[-0.02em] text-[#0F172A] sm:text-[22px]">
              MedPulse <span className="font-normal text-[#0B4F6C]">Dispatch</span>
            </span>
          </a>
        </div>

        {/* Center: 5 Concise Single-Line Links */}
        <nav
          className="hidden items-center gap-6 lg:flex"
          aria-label="Primary sections"
        >
          <button
            type="button"
            onClick={() => {
              onSelectSpecialty("All Specialties");
              scrollToSection("broadsheet-hero");
            }}
            className="cursor-pointer whitespace-nowrap text-[13.5px] font-medium text-[#0F172A] transition-colors hover:text-[#0B4F6C]"
          >
            Latest
          </button>

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setSpecialtiesOpen((prev) => !prev)}
              aria-expanded={specialtiesOpen}
              className="inline-flex cursor-pointer items-center gap-1 whitespace-nowrap text-[13.5px] font-medium text-[#0F172A] transition-colors hover:text-[#0B4F6C]"
            >
              Specialties
              <ChevronDown
                className={`h-3.5 w-3.5 text-[#64748B] transition-transform duration-150 ${
                  specialtiesOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>

            {specialtiesOpen && (
              <div className="animate-modal-in absolute top-full left-1/2 z-50 mt-3 w-[440px] -translate-x-1/2 rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-xl">
                <div className="mb-2.5 flex items-center justify-between border-b border-[#E2E8F0] pb-2">
                  <span className="text-[11px] font-semibold tracking-[0.08em] uppercase text-[#475569]">
                    Clinical Desks
                  </span>
                  <span className="text-[11px] text-[#64748B]">Filter feed</span>
                </div>
                <div className="grid grid-cols-2 gap-1">
                  {SPECIALTIES.map((spec) => (
                    <button
                      key={spec}
                      type="button"
                      onClick={() => {
                        onSelectSpecialty(spec);
                        setSpecialtiesOpen(false);
                        scrollToSection("research-digest");
                      }}
                      className="flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-left text-[13px] font-medium text-[#0F172A] transition-colors hover:bg-[#F4F8FA] hover:text-[#0B4F6C]"
                    >
                      <span className="truncate">{spec}</span>
                      <span className="tabular-nums text-[11px] font-semibold text-[#64748B]">
                        {specialtyCounts[spec] ?? 0}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => scrollToSection("research-digest")}
            className="cursor-pointer whitespace-nowrap text-[13.5px] font-medium text-[#0F172A] transition-colors hover:text-[#0B4F6C]"
          >
            Research
          </button>

          <button
            type="button"
            onClick={() => scrollToSection("cme-conferences")}
            className="cursor-pointer whitespace-nowrap text-[13.5px] font-medium text-[#0F172A] transition-colors hover:text-[#0B4F6C]"
          >
            CME
          </button>

          <button
            type="button"
            onClick={() => scrollToSection("case-challenge")}
            className="cursor-pointer whitespace-nowrap text-[13.5px] font-medium text-[#0F172A] transition-colors hover:text-[#0B4F6C]"
          >
            Cases
          </button>
        </nav>

        {/* Right: Search Icon + Saved (0) Pill + Sign In */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => {
              setSearchOpen((prev) => !prev);
              setTimeout(() => searchInputRef.current?.focus(), 40);
            }}
            className={`inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border transition-colors sm:h-9 sm:w-9 ${
              searchOpen || searchQuery
                ? "border-[#0B4F6C] bg-[#F4F8FA] text-[#0B4F6C]"
                : "border-[#E2E8F0] bg-[#FAFBFD] text-[#475569] hover:border-[#CBD5E1] hover:text-[#0F172A]"
            }`}
            aria-label="Toggle search bar"
            aria-expanded={searchOpen}
          >
            <Search className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onOpenSavedDrawer}
            className="inline-flex h-8 cursor-pointer items-center gap-1 whitespace-nowrap rounded-full border border-[#E2E8F0] bg-[#FAFBFD] px-2.5 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#0B4F6C] hover:text-[#0B4F6C] sm:h-9 sm:gap-1.5 sm:px-3"
            aria-label={`Open saved articles drawer, ${savedCount} saved`}
          >
            <Bookmark
              className={`h-3.5 w-3.5 ${
                savedCount > 0 ? "fill-[#0B4F6C] text-[#0B4F6C]" : "text-[#475569]"
              }`}
              aria-hidden="true"
            />
            <span className="hidden sm:inline">Saved </span>
            <span className="tabular-nums">({savedCount})</span>
          </button>

          <button
            type="button"
            onClick={onOpenAuthModal}
            className="inline-flex h-8 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full bg-[#0B4F6C] px-3 text-xs font-semibold text-white transition-colors hover:bg-[#07374C] sm:h-9 sm:px-4"
          >
            {signedInPhysician ? (
              <>
                <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="max-w-[110px] truncate">{signedInPhysician}</span>
              </>
            ) : (
              <span>Sign In</span>
            )}
          </button>
        </div>
      </div>

      {/* Clean Expandable Search Bar */}
      {(searchOpen || searchQuery.length > 0) && (
        <div className="border-t border-[#E2E8F0] bg-[#FAFBFD]">
          <div className="mx-auto flex max-w-[1240px] items-center gap-3 px-4 py-2.5 sm:px-8">
            <Search className="h-4 w-4 shrink-0 text-[#475569]" aria-hidden="true" />
            <input
              ref={searchInputRef}
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search clinical trials, FDA alerts, cardiology, AI, or authors..."
              aria-label="Search medical articles and trials"
              className="w-full bg-transparent text-sm text-[#0F172A] placeholder:text-[#64748B] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange("")}
                className="cursor-pointer whitespace-nowrap text-xs font-semibold text-[#0B4F6C] hover:underline"
              >
                Clear
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                onSearchChange("");
                setSearchOpen(false);
              }}
              className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[#64748B] hover:bg-[#E2E8F0]/60 hover:text-[#0F172A]"
              aria-label="Close search bar"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          className="border-t border-[#E2E8F0] bg-white px-4 py-3 lg:hidden"
          aria-label="Mobile navigation"
        >
          <div className="grid grid-cols-2 gap-2 text-sm font-medium">
            <button
              type="button"
              onClick={() => {
                onSelectSpecialty("All Specialties");
                scrollToSection("broadsheet-hero");
              }}
              className="rounded-lg border border-[#E2E8F0] px-3 py-2.5 text-left text-[#0F172A]"
            >
              Latest
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("research-digest")}
              className="rounded-lg border border-[#E2E8F0] px-3 py-2.5 text-left text-[#0F172A]"
            >
              Research
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("cme-conferences")}
              className="rounded-lg border border-[#E2E8F0] px-3 py-2.5 text-left text-[#0F172A]"
            >
              CME
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("case-challenge")}
              className="rounded-lg border border-[#E2E8F0] px-3 py-2.5 text-left text-[#0F172A]"
            >
              Cases
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
