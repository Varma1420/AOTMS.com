import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { FormEvent, useState } from "react";
import { Link } from "react-router-dom";
import { BrandLogo } from "@/components/BrandLogo";
import { COMPANY_INFO, FOOTER_COLUMNS } from "@/data/aotmsData";

const SOCIAL_LINKS = [
  {
    name: "GitHub",
    href: "/contact",
    isExternal: false,
    path: "M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57L9 21.07c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.08-.74.09-.73.09-.73 1.2.09 1.83 1.24 1.83 1.24 1.08 1.83 2.81 1.3 3.5 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22l-.01 3.29c0 .31.2.69.82.57A12 12 0 0 0 12 .3",
  },
  {
    name: "X",
    href: "/contact",
    isExternal: false,
    path: "M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932zM17.61 20.644h2.039L6.486 3.24H4.298z",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/aotms",
    isExternal: true,
    path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  },
  {
    name: "YouTube",
    href: "/contact",
    isExternal: false,
    path: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
  },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;
    window.location.href = `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
      "AOTMS Product Updates & Demo Request"
    )}&body=${encodeURIComponent(`Please share product updates and demo details with: ${trimmed}`)}`;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="lg-footer relative overflow-hidden border-t border-white/10 bg-[#040711]/82 backdrop-blur-xl">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#38BDF8]/50 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-1/2 h-72 w-[680px] -translate-x-1/2 rounded-full bg-[#0066FF]/12 blur-[120px]"
      />

      <div className="relative mx-auto w-full max-w-7xl px-5 pt-16 sm:px-8 sm:pt-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.2fr_2fr]">
          {/* Brand Column */}
          <div className="flex max-w-sm flex-col gap-5">
            <Link to="/" className="inline-flex w-fit items-center">
              <BrandLogo />
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              Power your business with smarter digital solutions — LMS, CRM, WhatsApp Automation, AI
              Calling, Auction and ERP. Share your email to receive product updates and walkthrough
              details.
            </p>

            <form onSubmit={handleSubscribe} className="flex gap-2">
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-email"
                name="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                autoComplete="email"
                className="lg-input h-10 flex-1 rounded-xl border border-white/15 bg-slate-900/80 px-3.5 text-sm text-white placeholder:text-slate-500 outline-none transition-colors focus:border-[#38BDF8]"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="btn-cyber lg-btn-cta inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-[#0052D4] to-[#0066FF] text-white shadow-md hover:shadow-[0_0_24px_rgba(0,102,255,0.5)]"
              >
                <ArrowRight className="size-4" />
              </button>
            </form>
            {subscribed && (
              <p className="font-mono text-xs text-[#38BDF8]">
                Email client opened for {COMPANY_INFO.email}.
              </p>
            )}

            <div className="flex flex-col gap-2 pt-1 text-xs text-slate-400">
              <a
                href={COMPANY_INFO.emailHref}
                className="inline-flex items-center gap-2 transition-colors hover:text-[#38BDF8]"
              >
                <Mail className="size-3.5 text-[#38BDF8]" />
                {COMPANY_INFO.email}
              </a>
              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex items-center gap-2 transition-colors hover:text-[#38BDF8]"
              >
                <Phone className="size-3.5 text-[#FF5A1F]" />
                {COMPANY_INFO.phone}
              </a>
              <span className="inline-flex items-center gap-2 text-slate-400">
                <MapPin className="size-3.5 text-[#38BDF8]" />
                {COMPANY_INFO.regionNote}
              </span>
            </div>
          </div>

          {/* Footer Navigation Columns */}
          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-slate-200">
                  {col.title}
                </h3>
                <ul className="mt-4 flex flex-col gap-3">
                  {col.links.map((item) => (
                    <li key={item.label}>
                      {"href" in item && item.href ? (
                        <a
                          href={item.href}
                          className="text-sm text-slate-400 transition-colors hover:text-[#38BDF8]"
                        >
                          {item.label}
                        </a>
                      ) : (
                        <Link
                          to={("to" in item && item.to) ? item.to : "/"}
                          className="text-sm text-slate-400 transition-colors hover:text-[#38BDF8]"
                        >
                          {item.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* Bottom Telemetry & Social Bar */}
        <div className="mt-14 flex flex-col-reverse items-start justify-between gap-6 border-t border-white/10 py-8 sm:flex-row sm:items-center">
          <div className="flex flex-col gap-3 text-sm text-slate-400 sm:flex-row sm:items-center sm:gap-6">
            <span>
              © {COMPANY_INFO.copyrightYear} {COMPANY_INFO.legalName}
            </span>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-slate-300 transition-colors hover:text-white"
            >
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
              </span>
              {COMPANY_INFO.statusText}
            </Link>
          </div>

          <div className="flex items-center gap-1.5">
            {SOCIAL_LINKS.map((soc) =>
              soc.isExternal ? (
                <a
                  key={soc.name}
                  href={soc.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={soc.name}
                  className="inline-flex size-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-400 transition-all hover:border-[#38BDF8]/40 hover:bg-[#0066FF]/15 hover:text-white"
                >
                  <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true">
                    <path d={soc.path} />
                  </svg>
                </a>
              ) : (
                <Link
                  key={soc.name}
                  to={soc.href}
                  aria-label={soc.name}
                  className="inline-flex size-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-400 transition-all hover:border-[#38BDF8]/40 hover:bg-[#0066FF]/15 hover:text-white"
                >
                  <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true">
                    <path d={soc.path} />
                  </svg>
                </Link>
              )
            )}
          </div>
        </div>
      </div>

      {/* Monumental AOTMS Watermark */}
      <div aria-hidden="true" className="pointer-events-none select-none overflow-hidden px-4">
        <p className="-mb-[0.22em] bg-gradient-to-b from-white/[0.08] via-white/[0.025] to-transparent bg-clip-text text-center font-display text-[clamp(4.8rem,21vw,16rem)] font-bold leading-none tracking-tighter text-transparent">
          {COMPANY_INFO.shortMark}
        </p>
      </div>
    </footer>
  );
}
