"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/dashboard", label: "Artist profiles" },
  { href: "/analyze", label: "New profile" },
];

export function Mark({ large = false }: { large?: boolean }) {
  const size = large ? 34 : 28;
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M25.5 7.5A12 12 0 1 0 25.5 24.5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path d="M18 10.5 24 16l-6 5.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="12" cy="16" r="2.5" fill="currentColor" />
    </svg>
  );
}

export function Wordmark({ size = "sm" }: { size?: "sm" | "lg" }) {
  return (
    <span className={`inline-flex items-center gap-2 text-bone ${size === "lg" ? "text-xl" : "text-base"}`}>
      <span className="text-violet"><Mark large={size === "lg"} /></span>
      <span className="font-semibold uppercase tracking-[-0.04em]">Cortex</span>
    </span>
  );
}

export function Nav() {
  const path = usePathname();
  if (path === "/") return null;
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink/82 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center px-5 md:px-8">
        <Link href="/" aria-label="Cortex home"><Wordmark /></Link>
        <nav className="ml-8 flex h-full items-center gap-6">
          {LINKS.map((link) => {
            const active = path === link.href || path.startsWith(`${link.href}/`);
            return (
              <Link key={link.href} href={link.href} className={`relative flex h-full items-center text-sm ${active ? "text-bone" : "text-fog hover:text-bone"}`}>
                {link.label}
                {active && <span className="absolute inset-x-0 bottom-0 h-0.5 bg-violet" />}
              </Link>
            );
          })}
        </nav>
        <div className="mono ml-auto hidden items-center gap-2 text-[10px] uppercase tracking-[.16em] text-fog sm:flex">
          <span className="h-1.5 w-1.5 rounded-full bg-violet shadow-[0_0_12px_#C8FF3D]" /> System ready
        </div>
      </div>
    </header>
  );
}
