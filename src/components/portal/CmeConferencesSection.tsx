import { Award, Calendar, MapPin } from "lucide-react";
import type { CmeModule, MedicalConference } from "@/types/portal";

interface CmeConferencesSectionProps {
  cmeModules: CmeModule[];
  conferences: MedicalConference[];
  onStartCme: (module: CmeModule) => void;
}

export function CmeConferencesSection({
  cmeModules,
  conferences,
  onStartCme,
}: CmeConferencesSectionProps) {
  return (
    <section
      id="cme-conferences"
      className="border-b border-[#E2E8F0] bg-[#FAFBFD] py-16 lg:py-20"
      aria-labelledby="cme-heading"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#0B4F6C]">
              Accredited Learning &amp; Symposia
            </span>
            <h2
              id="cme-heading"
              className="font-editorial mt-1.5 text-2xl font-semibold tracking-[-0.015em] text-[#0F172A] sm:text-[1.9rem]"
            >
              CME Activities &amp; 2027 Medical Conferences
            </h2>
          </div>
          <span className="text-xs text-[#64748B]">
            ACCME Joint Accreditation • MOC Part II Eligible
          </span>
        </div>

        {/* Accredited CME Row */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {cmeModules.map((mod) => (
            <div
              key={mod.id}
              className="flex flex-col justify-between rounded-[12px] border border-[#E2E8F0] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#CBD5E1] hover:shadow-md"
            >
              <div>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4F8FA] px-2.5 py-1 text-[11px] font-semibold text-[#0B4F6C]">
                    <Award className="h-3.5 w-3.5" aria-hidden="true" />
                    {mod.credits}
                  </span>
                  <span className="tabular-nums text-[11px] font-medium text-[#64748B]">
                    {mod.duration}
                  </span>
                </div>

                <h3 className="font-editorial text-[1.15rem] leading-[1.32] font-semibold text-[#0F172A]">
                  {mod.title}
                </h3>

                <p className="mt-2 text-xs text-[#64748B]">{mod.faculty}</p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#E2E8F0] pt-4">
                <span className="text-[11px] font-medium text-[#64748B]">
                  {mod.specialty}
                </span>
                <button
                  type="button"
                  onClick={() => onStartCme(mod)}
                  className="cursor-pointer rounded-full border border-[#0B4F6C] px-3.5 py-1.5 text-xs font-semibold text-[#0B4F6C] transition-colors hover:bg-[#0B4F6C] hover:text-white"
                >
                  Launch CME
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Upcoming Conferences Row */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {conferences.map((conf) => (
            <div
              key={conf.id}
              className="flex flex-col justify-between rounded-[12px] border border-[#E2E8F0] bg-white p-6"
            >
              <div>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="font-editorial text-lg font-bold text-[#0B4F6C]">
                    {conf.acronym}
                  </span>
                  <span className="text-[10.5px] font-bold tracking-[0.09em] uppercase text-[#64748B]">
                    {conf.specialty}
                  </span>
                </div>
                <h3 className="text-sm leading-snug font-semibold text-[#0F172A]">
                  {conf.name}
                </h3>
              </div>

              <div className="mt-4 space-y-1.5 border-t border-[#E2E8F0] pt-3.5 text-xs text-[#475569]">
                <div className="flex items-center gap-2">
                  <Calendar className="h-3.5 w-3.5 shrink-0 text-[#0B4F6C]" aria-hidden="true" />
                  <span className="tabular-nums font-medium">{conf.dates}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[#0B4F6C]" aria-hidden="true" />
                  <span>{conf.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
