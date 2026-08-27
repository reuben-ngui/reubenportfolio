"use client";

import { useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { site } from "@/data/site-data";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { brand, nav } = site;

  return (
    <header className="sticky top-0 z-50 border-b border-navy-100 bg-white/95 backdrop-blur">
      <div className="container-page flex h-20 items-center justify-between">
        <a href="#home" className="flex items-center gap-3 focus-ring">
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-navy-800 font-display text-lg font-semibold text-navy-800">
            {brand.initials}
          </span>
          <span className="leading-tight">
            <span className="block font-display text-base font-semibold tracking-wide text-navy-900">
              {brand.name.toUpperCase()}
            </span>
            <span className="block text-[11px] uppercase tracking-[0.18em] text-navy-600">
              {brand.tagline}
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-9 lg:flex">
          {nav.links.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              className={`focus-ring text-sm font-medium tracking-wide transition-colors hover:text-navy-900 ${
                i === 0
                  ? "border-b-2 border-navy-800 pb-1 text-navy-900"
                  : "text-navy-600"
              }`}
            >
              {link.label.toUpperCase()}
            </a>
          ))}
        </nav>

        <a
          href={nav.cta.href}
          className="focus-ring hidden items-center gap-2 rounded-md bg-navy-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-navy-700 lg:inline-flex"
        >
          {nav.cta.label}
          <Download className="h-4 w-4" />
        </a>

        <button
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
          className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-md text-navy-900 lg:hidden"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-navy-100 bg-white lg:hidden">
          <nav className="container-page flex flex-col gap-1 py-4">
            {nav.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="focus-ring rounded-md px-2 py-2.5 text-sm font-medium text-navy-800 hover:bg-navy-50"
              >
                {link.label}
              </a>
            ))}
            <a
              href={nav.cta.href}
              className="focus-ring mt-2 inline-flex items-center justify-center gap-2 rounded-md bg-navy-900 px-5 py-3 text-sm font-medium text-white"
            >
              {nav.cta.label}
              <Download className="h-4 w-4" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
