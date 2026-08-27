"use client";

import { useEffect } from "react";
import { navLinks } from "@/data/site";

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
};

export default function MobileMenu({ open, onClose }: MobileMenuProps) {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div
      id="mobile-menu"
      className={`fixed inset-0 z-40 bg-paper transition-opacity duration-300 md:hidden ${
        open
          ? "opacity-100 pointer-events-auto"
          : "opacity-0 pointer-events-none"
      }`}
      aria-hidden={!open}
    >
      <nav
        aria-label="Mobile"
        className="flex h-full flex-col justify-center gap-1 px-8"
      >
        {navLinks.map((link, i) => (
          <a
            key={link.href}
            href={link.href}
            onClick={onClose}
            tabIndex={open ? 0 : -1}
            className="border-b border-line py-5 font-mono text-xs uppercase tracking-[0.14em] text-muted"
          >
            <span className="mr-4 text-accent">0{i + 1}</span>
            <span className="text-2xl font-sans normal-case tracking-tight text-ink align-middle">
              {link.label}
            </span>
          </a>
        ))}
        <a
          href="#contact"
          onClick={onClose}
          tabIndex={open ? 0 : -1}
          className="mt-8 inline-flex w-fit items-center rounded-md bg-ink px-5 py-3 text-sm font-medium text-paper"
        >
          Let&rsquo;s Work Together
        </a>
      </nav>
    </div>
  );
}
