"use client";

import { useState } from "react";
import { navLinks } from "@/data/siteData";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <a href="#home" className="text-xl font-bold text-slate-900">
          Accredian Enterprise
        </a>

        <button
          className="rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 md:hidden"
          onClick={() => setIsOpen((current) => !current)}
          aria-label="Toggle navigation menu"
        >
          Menu
        </button>

        <ul className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                className="text-sm font-medium text-slate-700 transition hover:text-blue-600"
                href={`#${link.id}`}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              className="rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
              href="#contact"
            >
              Talk to Us
            </a>
          </li>
        </ul>
      </nav>

      {isOpen ? (
        <div className="border-t border-slate-200 bg-white md:hidden">
          <ul className="mx-auto flex max-w-6xl flex-col px-5 py-4">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  className="block py-2 text-sm font-medium text-slate-700"
                  href={`#${link.id}`}
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </header>
  );
}
