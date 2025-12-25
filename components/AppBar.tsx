"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "#services", label: "Services" },
  { href: "#why", label: "Why us" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

export default function AppBar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className={["mx-auto max-w-6xl px-4 transition-all duration-200", scrolled ? "pt-3" : "pt-5"].join(" ")}>
        <div className={["rounded-2xl border border-slate-200/70 bg-white/70 backdrop-blur-md shadow-sm", scrolled ? "py-3" : "py-4"].join(" ")}>
          <div className="flex items-center justify-between gap-3 px-4">
            <a href="#top" className="flex items-center gap-2">
              <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-blue-600 to-emerald-500" />
              <div className="leading-tight">
                <div className="font-semibold">On-Dot HVAC</div>
                <div className="text-xs text-slate-500">Chicago, IL</div>
              </div>
            </a>

            <nav className="hidden md:flex items-center gap-1">
              {links.map((l) => (
                <a key={l.href} href={l.href} className="rounded-xl px-3 py-2 text-sm text-slate-700 hover:bg-slate-100 transition-colors">
                  {l.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <a href="tel:+13125551234" className="hidden sm:inline-flex rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium hover:bg-slate-50">
                Call (312) 555-1234
              </a>

              <a href="#contact" className="inline-flex rounded-xl bg-slate-900 px-3 py-2 text-sm font-semibold text-white hover:bg-slate-800">
                Get a quote
              </a>

              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white hover:bg-slate-50"
                aria-label="Menu"
              >
                <div className="grid gap-1">
                  <span className="h-0.5 w-5 bg-slate-900" />
                  <span className="h-0.5 w-5 bg-slate-900" />
                  <span className="h-0.5 w-5 bg-slate-900" />
                </div>
              </button>
            </div>
          </div>

          {open ? (
            <div className="mt-3 border-t border-slate-200/70 px-4 pt-3 pb-2 md:hidden">
              <div className="grid gap-1">
                {links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="rounded-xl px-3 py-2 text-sm text-slate-700 hover:bg-slate-100"
                  >
                    {l.label}
                  </a>
                ))}
                <a href="tel:+13125551234" className="mt-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-900">
                  Call now
                </a>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </header>
  );
}
