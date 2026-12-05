"use client";

import { useState } from "react";
import { advancedFilters, areas, bathroomOptions, bedroomOptions, priceRanges, propertyTypes } from "@/lib/data";
import { ui } from "@/lib/ui";

type Props = {
  mode?: "search" | "advisor";
  onSubmitLabel?: string;
};

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className="mb-2.5 text-[14px] font-semibold text-foreground">{children}</p>;
}

function Chip({
  active,
  children,
  onClick,
}: {
  active: boolean;
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      onMouseDown={(e) => e.preventDefault()}
      className={`${ui.chipBase} ${active ? ui.chipActive : ui.chipInactive}`}
    >
      {children}
    </button>
  );
}

export function SearchFilters({ mode = "search", onSubmitLabel }: Props) {
  const [propertyType, setPropertyType] = useState<string>("all");
  const [price, setPrice] = useState<string>("");
  const [bedrooms, setBedrooms] = useState("Bất kỳ");
  const [bathrooms, setBathrooms] = useState("Bất kỳ");
  const [areaQuery, setAreaQuery] = useState("");
  const [selectedAreas, setSelectedAreas] = useState<string[]>([]);
  const [open, setOpen] = useState<Record<string, boolean>>({});

  const filteredAreas = areas.filter((a) => a.toLowerCase().includes(areaQuery.toLowerCase()));

  const toggleArea = (area: string) => {
    setSelectedAreas((prev) => (prev.includes(area) ? prev.filter((x) => x !== area) : [...prev, area]));
  };

  const label = onSubmitLabel ?? (mode === "advisor" ? "Áp dụng cho trợ lý" : "Xem kết quả");

  return (
    <form
      className={`${ui.surfaceCard} flex h-full flex-col overflow-hidden`}
      onSubmit={(e) => {
        e.preventDefault();
        const target = document.getElementById("ket-qua");
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      }}
    >
      <div className="space-y-6 p-5">
        <div>
          <SectionLabel>Loại bất động sản</SectionLabel>
          <div className="flex flex-wrap gap-2">
            {propertyTypes.map((t) => (
              <Chip key={t.value} active={propertyType === t.value} onClick={() => setPropertyType(t.value)}>
                {t.label}
              </Chip>
            ))}
          </div>
        </div>

        <div>
          <SectionLabel>Khoảng giá (tỷ VNĐ)</SectionLabel>
          <div className="flex flex-wrap gap-2">
            {priceRanges.map((p) => (
              <Chip key={p.value} active={price === p.value} onClick={() => setPrice(price === p.value ? "" : p.value)}>
                {p.label}
              </Chip>
            ))}
          </div>
        </div>

        <div>
          <SectionLabel>Diện tích (m²)</SectionLabel>
          <div className="grid grid-cols-2 gap-3">
            <input type="number" inputMode="numeric" placeholder="Từ" className={ui.fieldInput} aria-label="Diện tích từ" />
            <input type="number" inputMode="numeric" placeholder="Đến" className={ui.fieldInput} aria-label="Diện tích đến" />
          </div>
        </div>

        <div>
          <SectionLabel>Phòng ngủ</SectionLabel>
          <div className="flex flex-wrap gap-2">
            {bedroomOptions.map((o) => (
              <Chip key={o} active={bedrooms === o} onClick={() => setBedrooms(o)}>
                {o}
              </Chip>
            ))}
          </div>
        </div>

        <div>
          <SectionLabel>Phòng tắm</SectionLabel>
          <div className="flex flex-wrap gap-2">
            {bathroomOptions.map((o) => (
              <Chip key={o} active={bathrooms === o} onClick={() => setBathrooms(o)}>
                {o}
              </Chip>
            ))}
          </div>
        </div>

        <div>
          <SectionLabel>Khu vực</SectionLabel>
          <div className="relative">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 shrink-0" aria-hidden="true" width="16" height="16">
                <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
              </svg>
            </span>
            <input
              type="text"
              value={areaQuery}
              onChange={(e) => setAreaQuery(e.target.value)}
              placeholder="Tìm phường/xã..."
              className={`${ui.fieldInput} pl-9`}
              aria-label="Tìm khu vực"
            />
          </div>
          <div className={`mt-2 max-h-56 overflow-auto rounded-xl border border-border bg-[#fbfcfb] p-1.5 ${ui.softScrollbar}`}>
            <div className="space-y-0.5">
              {filteredAreas.map((area) => {
                const checked = selectedAreas.includes(area);
                return (
                  <label key={area} className={`flex cursor-pointer items-center gap-3 rounded-lg px-2.5 py-2 text-[14px] transition-colors ${checked ? "bg-accent/70 text-foreground" : "text-foreground hover:bg-muted"}`}>
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleArea(area)}
                      className="h-4 w-4 rounded-[4px] border-border accent-[var(--primary)] shrink-0"
                    />
                    <span>{area}</span>
                  </label>
                );
              })}
              {filteredAreas.length === 0 && (
                <p className="px-2.5 py-3 text-sm text-muted-foreground">Không tìm thấy khu vực phù hợp.</p>
              )}
            </div>
          </div>
          {selectedAreas.length > 0 && (
            <p className="mt-2 text-xs font-medium text-primary">Đã chọn: {selectedAreas.length} khu vực</p>
          )}
        </div>

        <div className="-mx-1 border-t border-border pt-1">
          {advancedFilters.map((name) => {
            const isOpen = !!open[name];
            return (
              <div key={name} className="border-b border-border px-1 last:border-b-0">
                <button
                  type="button"
                  onClick={() => setOpen((p) => ({ ...p, [name]: !p[name] }))}
                  className="group flex w-full items-center justify-between gap-4 rounded-md py-3.5 text-left text-[15px] font-semibold text-foreground"
                  aria-expanded={isOpen}
                >
                  <span className="group-hover:text-primary transition-colors">{name}</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={`h-4 w-4 text-muted-foreground transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                    aria-hidden="true"
                   width="16" height="16">
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>
                {isOpen && (
                  <div className="pb-4 text-sm leading-6 text-muted-foreground">
                    Tùy chọn sẽ được bổ sung khi kết nối dữ liệu.
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-auto border-t border-border bg-[#fbfcfb] p-4">
        <button type="submit" className={`${ui.btnPrimary} h-12 w-full text-[15px]`}>
          {label}
        </button>
      </div>
    </form>
  );
}
