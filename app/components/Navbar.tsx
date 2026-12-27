"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/journey", label: "Journey" },
  { href: "/offerings", label: "Offerings" },
  { href: "/impact", label: "Rural Impact" },
  { href: "/media", label: "Media" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E7E2D8] bg-[#FAF8F4]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        {/* LOGO + NAME */}
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="flex items-center gap-2.5 sm:gap-3"
        >
          <img
            src="/images/logo.png"
            alt="Hemarūpa Caitanya Dāsa logo"
            className="h-9 w-9 shrink-0 rounded-full object-cover sm:h-10 sm:w-10"
          />
          <span className="font-serif-editorial text-lg font-semibold leading-tight text-[#1C1917] sm:text-xl">
            Hemarūpa Caitanya Dāsa
          </span>
        </Link>

        {/* DESKTOP NAV */}
        <nav className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition ${
                  isActive
                    ? "text-[#9A6B3E]"
                    : "text-[#44403C] hover:text-[#9A6B3E]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/invite"
            className="rounded-full bg-[#1C1917] px-5 py-2.5 text-sm font-medium text-[#FAF8F4] transition hover:bg-[#9A6B3E]"
          >
            Invite
          </Link>
        </nav>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
          className="rounded-lg p-2 text-[#1C1917] transition hover:bg-[#EFEAE1] md:hidden"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* MOBILE DROPDOWN MENU */}
      {menuOpen && (
        <div className="border-t border-[#E7E2D8] bg-[#FAF8F4] px-6 py-4 md:hidden">
          <nav className="flex flex-col gap-3">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`rounded-lg px-2 py-2 text-sm font-medium transition ${
                    isActive
                      ? "bg-[#EFEAE1] text-[#9A6B3E]"
                      : "text-[#44403C] hover:bg-[#EFEAE1] hover:text-[#9A6B3E]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/invite"
              onClick={() => setMenuOpen(false)}
              className="mt-2 rounded-full bg-[#1C1917] px-5 py-2.5 text-center text-sm font-medium text-[#FAF8F4] transition hover:bg-[#9A6B3E]"
            >
              Invite
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}