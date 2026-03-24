"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import type { ReactNode } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/booking", label: "Booking" },
  { href: "/contact", label: "Contact" },
];

export function SiteFrame({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[linear-gradient(180deg,rgba(200,16,46,0.14),rgba(0,0,0,0.35))] backdrop-blur-xl">
        <nav className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10">
          <Link href="/" className="font-display text-xs text-white sm:text-sm">
            PRO TECH PERFORMANCE
          </Link>

          <div className="hidden items-center gap-5 md:flex">
            {links.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-xs font-medium tracking-wide transition ${
                    active ? "text-white" : "text-white/75 hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          <Link
            href="/booking"
            className="inline-flex h-10 items-center rounded-full border border-red-300/25 bg-[linear-gradient(135deg,rgba(200,16,46,0.45),rgba(255,255,255,0.1))] px-4 text-xs font-semibold tracking-wide text-white shadow-[0_0_0_1px_rgba(255,255,255,0.1),0_0_28px_-8px_rgba(200,16,46,0.85)] transition hover:shadow-[0_0_0_1px_rgba(255,255,255,0.22),0_0_36px_-8px_rgba(255,48,79,1)]"
          >
            Get a Quote
          </Link>
        </nav>
      </header>

      <main>{children}</main>

      <a
        href="https://wa.me/60123456789?text=Hi%20PRO%20TECH%2C%20I%20want%20a%20quote."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-4 right-4 z-50 inline-flex h-12 items-center rounded-full border border-red-300/30 bg-[linear-gradient(135deg,rgba(200,16,46,0.86),rgba(5,5,5,0.92))] px-4 text-sm font-semibold text-white shadow-[0_8px_30px_-10px_rgba(255,48,79,0.75)] backdrop-blur"
      >
        <MessageCircle className="mr-2 h-4 w-4" />
        WhatsApp
      </a>
    </div>
  );
}

