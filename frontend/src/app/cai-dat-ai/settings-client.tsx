"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ui } from "@/lib/ui";

const PROVIDERS = ["OpenAI", "Google Gemini", "Anthropic"];

export function AiSettingsClient() {
  const searchParams = useSearchParams();
  const next = searchParams.get("next");
  const [provider, setProvider] = useState("");
  const [loadingProviders, setLoadingProviders] = useState(true);
  const [apiKey, setApiKey] = useState("");
  const [model, setModel] = useState("");
  const [remember, setRemember] = useState(false);
  const [status, setStatus] = useState<string>("");

  useEffect(() => {
    const t = setTimeout(() => {
      setProvider(PROVIDERS[0]);
      setLoadingProviders(false);
    }, 500);
    return () => clearTimeout(t);
  }, []);

  const canUseKey = apiKey.trim().length > 0;

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-10">
      <p className={ui.sectionKicker}>Cấu hình</p>
      <h1 className="mt-2 text-[40px] font-bold tracking-[-0.02em] text-foreground">Cài đặt AI</h1>
      <p className="mt-3 max-w-2xl text-[15px] leading-7 text-muted-foreground">
        Tư vấn AI dùng API key của bạn. Key chỉ lưu trong trình duyệt này, tự xóa sau 24 giờ và chỉ được gửi kèm các yêu cầu AI; máy chủ không lưu key.
      </p>
      {next && (
        <p className="mt-3 text-sm text-muted-foreground">
          Sau khi lưu, bạn có thể quay lại: <span className="font-medium text-foreground">{next}</span>
        </p>
      )}

      <div className={`${ui.surfaceCard} mt-8 p-6 sm:p-7`}>
        <div className="space-y-5">
          <div>
            <label htmlFor="provider" className="mb-2 block text-sm font-semibold text-foreground">Nhà cung cấp</label>
            <div className="relative">
              <select
                id="provider"
                value={loadingProviders ? "" : provider}
                onChange={(e) => setProvider(e.target.value)}
                disabled={loadingProviders}
                className={`${ui.fieldInput} appearance-none pr-10 disabled:opacity-70`}
              >
                {loadingProviders ? <option value="">Đang tải…</option> : PROVIDERS.map((p) => <option key={p} value={p}>{p}</option>)}
              </select>
              <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4 shrink-0" width="16" height="16"><path d="m6 9 6 6 6-6"/></svg>
              </span>
            </div>
          </div>

          <div>
            <label htmlFor="apiKey" className="mb-2 block text-sm font-semibold text-foreground">API key</label>
            <input
              id="apiKey"
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="Nhập API key"
              className={ui.fieldInput}
              autoComplete="off"
            />
          </div>

          <div>
            <label htmlFor="model" className="mb-2 block text-sm font-semibold text-foreground">
              Model <span className="font-normal text-muted-foreground">(tùy chọn)</span>
            </label>
            <input
              id="model"
              type="text"
              value={model}
              onChange={(e) => setModel(e.target.value)}
              placeholder={canUseKey ? "Ví dụ: gpt-4o-mini" : "Nhập API key để xem các model dùng được."}
              className={ui.fieldInput}
            />
            {!canUseKey && <p className="mt-2 text-xs text-muted-foreground">Nhập API key để xem các model dùng được.</p>}
          </div>

          <label className="flex items-start gap-3 rounded-xl border border-border bg-[#f8faf9] p-4">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded-[4px] border-border accent-[var(--primary)] shrink-0"
            />
            <span>
              <span className="block text-sm font-semibold text-foreground">Nhớ trên thiết bị này</span>
              <span className="mt-1 block text-sm leading-6 text-muted-foreground">
                Nếu không chọn, key sẽ bị xóa khi bạn đóng tab. Dù chọn hay không, key tự xóa sau 24 giờ.
              </span>
            </span>
          </label>

          <div className="flex flex-wrap gap-3 pt-1">
            <button
              type="button"
              onClick={() => setStatus(canUseKey ? "Đã kiểm tra kết nối (demo giao diện)." : "Vui lòng nhập API key trước khi kiểm tra.")}
              className={ui.btnSecondary}
            >
              Kiểm tra
            </button>
            <button
              type="button"
              onClick={() => setStatus(canUseKey ? "Đã lưu cài đặt AI cục bộ (demo giao diện)." : "Vui lòng nhập API key trước khi lưu.")}
              className={ui.btnPrimary}
            >
              Lưu
            </button>
            <button
              type="button"
              onClick={() => { setApiKey(""); setModel(""); setRemember(false); setStatus("Đã xóa key khỏi biểu mẫu (demo giao diện)."); }}
              className={ui.btnSecondary}
            >
              Xóa key
            </button>
          </div>

          {status && (
            <p className="rounded-xl border border-[#dbe8e3] bg-[#f3f8f6] px-4 py-3 text-sm text-foreground" role="status">
              {status}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
