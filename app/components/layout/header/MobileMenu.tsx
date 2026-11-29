"use client";

import Link from "next/link";
import { Download } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { NAV } from "./nav-data";
import HeaderCtaButtons from "./HeaderCtaButtons";
import Button from "../../ui/Button";
import { tw } from "../../../lib/tw";

type Props = {
  open: boolean;
  onClose: () => void;
  contactEmail?: string;
  onInstallApp?: () => Promise<boolean>;
};

export default function MobileMenu({ open, onClose, contactEmail, onInstallApp }: Props) {
  const pathname = usePathname();
  const menu = useRef<HTMLDivElement>(null);
  const [installHelp, setInstallHelp] = useState("");

  async function handleInstall() {
    if (installHelp) {
      setInstallHelp("");
      return;
    }
    if (await onInstallApp?.()) return;

    const isAppleMobile = /iPhone|iPad|iPod/i.test(navigator.userAgent) ||
      (/Macintosh/i.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
    setInstallHelp(isAppleMobile
      ? "In Safari, tap Share, then Add to Home Screen. Turn on Open as Web App and tap Add."
      : "Open your browser menu, then choose Install app or Add to Home Screen.");
  }

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    document.body.style.overflow = "hidden";
    const focusFrame = requestAnimationFrame(() => menu.current?.querySelector<HTMLElement>("a")?.focus());

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Tab") {
        const elements = Array.from(document.querySelectorAll<HTMLElement>('header a[href], header button, #mobile-menu a[href], #mobile-menu button')).filter(element => element.getClientRects().length > 0);
        const first = elements[0];
        const last = elements[elements.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last?.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      cancelAnimationFrame(focusFrame);
      previousFocus?.focus();
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div
      id="mobile-menu"
      ref={menu}
      inert={!open}
      className={`lg:hidden fixed inset-0 z-40 transition-[opacity,visibility] duration-500 ${
        open ? "opacity-100 visible" : "opacity-0 invisible"
      }`}
      aria-hidden={!open}
    >
      <div
        className={`absolute inset-0 bg-background backdrop-blur-2xl transition-opacity duration-500 ${
          open ? "opacity-100" : "opacity-0"
        }`}
        onClick={onClose}
      />

      <div
        className={`relative h-full w-full overflow-y-auto overscroll-contain transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          open ? "translate-y-0" : "-translate-y-6"
        }`}
        data-lenis-prevent
      >
        <div className="relative min-h-full flex flex-col px-6 pt-24 pb-10">
          <div className={`${tw.brandOrb} ${tw.brandOrbWarm} -top-24 -right-24 h-72 w-72`} />
          <div className={`${tw.brandOrb} ${tw.brandOrbTrust} -bottom-24 -left-24 h-72 w-72`} />

          <nav className="relative flex flex-col gap-1 flex-1">
            {NAV.map((item, i) => {
              const current = pathname === item.href;
              const active = current || (
                ["/services", "/team", "/work"].includes(item.href) && pathname.startsWith(`${item.href}/`)
              );
              return (
                <div
                  key={item.href}
                  className={`border-b border-line transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    open ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                  }`}
                  style={{ transitionDelay: open ? `${120 + i * 70}ms` : "0ms" }}
                >
                  <Link
                    href={item.href}
                    aria-current={current ? "page" : active ? "location" : undefined}
                    onClick={onClose}
                    className="group flex items-baseline justify-between py-4"
                  >
                    <span
                      className={`font-display text-3xl sm:text-4xl leading-none tracking-tight ${
                        active ? tw.gradientText : ""
                      }`}
                    >
                      {item.label}
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.25em] text-muted">
                      0{i + 1}
                    </span>
                  </Link>
                </div>
              );
            })}
          </nav>

          <div
            className={`relative mt-8 flex flex-col gap-4 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              open ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{
              transitionDelay: open
                ? `${120 + NAV.length * 70 + 50}ms`
                : "0ms",
            }}
          >
            <HeaderCtaButtons stacked className="[&_a]:w-full" onNavigate={onClose} />
            {onInstallApp && (
              <div className="space-y-2">
                <Button
                  variant="header-ghost"
                  className="w-full"
                  aria-expanded={Boolean(installHelp)}
                  aria-controls="mobile-install-help"
                  onClick={handleInstall}
                >
                  <Download size={16} aria-hidden="true" /> Install Canopy Arc
                </Button>
                <p id="mobile-install-help" hidden={!installHelp} className="px-2 text-center text-sm leading-relaxed text-muted" role="status">
                  {installHelp}
                </p>
              </div>
            )}
            {contactEmail ? (
              <a
                href={`mailto:${contactEmail}`}
                className="text-center text-sm text-muted hover:text-foreground transition-colors"
              >
                {contactEmail}
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
