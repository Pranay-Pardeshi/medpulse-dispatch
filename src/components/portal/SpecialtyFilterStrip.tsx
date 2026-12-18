import { X } from "lucide-react";
import type { Specialty } from "@/types/portal";
import { SPECIALTIES } from "@/data/medicalNews";

interface SpecialtyFilterStripProps {
  selectedSpecialty: Specialty;
  onSelectSpecialty: (specialty: Specialty) => void;
  searchQuery: string;
  onClearFilters: () => void;
  filteredCount: number;
}

export function SpecialtyFilterStrip({
  selectedSpecialty,
  onSelectSpecialty,
  searchQuery,
  onClearFilters,
  filteredCount,
}: SpecialtyFilterStripProps) {
  const isFiltered = selectedSpecialty !== "All Specialties" || searchQuery.trim().length > 0;

  return (
    <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#E2E8F0]">
      <div
        className="no-scrollbar flex items-center gap-6 overflow-x-auto"
        role="tablist"
        aria-label="Filter dispatches by specialty"
      >
        {SPECIALTIES.map((specialty) => {
          const active = selectedSpecialty === specialty;
          return (
            <button
              key={specialty}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onSelectSpecialty(specialty)}
              className={`relative shrink-0 cursor-pointer pb-3.5 text-[13.5px] whitespace-nowrap transition-colors ${
                active
                  ? "font-semibold text-[#0B4F6C]"
                  : "font-medium text-[#64748B] hover:text-[#0F172A]"
              }`}
            >
              {specialty}
              {active && (
                <span
                  className="absolute right-0 bottom-0 left-0 h-[2px] rounded-full bg-[#0B4F6C]"
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>

      {isFiltered && (
        <div className="flex shrink-0 items-center gap-3 pb-3 text-xs text-[#475569]">
          <span className="tabular-nums font-medium">
            <strong className="text-[#0F172A]">{filteredCount}</strong>{" "}
            {filteredCount === 1 ? "result" : "results"}
          </span>
          <button
            type="button"
            onClick={onClearFilters}
            className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#F1F5F9] px-2.5 py-1 text-[11px] font-semibold text-[#0F172A] transition-colors hover:bg-[#E2E8F0]"
          >
            <X className="h-3 w-3" aria-hidden="true" />
            Reset
          </button>
        </div>
      )}
    </div>
  );
}
