import Image from "next/image";
import Link from "next/link";
import type { Listing } from "@/lib/listings";

function Spec({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground">
      <span className="text-[#7a8681]" aria-hidden="true">{icon}</span>
      <span>{label}</span>
    </span>
  );
}

function AreaIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-3 w-3 shrink-0" width="12" height="12">
      <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z" />
    </svg>
  );
}
function BedIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-3 w-3 shrink-0" width="12" height="12">
      <path d="M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8" />
      <path d="M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4" />
      <path d="M2 18h20" />
    </svg>
  );
}
function BathIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-3 w-3 shrink-0" width="12" height="12">
      <path d="M9 6 6.5 3.5a1.5 1.5 0 0 0-1-.5C4.68 3 4 3.67 4 4.5V17a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5" />
      <path d="M10 5 8 7" />
      <path d="M2 12h20" />
      <path d="M7 19v2" />
      <path d="M17 19v2" />
    </svg>
  );
}
function PinIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-3 w-3 shrink-0" width="12" height="12">
      <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

export function ListingCard({ listing }: { listing: Listing }) {
  return (
    <Link
      href={`/chi-tiet/${listing.id}`}
      className="group flex h-full w-full flex-col overflow-hidden rounded-[12px] border border-border bg-white shadow-[0_1px_2px_rgba(16,24,20,0.04)] transition-[box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:shadow-[0_6px_16px_rgba(16,24,20,0.08)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/15"
    >
      <div className="relative aspect-[289/216] w-full overflow-hidden bg-[#e9eeec]">
        <Image
          src={listing.image}
          alt={listing.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          sizes="(max-width: 640px) 100vw, (max-width: 1280px) 45vw, 289px"
        />
        <div className="absolute left-2 top-2 flex items-center gap-1">
          <span className="inline-flex items-center rounded bg-white/95 px-1.5 py-0.5 text-[10px] font-semibold text-foreground shadow-sm">
            {listing.type}
          </span>
          {listing.tag && (
            <span className="inline-flex items-center rounded bg-primary/92 px-1.5 py-0.5 text-[10px] font-semibold text-white shadow-sm">
              {listing.tag}
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-3">
        <div className="flex items-baseline gap-1.5">
          <p className="text-[17px] font-bold tracking-[-0.02em] text-primary">{listing.price}</p>
          <p className="text-[11px] text-muted-foreground">{listing.priceNote}</p>
        </div>

        <h3 className="mt-1 line-clamp-2 min-h-[34px] text-[13px] font-semibold leading-[18px] text-foreground">
          {listing.title}
        </h3>

        <p className="mt-1.5 flex items-start gap-1 text-[11px] leading-4 text-muted-foreground">
          <span className="mt-0.5 shrink-0 text-[#7a8681]">
            <PinIcon />
          </span>
          <span className="line-clamp-1">{listing.address}</span>
        </p>

        <div className="mt-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 border-t border-border pt-2.5">
          <Spec icon={<AreaIcon />} label={listing.area} />
          <Spec icon={<BedIcon />} label={`${listing.bedrooms} PN`} />
          <Spec icon={<BathIcon />} label={`${listing.bathrooms} WC`} />
        </div>
      </div>
    </Link>
  );
}
