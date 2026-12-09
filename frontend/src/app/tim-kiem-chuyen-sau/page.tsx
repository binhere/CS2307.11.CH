import { SearchFilters } from "@/components/search-filters";
import { ui } from "@/lib/ui";

const suggestions = [
  "Căn hộ 2 phòng ngủ dưới 4 tỷ, gần metro",
  "Nhà phố sổ hồng riêng ở Gò Vấp, khoảng 60–80 m²",
  "Căn hộ có hồ bơi, gym, phù hợp gia đình có trẻ nhỏ",
  "Ngân sách 5 tỷ nên mua căn hộ hay nhà đất?",
];

export default function DeepSearchPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="grid gap-8 lg:grid-cols-[372px_minmax(0,1fr)] lg:items-start">
        <aside className="lg:sticky lg:top-[92px]">
          <div className="mb-4 px-1">
            <p className={`${ui.sectionKicker} mb-2`}>Tìm kiếm chuyên sâu</p>
            <h1 className="text-[34px] font-bold tracking-[-0.02em] text-foreground">Tiêu chí tư vấn</h1>
            <p className="mt-2 text-[15px] leading-7 text-muted-foreground">Chọn tiêu chí để trợ lý hiểu nhu cầu của bạn.</p>
          </div>
          <SearchFilters mode="advisor" onSubmitLabel="Áp dụng cho trợ lý" />
        </aside>

        <section className="min-w-0">
          <div className={`${ui.surfaceCard} overflow-hidden`}>
            <div className="border-b border-border px-6 py-6">
              <p className={ui.sectionKicker}>Tư vấn AI</p>
              <h2 className="mt-2 text-[34px] font-bold tracking-[-0.02em] text-foreground">Trợ lý tư vấn bất động sản</h2>
              <p className="mt-2 text-[15px] text-muted-foreground">Mô tả nhu cầu, trợ lý sẽ gợi ý và giải thích lý do</p>
            </div>

            <div className="space-y-6 px-6 py-6">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center rounded-full border border-border bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground">
                  Tiêu chí
                </span>
                <span className="text-xs text-muted-foreground">Demo giao diện</span>
              </div>

              <div className="max-w-3xl rounded-2xl rounded-tl-md border border-[#dce7e2] bg-[#f3f8f6] px-5 py-4 text-[15px] leading-7 text-foreground">
                Xin chào. Tôi là trợ lý AI chuyên về bất động sản. Dựa trên các tiêu chí bạn đang nhập, tôi có thể giúp bạn tìm căn hộ hoặc nhà phố phù hợp nhất. Bạn muốn tôi gợi ý Căn hộ/Nhà đất như thế nào?
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    type="button"
                    className="rounded-xl border border-border bg-white px-4 py-3.5 text-left text-[14px] leading-6 text-foreground transition-colors hover:border-[#cfdad5] hover:bg-[#f8faf9]"
                  >
                    {s}
                  </button>
                ))}
              </div>

              <div className="rounded-2xl border border-border bg-white p-3 shadow-[0_1px_2px_rgba(16,24,20,0.02)]">
                <label htmlFor="prompt" className="sr-only">Nhập nhu cầu</label>
                <textarea
                  id="prompt"
                  rows={5}
                  placeholder="Ví dụ: Mình cần căn hộ 2PN ở Thủ Đức, ngân sách 3-4 tỷ, ưu tiên gần trường học..."
                  className={`${ui.fieldTextarea} min-h-[120px]`}
                />
                <div className="mt-2 flex items-center justify-between gap-4 border-t border-border pt-3">
                  <p className="text-xs leading-5 text-muted-foreground">Kết nối API key tại Cài đặt AI để bật tư vấn thực.</p>
                  <button type="button" className={`${ui.btnPrimary} h-10 px-5`}>
                    Gửi
                  </button>
                </div>
              </div>

              <p className="text-xs leading-5 text-muted-foreground">
                Trợ lý AI có thể sai sót. Hãy kiểm tra pháp lý và thông tin thực tế trước khi giao dịch.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
