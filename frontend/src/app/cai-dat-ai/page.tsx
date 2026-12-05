import { Suspense } from "react";
import { AiSettingsClient } from "./settings-client";

export default function AiSettingsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-10">
          <p className="text-sm font-medium text-primary">Cấu hình</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground">Cài đặt AI</h1>
          <p className="mt-3 text-sm text-muted-foreground">Đang tải…</p>
        </div>
      }
    >
      <AiSettingsClient />
    </Suspense>
  );
}
