import { ui } from "@/lib/ui";

export default function PostListingPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="max-w-3xl">
        <p className={ui.sectionKicker}>Quản lý tin đăng</p>
        <h1 className="mt-2 text-[40px] font-bold tracking-[-0.02em] text-foreground">Đăng tin</h1>
        <p className="mt-3 text-[16px] leading-7 text-muted-foreground">Tin hiển thị ngay sau khi đăng.</p>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className={`${ui.surfaceCard} p-6 sm:p-8`}>
          <div className="flex items-start gap-4">
            <div className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent text-primary ring-1 ring-[#d7e7e1]">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 shrink-0" aria-hidden="true" width="20" height="20">
                <circle cx="12" cy="12" r="10" /><path d="M12 16v-4" /><path d="M12 8h.01" />
              </svg>
            </div>
            <div>
              <h2 className="text-[24px] font-bold tracking-[-0.01em] text-foreground">Đang tải</h2>
              <p className="mt-2 max-w-2xl text-[15px] leading-7 text-muted-foreground">
                Biểu mẫu đăng tin sẽ xuất hiện tại đây sau khi kết nối đăng nhập và nguồn dữ liệu. Đây là giao diện khung theo đúng sitemap của hệ thống.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button type="button" className={ui.btnPrimary}>Tạo tin mới</button>
                <button type="button" className={ui.btnSecondary}>Tải lại</button>
              </div>
            </div>
          </div>
        </div>

        <div className={`${ui.surfaceCard} p-6`}>
          <h3 className="text-[16px] font-semibold text-foreground">Lưu ý khi đăng tin</h3>
          <ul className="mt-4 space-y-3 text-[14px] leading-6 text-muted-foreground">
            <li className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-primary/70 shrink-0" /><span>Cung cấp thông tin giá, diện tích, pháp lý rõ ràng.</span></li>
            <li className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-primary/70 shrink-0" /><span>Hình ảnh và mô tả chính xác giúp tăng độ tin cậy.</span></li>
            <li className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-primary/70 shrink-0" /><span>Kiểm tra thông tin trước khi giao dịch.</span></li>
          </ul>
        </div>
      </div>
    </div>
  );
}
