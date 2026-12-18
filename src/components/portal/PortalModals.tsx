import { useEffect, useState, type FormEvent } from "react";
import { Award, CheckCircle2, Headphones, Pause, Play, ShieldCheck, Video, X } from "lucide-react";
import type { ClinicalBriefing, CmeModule } from "@/types/portal";
import type { PolicyDocKey } from "./AdvisoryFooter";

/* 1. Audio / Video Clinical Briefing Player Modal */
export function BriefingPlayerModal({
  briefing,
  onClose,
}: {
  briefing: ClinicalBriefing | null;
  onClose: () => void;
}) {
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(18);

  useEffect(() => {
    if (!briefing) return;
    const interval = window.setInterval(() => {
      setProgress((prev) => {
        if (!playing) return prev;
        return prev >= 100 ? 0 : prev + 2;
      });
    }, 600);
    return () => window.clearInterval(interval);
  }, [briefing, playing]);

  if (!briefing) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/70 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={briefing.title}
      onClick={onClose}
    >
      <div
        className="animate-modal-in w-full max-w-xl overflow-hidden rounded-xl border border-[#334155] bg-[#0F172A] text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/15 px-5 py-3.5">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.1em] uppercase text-[#7DD3FC]">
            {briefing.format === "VIDEO BRIEFING" ? (
              <Video className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Headphones className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            {briefing.format} • {briefing.specialty}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border border-white/20 text-white hover:bg-white/10"
            aria-label="Close briefing player"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6">
          <h3 className="font-editorial text-xl leading-snug font-semibold text-white">
            {briefing.title}
          </h3>
          <p className="mt-1.5 text-xs text-slate-300">
            {briefing.speaker} • Published {briefing.publishedAt}
          </p>

          {/* Simulated Scrubbing Player */}
          <div className="mt-5 border border-white/15 bg-[#162138] p-4">
            <div className="flex items-center gap-3.5">
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center bg-[#0B4F6C] text-white hover:bg-[#0E6488]"
                aria-label={playing ? "Pause briefing" : "Play briefing"}
              >
                {playing ? (
                  <Pause className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Play className="h-4 w-4 fill-white" aria-hidden="true" />
                )}
              </button>

              <div className="flex-1">
                <div className="mb-1.5 flex justify-between text-[11px] tabular-nums text-slate-300">
                  <span>{playing ? "Playing clinical briefing..." : "Paused"}</span>
                  <span>Duration {briefing.duration}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={progress}
                  onChange={(e) => setProgress(Number(e.target.value))}
                  aria-label="Briefing playback position"
                  className="h-1.5 w-full cursor-pointer accent-[#7DD3FC]"
                />
              </div>
            </div>
          </div>

          <div className="mt-5">
            <span className="text-[10px] font-bold tracking-[0.1em] uppercase text-[#7DD3FC]">
              Key Clinical Highlights
            </span>
            <ul className="mt-2 space-y-2 text-xs leading-[1.55] text-slate-200">
              {briefing.keyPoints.map((pt, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#7DD3FC]" aria-hidden="true" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 2. CME Module Activity Modal */
export function CmeActivityModal({
  module,
  onClose,
}: {
  module: CmeModule | null;
  onClose: () => void;
}) {
  const [completed, setCompleted] = useState(false);

  if (!module) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={module.title}
      onClick={onClose}
    >
      <div
        className="animate-modal-in w-full max-w-xl overflow-hidden rounded-xl border border-[#CBD5E1] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E2E8F0] bg-[#FAFBFD] px-5 py-3.5">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.08em] uppercase text-[#0B4F6C]">
            <Award className="h-3.5 w-3.5" aria-hidden="true" />
            {module.credits}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border border-[#E2E8F0] bg-white text-[#0F172A]"
            aria-label="Close CME module"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6">
          <span className="text-[10px] font-bold tracking-[0.09em] uppercase text-[#475569]">
            {module.specialty} • {module.duration} • {module.mocEligible ? "MOC Part II" : "CME"}
          </span>
          <h3 className="font-editorial mt-1 text-xl leading-snug font-bold text-[#0F172A]">
            {module.title}
          </h3>
          <p className="mt-1.5 text-xs text-[#475569]">{module.faculty}</p>

          <div className="mt-4 border border-[#E2E8F0] bg-[#FAFBFD] p-4">
            <h4 className="mb-2 text-[11px] font-bold tracking-[0.08em] uppercase text-[#0F172A]">
              ACCME Learning Objectives
            </h4>
            <ul className="space-y-1.5 text-xs leading-[1.55] text-[#334155]">
              {module.objectives.map((obj, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="font-bold text-[#0B4F6C]">{idx + 1}.</span>
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>

          {completed ? (
            <div className="mt-5 border-l-3 border-[#0B4F6C] bg-[#F4F8FA] p-4 text-xs text-[#0F172A]">
              <div className="flex items-center gap-1.5 font-bold text-[#0B4F6C]">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                Activity Attestation Recorded
              </div>
              <p className="mt-1 text-[#475569]">
                Your provisional certificate for <strong>{module.credits}</strong> has been logged
                for ABIM/ACCME transcript sync.
              </p>
            </div>
          ) : (
            <div className="mt-5 flex items-center justify-between gap-3">
              <span className="text-[11px] text-[#64748B]">Valid through {module.expiresOn}</span>
              <button
                type="button"
                onClick={() => setCompleted(true)}
                className="cursor-pointer bg-[#0B4F6C] px-4 py-2 text-xs font-semibold text-white hover:bg-[#07374C]"
              >
                Complete Attestation &amp; Claim Credit
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* 3. Physician Sign-In / NPI Verification Modal */
export function PhysicianAuthModal({
  open,
  onClose,
  onSignIn,
}: {
  open: boolean;
  onClose: () => void;
  onSignIn: (displayName: string) => void;
}) {
  const [name, setName] = useState("");
  const [npi, setNpi] = useState("");
  const [specialty, setSpecialty] = useState("Internal Medicine");
  const [error, setError] = useState("");

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Please enter your name and clinical credential (e.g., Dr. Sarah Chen, MD).");
      return;
    }
    setError("");
    onSignIn(name.trim());
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Physician Sign-In"
      onClick={onClose}
    >
      <div
        className="animate-modal-in w-full max-w-md overflow-hidden rounded-xl border border-[#CBD5E1] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E2E8F0] bg-[#FAFBFD] px-5 py-3.5">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.09em] uppercase text-[#0B4F6C]">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Clinician Verification Portal
          </span>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border border-[#E2E8F0] bg-white text-[#0F172A]"
            aria-label="Close sign-in modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6" noValidate>
          <h3 className="font-editorial text-xl font-bold text-[#0F172A]">
            Sign In to MedPulse Dispatch
          </h3>
          <p className="mt-1 text-xs leading-[1.55] text-[#475569]">
            Access unrestricted full-text clinical digests, CME transcripts, and synced reading
            lists.
          </p>

          <div className="mt-4 space-y-3.5">
            <div>
              <label
                htmlFor="physician-name"
                className="mb-1 block text-xs font-semibold text-[#0F172A]"
              >
                Full Name &amp; Credentials
              </label>
              <input
                id="physician-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Dr. Rachel Kim, MD"
                className="h-10 w-full border border-[#CBD5E1] px-3 text-sm text-[#0F172A] focus:border-[#0B4F6C] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="physician-npi"
                  className="mb-1 block text-xs font-semibold text-[#0F172A]"
                >
                  NPI Number (Optional)
                </label>
                <input
                  id="physician-npi"
                  type="text"
                  value={npi}
                  onChange={(e) => setNpi(e.target.value)}
                  placeholder="10-digit NPI"
                  className="h-10 w-full border border-[#CBD5E1] px-3 text-sm text-[#0F172A] focus:border-[#0B4F6C] focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="physician-specialty"
                  className="mb-1 block text-xs font-semibold text-[#0F172A]"
                >
                  Primary Specialty
                </label>
                <select
                  id="physician-specialty"
                  value={specialty}
                  onChange={(e) => setSpecialty(e.target.value)}
                  className="h-10 w-full border border-[#CBD5E1] bg-white px-2.5 text-sm text-[#0F172A] focus:border-[#0B4F6C] focus:outline-none"
                >
                  <option>Internal Medicine</option>
                  <option>Cardiology</option>
                  <option>Oncology</option>
                  <option>Neurology</option>
                  <option>Infectious Disease</option>
                  <option>Emergency Medicine</option>
                </select>
              </div>
            </div>
          </div>

          {error && (
            <p className="mt-3 text-xs font-medium text-[#B91C1C]" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="mt-5 h-10 w-full cursor-pointer bg-[#0B4F6C] text-xs font-bold tracking-[0.05em] uppercase text-white transition-colors hover:bg-[#07374C]"
          >
            Verify &amp; Enter Broadsheet
          </button>
        </form>
      </div>
    </div>
  );
}

/* 4. Governance & Policy Disclosure Modal */
const POLICY_CONTENT: Record<PolicyDocKey, { title: string; paragraphs: string[] }> = {
  "editorial-independence": {
    title: "Editorial Independence Policy",
    paragraphs: [
      "MedPulse Dispatch maintains strict institutional separation between editorial journalism and commercial sponsorship, institutional partnerships, or continuing medical education grantors.",
      "Newsroom editors and physician correspondents select clinical studies, FDA regulatory updates, and health policy developments solely on scientific merit and bedside clinical relevance.",
    ],
  },
  "peer-review": {
    title: "Clinical Peer-Review Process",
    paragraphs: [
      "Every primary research summary, '30-Sec Clinical Takeaway,' and Case Challenge undergoes pre-publication verification by a board-certified member of the MedPulse Dispatch Medical Advisory Board.",
      "Reviewers audit statistical endpoints (hazard ratios, confidence intervals, NNT/NNH) directly against peer-reviewed primary manuscripts in NEJM, JAMA, The Lancet, Nature Medicine, and official FDA/CDC releases.",
    ],
  },
  "pharma-disclosure": {
    title: "Pharma Sponsorship & Conflict Disclosure",
    paragraphs: [
      "Staff medical journalists and advisory reviewers are prohibited from accepting honoraria, speaker fees, or equity stakes from pharmaceutical or medical device manufacturers covered in their assigned specialty desks.",
      "Any external faculty contributor participating in accredited CME modules files full ICMJE financial disclosures prior to publication.",
    ],
  },
  "medical-disclaimer": {
    title: "Medical Disclaimer",
    paragraphs: [
      "All clinical journalism, case vignettes, and CME briefs published by MedPulse Dispatch are intended strictly for licensed physicians and healthcare professionals.",
      "Nothing on this portal constitutes patient-specific medical advice, diagnosis, or prescribing directives. Clinicians must verify indications, renal dosing adjustments, and contraindications against full FDA prescribing information.",
    ],
  },
  privacy: {
    title: "Privacy & NPI Verification Policy",
    paragraphs: [
      "Saved reading lists are persisted locally on your workstation unless you opt into cross-device clinician account synchronization.",
      "Physician NPI numbers submitted for verification are cross-checked against public CMS NPPES directories and are never sold to third-party data brokers.",
    ],
  },
  contact: {
    title: "Contact Editorial Desk",
    paragraphs: [
      "Newsroom & Rapid Corrections Desk: editorial@medpulsedispatch.org",
      "Medical Advisory & Peer-Review Submissions: clinicaldesk@medpulsedispatch.org • Boston Bureau & Washington Policy Desk.",
    ],
  },
};

export function PolicyModal({
  docKey,
  onClose,
}: {
  docKey: PolicyDocKey | null;
  onClose: () => void;
}) {
  if (!docKey) return null;
  const doc = POLICY_CONTENT[docKey];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={doc.title}
      onClick={onClose}
    >
      <div
        className="animate-modal-in w-full max-w-lg overflow-hidden rounded-xl border border-[#CBD5E1] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E2E8F0] bg-[#FAFBFD] px-5 py-3.5">
          <span className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0B4F6C]">
            Editorial Governance
          </span>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border border-[#E2E8F0] bg-white text-[#0F172A]"
            aria-label="Close policy dialog"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="p-6">
          <h3 className="font-editorial text-xl font-bold text-[#0F172A]">{doc.title}</h3>
          <div className="mt-3 space-y-3 text-sm leading-[1.6] text-[#334155]">
            {doc.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
