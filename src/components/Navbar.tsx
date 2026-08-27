"use client";

import { useEffect, useState } from "react";
import { site, navLinks } from "@/data/site";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("about");

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["about", "skills", "projects", "experience", "education", "contact"];
      const scrollPos = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between md:justify-center p-4 sm:p-5 pointer-events-none">
        {/* Mobile: Logo pill (left) */}
        <a
          href="#home"
          className="md:hidden pointer-events-auto nav-drop flex items-center justify-center h-10 w-10 rounded-full bg-black/60 backdrop-blur-md border border-white/10 hover:border-white/30 transition-colors"
          aria-label="Home"
        >
          <svg
            className="w-[22px] h-[22px] fill-white"
            viewBox="0 0 256 256"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M 256 64 L 256 128 L 192.5 128 L 160 95 L 128 64 L 96 95 L 63.5 128 L 64 128 L 128 192 L 128 256 L 64.5 256 L 32 223 L 0 192 L 0 64 L 64 0 L 192 0 Z M 256 192 L 256 256 L 192.5 256 L 160 223 L 128 192 L 128 128 L 192 128 Z" />
          </svg>
        </a>

        {/* Mobile: Hamburger toggle pill (right) */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
          className="md:hidden pointer-events-auto nav-drop flex items-center justify-center h-10 w-10 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-white hover:border-white/30 transition-colors"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        {/* Desktop (md+): ONE centered pill */}
        <div className="hidden md:flex pointer-events-auto nav-drop items-center gap-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 pl-3 pr-2 py-2 shadow-2xl">
          {/* Geometric Angular Logo */}
          <a
            href="#home"
            className="flex items-center justify-center p-1.5 rounded-full hover:bg-white/10 transition-colors mr-1"
            title={site.name}
          >
            <svg
              className="w-[22px] h-[22px] fill-white"
              viewBox="0 0 256 256"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M 256 64 L 256 128 L 192.5 128 L 160 95 L 128 64 L 96 95 L 63.5 128 L 64 128 L 128 192 L 128 256 L 64.5 256 L 32 223 L 0 192 L 0 64 L 64 0 L 192 0 Z M 256 192 L 256 256 L 192.5 256 L 160 223 L 128 192 L 128 128 L 192 128 Z" />
            </svg>
          </a>

          {/* Links */}
          {navLinks.map((link) => {
            const sectionId = link.href.replace("#", "");
            const isActive = activeSection === sectionId;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm font-medium px-3.5 py-1.5 rounded-full transition-colors duration-150 ${
                  isActive
                    ? "text-white bg-white/15"
                    : "text-gray-300 hover:text-white hover:bg-white/10"
                }`}
              >
                {link.label}
              </a>
            );
          })}

          {/* Connect CTA Pill */}
          <a
            href="#contact"
            className="ml-1.5 rounded-full bg-white px-5 py-1.5 text-sm font-semibold text-gray-900 transition-all duration-150 hover:bg-gray-100 hover:scale-[1.02] active:scale-95 shadow-md shadow-black/20"
          >
            Connect
          </a>
        </div>
      </nav>

      {/* Mobile Dropdown Drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden">
          <div className="fixed top-0 left-0 right-0 z-40 bg-zinc-950/95 border-b border-zinc-800 shadow-2xl pt-20 pb-6 px-6 backdrop-blur-xl">
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="py-3 border-b border-zinc-800/80 text-base font-medium text-gray-200 hover:text-white transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-4">
                <a
                  href="#contact"
                  onClick={() => setMenuOpen(false)}
                  className="block w-full text-center rounded-full bg-white py-3 text-sm font-bold text-gray-950 transition-colors hover:bg-gray-100"
                >
                  Connect
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

