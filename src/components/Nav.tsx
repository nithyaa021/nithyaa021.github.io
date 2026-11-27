import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { navigation, site } from "../content";
import { useLockBodyScroll } from "../hooks/useLockBodyScroll";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { cx } from "../lib/cx";
import { Download, Linkedin, Menu, Close } from "./Icons";

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const isDesktop = useMediaQuery("(min-width: 768px)");

  useLockBodyScroll(open);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    // Observe every section so nav links clear when the reader is in a
    // section that has no nav entry (Certifications, Beyond Code, Education).
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>("main section[id]"),
    );

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-42% 0px -52% 0px", threshold: 0 },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isDesktop && open) setOpen(false);
  }, [isDesktop, open]);

  useEffect(() => {
    if (!open) return;

    const timer = window.setTimeout(() => firstLinkRef.current?.focus(), 80);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (event.key !== "Tab") return;

      // Keep focus inside the open menu, while still allowing the header's
      // close and theme buttons (which sit above the overlay) to be reached.
      const headerItems = Array.from(
        document.querySelectorAll<HTMLElement>("header a[href], header button"),
      );
      const panelItems = Array.from(
        panelRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ) ?? [],
      );
      const focusable = [...headerItems, ...panelItems].filter(
        (element) => element.offsetParent !== null,
      );

      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const closeMenu = () => {
    setOpen(false);
    window.requestAnimationFrame(() => menuButtonRef.current?.focus());
  };

  return (
    <>
      <header
        className={cx(
          "sticky top-0 z-50 border-b bg-bg/85 backdrop-blur-md transition-[border-color,box-shadow] duration-300",
          scrolled ? "border-line shadow-[0_10px_30px_-24px_rgba(0,0,0,0.45)]" : "border-transparent",
        )}
      >
        <div className="mx-auto flex h-16 w-full max-w-[1240px] items-center justify-between gap-6 px-6 sm:px-8 lg:px-12 md:h-[72px]">
          <a
            href="#top"
            aria-label="Nithya Shree S — back to top"
            className="group flex items-center gap-3"
          >
            <span className="grid h-9 w-9 place-items-center rounded-full border border-linestrong font-display text-lg italic leading-none transition-colors duration-300 group-hover:border-accent group-hover:text-accentstrong">
              N
            </span>
            <span className="hidden leading-tight sm:block">
              <span className="block font-display text-[15px] tracking-[-0.02em]">
                {site.name}
              </span>
              <span className="mono-label text-[9px] text-muted">
                {site.role}
              </span>
            </span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
            {navigation.map((item) => {
              const isActive = active === item.href.slice(1);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "true" : undefined}
                  className={cx(
                    "group relative flex items-center gap-2 py-2 text-[13px] transition-colors duration-200",
                    isActive ? "text-ink" : "text-muted hover:text-ink",
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cx(
                      "h-1 w-1 rounded-full bg-accent transition-opacity duration-200",
                      isActive ? "opacity-100" : "opacity-0 group-hover:opacity-50",
                    )}
                  />
                  {item.label}
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active"
                      aria-hidden="true"
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-x-0 -bottom-px h-px bg-gradient-to-r from-transparent via-accent to-transparent"
                    />
                  ) : null}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => (open ? closeMenu() : setOpen(true))}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              className="grid h-10 w-10 place-items-center rounded-full border border-line text-ink transition-colors hover:border-linestrong hover:bg-bg2 md:hidden"
            >
              {open ? <Close /> : <Menu />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-nav"
            key="mobile-nav"
            ref={panelRef}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-bg md:hidden"
          >
            <div className="flex min-h-full flex-col px-6 pb-10 pt-6">
              <nav aria-label="Mobile" className="flex flex-col">
                {navigation.map((item, index) => (
                  <a
                    key={item.href}
                    ref={index === 0 ? firstLinkRef : undefined}
                    href={item.href}
                    onClick={closeMenu}
                    className="group flex items-baseline justify-between border-b border-line py-5"
                  >
                    <span className="font-display text-[2rem] leading-none transition-colors group-hover:text-accentstrong">
                      {item.label}
                    </span>
                    <span className="mono-label text-[10px] text-muted">
                      0{index + 1}
                    </span>
                  </a>
                ))}
              </nav>

              <div className="mt-auto space-y-6 pt-12">
                <a
                  href={`mailto:${site.email}`}
                  className="link-underline text-sm text-inksoft"
                >
                  {site.email}
                </a>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={site.resumeUrl}
                    download
                    className="btn btn-primary"
                  >
                    Download résumé
                    <Download />
                  </a>
                  <a
                    href={site.linkedin}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label="LinkedIn (opens in a new tab)"
                    className="grid h-10 w-10 place-items-center rounded-full border border-line text-inksoft transition-colors hover:border-linestrong hover:text-ink"
                  >
                    <Linkedin />
                  </a>
                </div>

                <p className="mono-label text-[9px] text-muted">
                  {site.location} · {site.status}
                </p>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
