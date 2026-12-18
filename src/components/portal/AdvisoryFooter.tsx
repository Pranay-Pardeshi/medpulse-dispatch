import type { AdvisoryMember } from "@/types/portal";

export type PolicyDocKey =
  | "editorial-independence"
  | "peer-review"
  | "pharma-disclosure"
  | "medical-disclaimer"
  | "privacy"
  | "contact";

interface AdvisoryFooterProps {
  advisors: AdvisoryMember[];
  onOpenPolicy: (doc: PolicyDocKey) => void;
}

export function AdvisoryFooter({ advisors, onOpenPolicy }: AdvisoryFooterProps) {
  return (
    <footer className="bg-[#FAFBFD] text-[#0F172A]">
      {/* Medical Advisory Board */}
      <div className="border-b border-[#E2E8F0] py-16 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-8">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#0B4F6C]">
                Editorial Governance
              </span>
              <h2 className="font-editorial mt-1.5 text-2xl font-semibold tracking-[-0.015em] text-[#0F172A] sm:text-[1.9rem]">
                Medical Advisory Board
              </h2>
            </div>
            <p className="max-w-md text-xs leading-[1.6] text-[#64748B]">
              Every clinical summary and case challenge undergoes pre-publication review by
              board-certified academic faculty.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {advisors.map((member) => (
              <div
                key={member.id}
                className="rounded-[12px] border border-[#E2E8F0] bg-white p-6"
              >
                <div className="mb-4 flex items-center gap-3.5">
                  <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full border border-[#E2E8F0] bg-[#F1F5F9]">
                    <img
                      src={member.image}
                      alt={`${member.name}, ${member.credentials}`}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-[10px] font-bold tracking-[0.09em] uppercase text-[#0B4F6C]">
                      {member.specialty}
                    </span>
                    <h3 className="font-editorial mt-0.5 text-base leading-tight font-semibold text-[#0F172A]">
                      {member.name}
                    </h3>
                    <span className="block text-[11px] text-[#64748B]">
                      {member.credentials}
                    </span>
                  </div>
                </div>

                <p className="text-xs font-medium text-[#0F172A]">{member.title}</p>
                <p className="mt-1 text-xs text-[#0B4F6C]">{member.affiliation}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Legal & Compliance Footer */}
      <div className="mx-auto max-w-[1240px] px-4 py-12 sm:px-8">
        <div className="grid grid-cols-1 gap-8 border-b border-[#E2E8F0] pb-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="font-editorial text-xl font-bold tracking-[-0.02em] text-[#0F172A]">
              MedPulse <span className="font-normal text-[#0B4F6C]">Dispatch</span>
            </span>
            <p className="mt-3 max-w-sm text-xs leading-[1.65] text-[#64748B]">
              Independent medical journalism for practicing physicians and clinical investigators.
              Newsroom decisions are strictly separated from commercial sponsorship.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="mb-3 text-[11px] font-bold tracking-[0.1em] uppercase text-[#0F172A]">
                Editorial
              </h3>
              <ul className="space-y-2.5 text-xs text-[#475569]">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenPolicy("editorial-independence")}
                    className="cursor-pointer hover:text-[#0B4F6C]"
                  >
                    Editorial Independence
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenPolicy("peer-review")}
                    className="cursor-pointer hover:text-[#0B4F6C]"
                  >
                    Peer-Review Process
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenPolicy("pharma-disclosure")}
                    className="cursor-pointer hover:text-[#0B4F6C]"
                  >
                    Pharma Disclosure
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="mb-3 text-[11px] font-bold tracking-[0.1em] uppercase text-[#0F172A]">
                Legal
              </h3>
              <ul className="space-y-2.5 text-xs text-[#475569]">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenPolicy("medical-disclaimer")}
                    className="cursor-pointer hover:text-[#0B4F6C]"
                  >
                    Medical Disclaimer
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenPolicy("privacy")}
                    className="cursor-pointer hover:text-[#0B4F6C]"
                  >
                    Privacy &amp; NPI Policy
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="mb-3 text-[11px] font-bold tracking-[0.1em] uppercase text-[#0F172A]">
                Newsroom
              </h3>
              <ul className="space-y-2.5 text-xs text-[#475569]">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenPolicy("contact")}
                    className="cursor-pointer hover:text-[#0B4F6C]"
                  >
                    Contact Editorial Desk
                  </button>
                </li>
                <li>Boston • Washington, D.C.</li>
              </ul>
            </div>
          </div>
        </div>

        <p className="mt-6 text-[11.5px] leading-[1.6] text-[#64748B]">
          <strong className="text-[#475569]">Medical Disclaimer:</strong> Content on MedPulse
          Dispatch is intended solely for licensed healthcare professionals and does not
          constitute individualized medical advice or establish a physician-patient relationship.
          Always verify dosing and contraindications against official FDA labeling.
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-[11px] text-[#94A3B8]">
          <span>© 2026 MedPulse Dispatch Media LLC.</span>
          <span>ICMJE &amp; HONcode Editorial Alignment</span>
        </div>
      </div>
    </footer>
  );
}
