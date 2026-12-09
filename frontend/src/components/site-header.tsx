"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navItems } from "@/lib/data";
import { ui } from "@/lib/ui";

function LogoMark() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-[20px] w-[20px] shrink-0" aria-hidden="true" width="20" height="20">
      <path d="M10 12h4" /><path d="M10 8h4" /><path d="M14 21v-3a2 2 0 0 0-4 0v3" />
      <path d="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2" />
      <path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16" />
    </svg>
  );
}

function GearIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 shrink-0" aria-hidden="true" width="20" height="20">
      <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 1-2.1-.27l-.13-.13a2 2 0 0 0-2.83 0l-.31.31a2 2 0 0 0 0 2.83l.13.13a2 2 0 0 1 .27 2.1l-.09.15a2 2 0 0 1-1.74 1H2a2 2 0 0 0-2 2v.44a2 2 0 0 0 2 2h.18a2 2 0 0 1 1.74 1l.09.15a2 2 0 0 1-.27 2.1l-.13.13a2 2 0 0 0 0 2.83l.31.31a2 2 0 0 0 2.83 0l.13-.13a2 2 0 0 1 2.1-.27l.15.09a2 2 0 0 1 1 1.74V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 1 2.1.27l.13.13a2 2 0 0 0 2.83 0l.31-.31a2 2 0 0 0 0-2.83l-.13-.13a2 2 0 0 1-.27-2.1l.09-.15a2 2 0 0 1 1.74-1H22a2 2 0 0 0 2-2v-.44a2 2 0 0 0-2-2h-.18a2 2 0 0 1-1.74-1l-.09-.15a2 2 0 0 1 .27-2.1l.13-.13a2 2 0 0 0 0-2.83l-.31-.31a2 2 0 0 0-2.83 0l-.13.13a2 2 0 0 1-2.1.27l-.15-.09a2 2 0 0 1-1-1.74V4a2 2 0 0 0-2-2z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

export function BrandLogo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-2.5 shrink-0">
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-[0_1px_2px_rgba(31,106,84,0.25)] shrink-0">
        <LogoMark />
      </span>
      <span className="leading-tight">
        <span className="block text-[15px] font-bold tracking-[-0.01em] text-foreground">BATDONGSAN AI</span>
        {!compact && <span className="hidden text-[12px] text-muted-foreground sm:block">Tư vấn bất động sản TP.HCM</span>}
      </span>
    </span>
  );
}

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-border/90 bg-[rgba(246,248,247,0.88)] backdrop-blur-md supports-[backdrop-filter]:bg-[rgba(246,248,247,0.78)]">
      <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 shrink-0">
        <div className="flex items-center gap-7">
          <Link href="/" aria-label="BATDONGSAN AI trang chủ" className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <BrandLogo />
          </Link>
          <nav aria-label="Chính" className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link key={item.href} href={item.href} className={`${ui.navLinkBase} ${active ? ui.navLinkActive : ui.navLinkInactive}`}>
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-2.5">
          <Link href="/dang-tin" className={`${ui.btnPrimary} h-10 px-4 text-sm`}>
            Đăng tin
          </Link>
          <Link
            href={`/cai-dat-ai?next=${encodeURIComponent(pathname || "/")}`}
            className={ui.iconBtn}
            aria-label="Cài đặt AI"
            title="Cài đặt AI"
          >
            <GearIcon />
          </Link>
        </div>
      </div>
      <div className="border-t border-border/80 md:hidden">
        <nav aria-label="Chính mobile" className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 py-2 sm:px-6">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link key={item.href} href={item.href} className={`${ui.navLinkBase} whitespace-nowrap ${active ? ui.navLinkActive : ui.navLinkInactive}`}>
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
