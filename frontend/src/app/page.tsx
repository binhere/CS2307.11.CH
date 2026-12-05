import Link from "next/link";
import { SearchFilters } from "@/components/search-filters";
import { HeroSearch } from "@/components/hero-search";
import { ListingCard } from "@/components/listing-card";
import { featuredListings } from "@/lib/listings";
import { ui } from "@/lib/ui";

export default function Home() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_372px] lg:items-start">
        <section className="min-w-0 pt-1">
          <p className={`${ui.sectionKicker} mb-4`}>Nền tảng tìm kiếm bất động sản TP.HCM</p>
          <h1 className="max-w-4xl text-[40px] font-bold leading-[1.12] tracking-[-0.03em] text-foreground sm:text-[52px]">
            Tìm ngôi nhà phù hợp tại
            <span className="block">TP. Hồ Chí Minh</span>
          </h1>
          <p className="mt-5 max-w-2xl text-[17px] leading-8 text-muted-foreground">
            Lọc theo ngân sách, khu vực và tiện ích — hoặc để trợ lý AI tư vấn theo nhu cầu của bạn.
          </p>

          <HeroSearch />

          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link
              href="/tim-kiem-chuyen-sau"
              className="text-[15px] font-medium text-primary underline decoration-transparent underline-offset-4 transition-colors hover:decoration-current"
            >
              Chưa rõ nhu cầu? Hỏi trợ lý AI
            </Link>
            <a
              href="#ket-qua"
              className="text-[15px] font-medium text-muted-foreground underline decoration-transparent underline-offset-4 transition-colors hover:text-foreground hover:decoration-current"
            >
              Bỏ qua bộ lọc, xem kết quả
            </a>
          </div>

          <div id="ket-qua" tabIndex={-1} className="mt-10 scroll-mt-24">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-semibold text-primary">Kết quả tìm kiếm</p>
                <h2 className="mt-1.5 text-[28px] font-bold tracking-[-0.02em] text-foreground">Bất động sản nổi bật</h2>
                <p className="mt-1.5 text-[14px] leading-6 text-muted-foreground">
                  Một vài gợi ý phù hợp để bạn tham khảo nhanh.
                </p>
              </div>
              <p className="shrink-0 text-sm text-muted-foreground">
                Hiển thị <span className="font-semibold text-foreground">{featuredListings.length}</span> kết quả
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-x-5 gap-y-6 sm:grid-cols-2 xl:grid-cols-3">
              {featuredListings.map((listing) => (
                <ListingCard key={listing.id} listing={listing} />
              ))}
            </div>
          </div>
        </section>

        <aside id="bo-loc" className="scroll-mt-24 lg:sticky lg:top-[92px]">
          <div className="mb-3 flex items-end justify-between gap-4 px-1">
            <div>
              <h2 className="text-[28px] font-bold tracking-[-0.02em] text-foreground">Bộ lọc</h2>
              <p className="mt-1 text-sm text-muted-foreground">Thu hẹp kết quả theo nhu cầu</p>
            </div>
          </div>
          <SearchFilters mode="search" />
        </aside>
      </div>
    </div>
  );
}
