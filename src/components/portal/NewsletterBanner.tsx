import { useState, type FormEvent } from "react";
import { Check, Mail } from "lucide-react";

const BRIEFING_TOPICS = [
  "Cardiology",
  "Oncology",
  "Neurology",
  "Internal Medicine",
  "Infectious Disease",
  "Policy & Practice",
];

export function NewsletterBanner() {
  const [email, setEmail] = useState("");
  const [selectedTopics, setSelectedTopics] = useState<string[]>([
    "Cardiology",
    "Internal Medicine",
  ]);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const toggleTopic = (topic: string) => {
    setSelectedTopics((prev) =>
      prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic]
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes("@") || !trimmed.includes(".")) {
      setError("Please enter a valid clinical or institutional email address.");
      return;
    }
    if (selectedTopics.length === 0) {
      setError("Select at least one specialty briefing desk.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  return (
    <section
      id="newsletter-section"
      className="border-b border-[#E2E8F0] bg-white py-16 lg:py-20"
      aria-labelledby="newsletter-heading"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-10 rounded-[12px] border border-[#E2E8F0] bg-[#F4F8FA] p-7 sm:p-10 lg:grid-cols-12 lg:p-12">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.12em] uppercase text-[#0B4F6C]">
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              Morning Clinical Briefing • 06:00 ET
            </span>
            <h2
              id="newsletter-heading"
              className="font-editorial mt-2 text-2xl leading-[1.2] font-semibold tracking-[-0.015em] text-[#0F172A] sm:text-3xl"
            >
              The 3-Minute Morning Briefing Trusted by 85,000+ Physicians
            </h2>
            <p className="mt-3 text-sm leading-[1.65] text-[#475569]">
              Delivered weekdays before morning rounds: distilled NEJM, JAMA, and Lancet trial
              readouts, FDA label alerts, and CMS reimbursement updates—zero pharmaceutical
              advertorials.
            </p>
          </div>

          <div className="lg:col-span-6">
            {submitted ? (
              <div className="rounded-[10px] border border-[#CBD5E1] bg-white p-6">
                <div className="flex items-center gap-2 text-sm font-bold text-[#0F172A]">
                  <Check className="h-4 w-4 text-[#0B4F6C]" aria-hidden="true" />
                  Morning Dispatch Subscription Confirmed
                </div>
                <p className="mt-2 text-xs leading-[1.6] text-[#475569]">
                  <strong>{email}</strong> will receive weekday 06:00 ET digests for:{" "}
                  <span className="font-semibold text-[#0F172A]">
                    {selectedTopics.join(", ")}
                  </span>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setEmail("");
                  }}
                  className="mt-3 cursor-pointer text-xs font-semibold text-[#0B4F6C] hover:underline"
                >
                  Update preferences
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <fieldset>
                  <legend className="mb-3 text-[11px] font-bold tracking-[0.08em] uppercase text-[#475569]">
                    Specialty Desks ({selectedTopics.length} selected)
                  </legend>
                  <div className="flex flex-wrap gap-2">
                    {BRIEFING_TOPICS.map((topic) => {
                      const checked = selectedTopics.includes(topic);
                      return (
                        <label
                          key={topic}
                          className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                            checked
                              ? "border-[#0B4F6C] bg-[#0B4F6C] text-white"
                              : "border-[#CBD5E1] bg-white text-[#475569] hover:border-[#0B4F6C] hover:text-[#0F172A]"
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleTopic(topic)}
                            className="sr-only"
                          />
                          <span>{topic}</span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                  <label htmlFor="briefing-email" className="sr-only">
                    Physician or institutional email address
                  </label>
                  <input
                    id="briefing-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="physician@hospital-health.org"
                    className="h-11 flex-1 rounded-full border border-[#CBD5E1] bg-white px-4 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#0B4F6C] focus:outline-none"
                    required
                  />
                  <button
                    type="submit"
                    className="h-11 shrink-0 cursor-pointer rounded-full bg-[#0B4F6C] px-6 text-xs font-semibold text-white transition-colors hover:bg-[#07374C]"
                  >
                    Subscribe Free
                  </button>
                </div>

                {error && (
                  <p className="mt-2 text-xs font-medium text-[#B91C1C]" role="alert">
                    {error}
                  </p>
                )}

                <p className="mt-3 text-[11px] text-[#64748B]">
                  For licensed MDs, DOs, NPs, PAs, and clinical researchers. Unsubscribe anytime.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
