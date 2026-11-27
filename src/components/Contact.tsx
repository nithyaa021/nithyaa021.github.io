import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { contact, site } from "../content";
import { ArrowUpRight, Check, Copy, Download, Linkedin } from "./Icons";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  const copyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(site.email);
      } else {
        throw new Error("Clipboard API unavailable");
      }
    } catch {
      const field = document.createElement("textarea");
      field.value = site.email;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      document.execCommand("copy");
      document.body.removeChild(field);
    }

    setCopied(true);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2400);
  };

  const words = contact.heading.split(" ");
  const finalWord = words.pop() ?? "";

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="contact-panel relative scroll-mt-24 overflow-hidden border-t border-line"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full"
        style={{
          background:
            "radial-gradient(circle, var(--accent-2-soft), transparent 65%)",
        }}
      />

      <div className="relative mx-auto w-full max-w-[1240px] px-6 py-24 sm:px-8 md:py-32 lg:px-12">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[color:var(--panel-line)] pb-5">
          <p className="mono-label text-[9px] text-[color:var(--panel-muted)]">
            {contact.label}
          </p>
          <p className="mono-label flex items-start gap-2 text-[9px] text-[color:var(--panel-muted)]">
            <span className="status-dot mt-[3px] text-[color:var(--panel-accent)]">
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[color:var(--panel-accent)]" />
            </span>
            <span>{contact.availability}</span>
          </p>
        </div>

        <div className="mt-14 grid grid-cols-12 gap-y-12 md:mt-16 lg:gap-x-8">
          <div className="col-span-12 lg:col-span-8">
            <h2
              id="contact-title"
              className="max-w-3xl font-display text-[clamp(2.7rem,6.6vw,5.8rem)] font-semibold leading-[0.96] tracking-[-0.035em]"
            >
              {words.join(" ")}{" "}
              <span className="italic text-[color:var(--panel-accent)]">
                {finalWord}
              </span>
            </h2>
          </div>

          <div className="col-span-12 lg:col-span-4 lg:col-start-9">
            <p className="mono-label text-[9px] text-[color:var(--panel-muted)]">
              {contact.emailLabel}
            </p>

            <a
              href={`mailto:${site.email}`}
              className="link-underline mt-3 inline-block break-words font-display text-[clamp(1.15rem,1.8vw,1.5rem)] leading-snug"
            >
              {site.email}
            </a>

            <button
              type="button"
              onClick={copyEmail}
              aria-label="Copy email address"
              className="mt-4 inline-flex items-center gap-2 rounded-full border border-[color:var(--panel-line)] px-3.5 py-2 font-mono text-[9px] uppercase tracking-[0.16em] text-[color:var(--panel-muted)] transition-colors duration-200 hover:border-[color:var(--panel-fg)] hover:text-[color:var(--panel-fg)]"
            >
              {copied ? <Check /> : <Copy />}
              {copied ? contact.copiedLabel : contact.copyLabel}
            </button>

            <div className="mt-9 border-t border-[color:var(--panel-line)]">
              <a
                href={site.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                className="group flex items-center justify-between gap-4 border-b border-[color:var(--panel-line)] py-4 text-sm transition-colors hover:text-[color:var(--panel-accent)]"
              >
                <span className="flex items-center gap-2.5">
                  <Linkedin />
                  {contact.linkedinLabel}
                </span>
                <ArrowUpRight className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>

              <a
                href={site.resumeUrl}
                download
                className="group flex items-center justify-between gap-4 border-b border-[color:var(--panel-line)] py-4 text-sm transition-colors hover:text-[color:var(--panel-accent)]"
              >
                <span className="flex items-center gap-2.5">
                  <Download />
                  {contact.resumeLabel}
                </span>
                <span className="mono-label text-[8px] text-[color:var(--panel-muted)]">
                  PDF
                </span>
              </a>
            </div>

            <p className="mono-label mt-8 text-[9px] leading-relaxed text-[color:var(--panel-muted)]">
              {site.location}
            </p>
          </div>
        </div>
      </div>

      <footer className="relative border-t border-[color:var(--panel-line)]">
        <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-3 px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
          <p className="mono-label text-[9px] text-[color:var(--panel-muted)]">
            © 2026 {site.name}
          </p>
          <p className="mono-label text-[9px] text-[color:var(--panel-muted)]">
            {contact.footerNote}
          </p>
          <a
            href="#top"
            className="mono-label w-fit text-[9px] text-[color:var(--panel-muted)] transition-colors hover:text-[color:var(--panel-fg)]"
          >
            Back to top ↑
          </a>
        </div>
      </footer>

      <div className="pointer-events-none fixed inset-x-0 bottom-6 z-[110] flex justify-center px-4">
        <AnimatePresence>
          {copied ? (
            <motion.div
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className="flex items-center gap-2 rounded-full bg-cream px-4 py-2.5 text-[12px] font-medium text-inkfixed shadow-[0_20px_40px_-20px_rgba(0,0,0,0.5)]"
            >
              <Check className="text-accentstrong" />
              {contact.copiedLabel}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </section>
  );
}
