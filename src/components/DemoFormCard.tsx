import { CheckCircle2, ChevronDown, Send } from "lucide-react";
import { FormEvent, useEffect, useState } from "react";
import { COMPANY_INFO, CONTACT_DATA } from "@/data/aotmsData";

interface DemoFormCardProps {
  defaultInterest?: string;
}

const INPUT_CLASS =
  "lg-input h-10 w-full rounded-xl border border-white/15 bg-slate-950/70 px-3.5 text-sm text-white placeholder:text-slate-500 outline-none transition-all duration-200 hover:border-white/25 focus:border-[#38BDF8] focus:ring-2 focus:ring-[#38BDF8]/25";

const LABEL_CLASS = "mb-1.5 block font-mono text-[11px] uppercase tracking-[0.12em] text-slate-400";

export function DemoFormCard({ defaultInterest = "not-sure" }: DemoFormCardProps) {
  const [submitted, setSubmitted] = useState(false);
  const [interest, setInterest] = useState(defaultInterest);

  useEffect(() => {
    setInterest(defaultInterest);
  }, [defaultInterest]);

  const showCustomInput = interest === "other";

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const val = (key: string) => String(formData.get(key) ?? "").trim();

    const selectedInterest = val("interest");
    const customInterest = val("customInterest");
    const option = CONTACT_DATA.interestOptions.find((o) => o.value === selectedInterest);
    const interestLabel =
      selectedInterest === "other" && customInterest
        ? `Other (${customInterest})`
        : option?.label ?? "Not sure yet";

    const lines = [
      `Name: ${val("name")}`,
      `Email: ${val("email")}`,
      ...(val("company") ? [`Company: ${val("company")}`] : []),
      ...(val("phone") ? [`Phone: ${val("phone")}`] : []),
      `Interested in: ${interestLabel}`,
      "",
      val("message"),
    ];

    const subject = `Product enquiry — ${val("name") || "AOTMS website"}`;
    window.location.href = `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(lines.join("\n"))}`;
    setSubmitted(true);
  };

  return (
    <div
      id="demo-form"
      className="glass-panel scroll-mt-24 rounded-3xl p-6 sm:p-8"
    >
      {submitted ? (
        <div className="flex flex-col items-start gap-4 py-6">
          <span className="flex size-12 items-center justify-center rounded-2xl border border-[#38BDF8]/40 bg-[#0066FF]/20 text-[#38BDF8]">
            <CheckCircle2 className="size-6" aria-hidden="true" />
          </span>
          <h3 className="text-xl font-semibold tracking-tight text-white">
            Your enquiry is ready
          </h3>
          <p className="text-sm leading-relaxed text-slate-300">
            Your email app should have opened with the details filled in for{" "}
            <span className="font-mono text-[#38BDF8]">{COMPANY_INFO.email}</span>. Send it from
            there and we&apos;ll take it forward.
          </p>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="mt-2 inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/40 bg-[#0066FF]/15 px-4 py-2 text-xs font-semibold text-[#38BDF8] transition-colors hover:bg-[#0066FF]/25"
          >
            Send another enquiry
          </button>
        </div>
      ) : (
        <>
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/10 pb-4">
            <h3 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
              Request a Demo
            </h3>
            <p className="text-xs text-slate-400">
              Share a few details and we&apos;ll get back to you.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className={LABEL_CLASS} htmlFor="name">
                  Full name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  placeholder="Your name"
                  autoComplete="name"
                  className={INPUT_CLASS}
                />
              </div>

              <div>
                <label className={LABEL_CLASS} htmlFor="email">
                  Work email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@company.com"
                  autoComplete="email"
                  className={INPUT_CLASS}
                />
              </div>

              <div>
                <label className={LABEL_CLASS} htmlFor="company">
                  Company
                </label>
                <input
                  id="company"
                  name="company"
                  type="text"
                  placeholder="Company name"
                  autoComplete="organization"
                  className={INPUT_CLASS}
                />
              </div>

              <div>
                <label className={LABEL_CLASS} htmlFor="phone">
                  Phone
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="Phone number"
                  autoComplete="tel"
                  className={INPUT_CLASS}
                />
              </div>
            </div>

            <div className={`grid gap-4 ${showCustomInput ? "sm:grid-cols-2" : ""}`}>
              <div>
                <label className={LABEL_CLASS} htmlFor="interest">
                  Interested in
                </label>
                <div className="relative">
                  <select
                    id="interest"
                    name="interest"
                    value={interest}
                    onChange={(e) => setInterest(e.target.value)}
                    className={`${INPUT_CLASS} appearance-none pr-10`}
                  >
                    {CONTACT_DATA.interestOptions.map((opt) => (
                      <option key={opt.value} value={opt.value} className="bg-[#080E1E] text-white">
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-slate-400"
                  />
                </div>
              </div>

              {showCustomInput && (
                <div>
                  <label className={LABEL_CLASS} htmlFor="customInterest">
                    Specify requirement
                  </label>
                  <input
                    id="customInterest"
                    name="customInterest"
                    type="text"
                    required
                    placeholder="Type what you are looking for..."
                    className={INPUT_CLASS}
                  />
                </div>
              )}
            </div>

            <div>
              <label className={LABEL_CLASS} htmlFor="message">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={3}
                placeholder="Briefly tell us about your requirements..."
                className={`${INPUT_CLASS} h-auto min-h-22 resize-y py-2.5`}
              />
            </div>

            <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
              <label className="flex cursor-pointer items-center gap-2.5 text-xs text-slate-400">
                <input
                  type="checkbox"
                  name="consent"
                  required
                  className="size-4 shrink-0 rounded border-white/25 bg-slate-900 accent-[#0066FF]"
                />
                <span>I agree to be contacted about my enquiry.</span>
              </label>

              <button
                type="submit"
                className="btn-cyber lg-btn-cta inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#0052D4] via-[#0066FF] to-[#38BDF8] px-6 text-sm font-semibold text-white shadow-[0_8px_28px_-6px_rgba(0,102,255,0.65)] sm:w-auto"
              >
                <Send className="size-4" aria-hidden="true" />
                Request a Demo
              </button>
            </div>
          </form>
        </>
      )}
    </div>
  );
}
