import Link from "next/link";
import { BrandLogo } from "@/components/site-header";

const footerLinks = [
  { href: "/", label: "Tìm nhà" },
  { href: "/tim-kiem-chuyen-sau", label: "Tư vấn AI" },
  { href: "/dang-tin", label: "Đăng tin" },
  { href: "/cai-dat-ai", label: "Cài đặt AI" },
  { href: "/du-lieu", label: "Dữ liệu" },
];

export function SiteFooter() {
  return (
    <footer className="mt-14 border-t border-border bg-white/70">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-10 sm:px-6 md:flex-row md:items-start md:justify-between">
        <div className="space-y-3">
          <Link href="/" aria-label="BATDONGSAN AI trang chủ" className="inline-flex rounded-lg">
            <BrandLogo />
          </Link>
          <p className="max-w-md text-[15px] leading-7 text-muted-foreground">
            Tìm kiếm và nhận tư vấn bất động sản tại TP.HCM với trợ lý AI dựa trên dữ liệu tin đăng và tiện ích khu vực.
          </p>
        </div>
        <nav aria-label="Liên kết chân trang" className="flex flex-wrap gap-x-7 gap-y-3 text-[15px] text-muted-foreground">
          {footerLinks.map((link) => (
            <Link key={link.href} href={link.href} className="inline-flex min-h-6 items-center transition-colors hover:text-foreground">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="border-t border-border">
        <p className="mx-auto max-w-7xl px-4 py-5 text-[13px] text-muted-foreground sm:px-6">
          © 2026 BATDONGSAN AI. Thông tin chỉ mang tính tham khảo.
        </p>
      </div>
    </footer>
  );
}
