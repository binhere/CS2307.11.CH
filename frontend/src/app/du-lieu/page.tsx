import { ui } from "@/lib/ui";

export default function DataPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
      <p className={ui.sectionKicker}>Hệ thống</p>
      <h1 className="mt-2 text-[40px] font-bold tracking-[-0.02em] text-foreground">Dữ liệu</h1>
      <p className="mt-3 max-w-2xl text-[15px] leading-7 text-muted-foreground">
        Khu vực quản lý và theo dõi nguồn dữ liệu tin đăng, tiện ích khu vực và trạng thái đồng bộ.
      </p>

      <div className={`${ui.surfaceCard} mt-8 p-6 sm:p-8`}>
        <div className="flex items-center gap-4 text-foreground">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-accent text-primary ring-1 ring-[#d7e7e1] shrink-0">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 animate-spin shrink-0" aria-hidden="true" width="20" height="20">
              <path d="M21 12a9 9 0 1 1-6.22-8.56" />
            </svg>
          </span>
          <div>
            <h2 className="text-[24px] font-bold tracking-[-0.01em]">Đang kiểm tra đăng nhập…</h2>
            <p className="mt-1 text-[15px] leading-7 text-muted-foreground">Vui lòng đợi trong giây lát. Nội dung sẽ hiển thị khi xác thực hoàn tất.</p>
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {[
            { label: "Tin đăng", value: "—" },
            { label: "Khu vực", value: "—" },
            { label: "Lần đồng bộ", value: "—" },
          ].map((item) => (
            <div key={item.label} className="rounded-xl border border-border bg-[#fbfcfb] p-5">
              <p className="text-sm text-muted-foreground">{item.label}</p>
              <p className="mt-2 text-[30px] font-bold tracking-[-0.02em] text-foreground">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
