import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { featuredListings, getListingById } from "@/lib/listings";
import { ListingCard } from "@/components/listing-card";
import { ui } from "@/lib/ui";

function IconWrap({ children }: { children: React.ReactNode }) {
  return <span className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] bg-accent text-primary">{children}</span>;
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-border py-3 text-[14px] last:border-b-0">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium text-foreground">{value}</span>
    </div>
  );
}

function AreaIcon() {
  return (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5 shrink-0" width="20" height="20"><path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z" /></svg>);
}
function BedIcon() {
  return (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 shrink-0" width="20" height="20"><path d="M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8" /><path d="M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4" /><path d="M2 18h20" /></svg>);
}
function BathIcon() {
  return (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 shrink-0" width="20" height="20"><path d="M9 6 6.5 3.5a1.5 1.5 0 0 0-1-.5C4.68 3 4 3.67 4 4.5V17a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5" /><path d="M10 5 8 7" /><path d="M2 12h20" /><path d="M7 19v2" /><path d="M17 19v2" /></svg>);
}
function PinIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={`${className} shrink-0`} width="16" height="16"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" /><circle cx="12" cy="10" r="3" /></svg>);
}
function PhoneIcon() {
  return (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 shrink-0" width="20" height="20"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.15 12.81 19.79 19.79 0 0 1 1.08 4.16 2 2 0 0 1 3.06 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>);
}
function ArrowLeftIcon() {
  return (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 shrink-0" width="16" height="16"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>);
}

export function generateStaticParams() {
  return featuredListings.map((l) => ({ id: l.id }));
}

export default async function ListingDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const listing = getListingById(id);
  if (!listing) notFound();

  const related = featuredListings.filter((l) => l.id !== listing.id).slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
      <div className="mb-4 flex flex-wrap items-center gap-2 text-[13px] text-muted-foreground">
        <Link href="/" className="inline-flex items-center gap-1.5 hover:text-foreground">
          <ArrowLeftIcon />
          Tìm nhà
        </Link>
        <span>/</span>
        <span className="text-foreground">Chi tiết</span>
        <span>/</span>
        <span className="max-w-full truncate">{listing.id}</span>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start">
        <div className="min-w-0 space-y-5">
          <div className={`${ui.surfaceCard} overflow-hidden`}>
            <div className="relative aspect-[16/9] w-full bg-[#e9eeec]">
              <Image
                src={listing.image}
                alt={listing.title}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 960px"
              />
              <div className="absolute left-4 top-4 flex items-center gap-2">
                <span className="inline-flex items-center rounded-md bg-white/95 px-2.5 py-1 text-[12px] font-semibold text-foreground shadow-sm">{listing.type}</span>
                {listing.tag && <span className="inline-flex items-center rounded-md bg-primary/92 px-2.5 py-1 text-[12px] font-semibold text-white shadow-sm">{listing.tag}</span>}
              </div>
            </div>
            {listing.images.length > 1 && (
              <div className="grid grid-cols-4 gap-2 border-t border-border bg-[#fbfcfb] p-3">
                {listing.images.slice(0, 4).map((img, i) => (
                  <div key={img + i} className={`relative aspect-[4/3] overflow-hidden rounded-[8px] border ${i === 0 ? "border-primary ring-2 ring-primary/15" : "border-border"} bg-[#eef2f0]`}>
                    <Image src={img} alt={`${listing.title} ${i + 1}`} fill className="object-cover" sizes="160px" />
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className={`${ui.surfaceCard} p-5 sm:p-6`}>
            <p className="text-[14px] font-medium text-muted-foreground">{listing.type}</p>
            <h1 className="mt-2 text-[28px] font-bold leading-[1.25] tracking-[-0.02em] text-foreground sm:text-[34px]">
              {listing.title}
            </h1>
            <p className="mt-3 flex items-start gap-2 text-[15px] leading-7 text-muted-foreground">
              <span className="mt-1 text-[#7a8681]"><PinIcon className="h-4 w-4" /></span>
              <span>{listing.address}</span>
            </p>

            <div className="mt-5 flex flex-wrap items-end gap-x-4 gap-y-2 border-y border-border py-4">
              <p className="text-[30px] font-bold tracking-[-0.02em] text-primary">{listing.price}</p>
              <p className="pb-1 text-[14px] text-muted-foreground">{listing.priceNote}</p>
              <p className="ml-auto pb-1 text-[13px] text-muted-foreground">Mã tin: <span className="font-medium text-foreground">{listing.id}</span></p>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3">
              <div className="rounded-[12px] border border-border bg-[#fbfcfb] p-4">
                <IconWrap><AreaIcon /></IconWrap>
                <p className="mt-3 text-[13px] text-muted-foreground">Diện tích</p>
                <p className="mt-1 text-[17px] font-semibold text-foreground">{listing.area}</p>
              </div>
              <div className="rounded-[12px] border border-border bg-[#fbfcfb] p-4">
                <IconWrap><BedIcon /></IconWrap>
                <p className="mt-3 text-[13px] text-muted-foreground">Phòng ngủ</p>
                <p className="mt-1 text-[17px] font-semibold text-foreground">{listing.bedrooms} PN</p>
              </div>
              <div className="rounded-[12px] border border-border bg-[#fbfcfb] p-4">
                <IconWrap><BathIcon /></IconWrap>
                <p className="mt-3 text-[13px] text-muted-foreground">Phòng tắm</p>
                <p className="mt-1 text-[17px] font-semibold text-foreground">{listing.bathrooms} WC</p>
              </div>
            </div>
          </div>

          <div className={`${ui.surfaceCard} p-5 sm:p-6`}>
            <h2 className="text-[22px] font-bold tracking-[-0.01em] text-foreground">Thông tin mô tả</h2>
            <p className="mt-4 whitespace-pre-line text-[15px] leading-8 text-[#3f4a46]">{listing.description}</p>
          </div>

          <div className={`${ui.surfaceCard} p-5 sm:p-6`}>
            <h2 className="text-[22px] font-bold tracking-[-0.01em] text-foreground">Đặc điểm bất động sản</h2>
            <div className="mt-4 grid gap-x-8 sm:grid-cols-2">
              <InfoRow label="Diện tích" value={listing.area} />
              <InfoRow label="Mức giá" value={listing.price} />
              <InfoRow label="Phòng ngủ" value={`${listing.bedrooms} phòng`} />
              <InfoRow label="Phòng tắm" value={`${listing.bathrooms} phòng`} />
              <InfoRow label="Hướng" value={listing.direction} />
              <InfoRow label="Pháp lý" value={listing.legal} />
              <InfoRow label="Nội thất" value={listing.furniture} />
              <InfoRow label="Ngày đăng" value={listing.publishedAt} />
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {listing.features.map((f) => (
                <span key={f} className="inline-flex items-center rounded-full border border-[#d7e7e1] bg-accent px-3 py-1.5 text-[13px] font-medium text-accent-foreground">
                  {f}
                </span>
              ))}
            </div>
          </div>

          <div className={`${ui.surfaceCard} p-5 sm:p-6`}>
            <h2 className="text-[22px] font-bold tracking-[-0.01em] text-foreground">Tiện ích xung quanh</h2>
            <p className="mt-2 text-[15px] leading-7 text-muted-foreground">
              Khám phá các địa điểm và tiện ích liên kết với bất động sản này.
            </p>
            <div className="mt-5 rounded-[14px] border border-border bg-[#fbfcfb] p-6">
              <div className="flex min-h-[180px] flex-col items-center justify-center text-center">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-accent text-primary ring-1 ring-[#d7e7e1]">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 shrink-0" width="20" height="20" aria-hidden="true">
                    <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <p className="mt-4 text-[15px] font-medium text-foreground">Đang tải knowledge graph…</p>
                <p className="mt-1 max-w-md text-[14px] leading-6 text-muted-foreground">
                  Dữ liệu tiện ích khu vực sẽ hiển thị khi kết nối nguồn dữ liệu.
                </p>
              </div>
            </div>
          </div>
        </div>

        <aside className="space-y-5 lg:sticky lg:top-[92px]">
          <div className={`${ui.surfaceCard} p-5`}>
            <p className="text-[13px] font-medium text-muted-foreground">Người đăng</p>
            <div className="mt-4 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-[16px] font-bold text-primary ring-1 ring-[#d7e7e1]">
                {listing.contactName.split(" ").slice(-1)[0].charAt(0)}
              </div>
              <div>
                <p className="text-[16px] font-semibold text-foreground">{listing.contactName}</p>
                <p className="text-[13px] text-muted-foreground">Môi giới / Chủ nhà</p>
              </div>
            </div>
            <a
              href={`tel:${listing.contactPhone.replace(/\s/g, "")}`}
              className={`${ui.btnPrimary} mt-5 h-12 w-full`}
            >
              <PhoneIcon />
              {listing.contactPhone}
            </a>
            <button type="button" className={`${ui.btnSecondary} mt-3 h-11 w-full`}>
              Yêu cầu tư vấn
            </button>
            <p className="mt-4 text-[12px] leading-5 text-muted-foreground">
              Liên hệ để xác nhận tình trạng bất động sản và thông tin pháp lý.
            </p>
          </div>

          <div className={`${ui.surfaceCard} p-5`}>
            <h3 className="text-[16px] font-semibold text-foreground">Thông tin nhanh</h3>
            <div className="mt-3">
              <InfoRow label="Loại BĐS" value={listing.type} />
              <InfoRow label="Khu vực" value={listing.address.replace(", TP. Hồ Chí Minh", "")} />
              <InfoRow label="Giá" value={listing.price} />
              <InfoRow label="Diện tích" value={listing.area} />
            </div>
          </div>
        </aside>
      </div>

      <section className="mt-10">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-primary">Gợi ý thêm</p>
            <h2 className="mt-1.5 text-[26px] font-bold tracking-[-0.02em] text-foreground">Bất động sản tương tự</h2>
          </div>
          <Link href="/" className="text-[14px] font-medium text-primary hover:underline">Xem thêm</Link>
        </div>
        <div className="mt-6 grid grid-cols-1 justify-items-center gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {related.map((item) => (
            <ListingCard key={item.id} listing={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
