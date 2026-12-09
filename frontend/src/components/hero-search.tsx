"use client";

import { useState } from "react";
import { ui } from "@/lib/ui";

export function HeroSearch() {
  const [query, setQuery] = useState("");

  return (
    <form
      className="mt-7 flex w-full max-w-2xl flex-col gap-3 sm:flex-row sm:items-center"
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        const target = document.getElementById("ket-qua");
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      }}
    >
      <label className="relative min-w-0 flex-1" aria-label="Tìm kiếm bất động sản">
        <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-5 w-5 shrink-0"
            aria-hidden="true"
           width="20" height="20">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
        </span>
        <input
          type="search"
          name="q"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Tên dự án, đường, phường hoặc từ khóa…"
          className={`${ui.fieldInput} h-12 bg-white pl-11 pr-4 text-[15px] shadow-[0_1px_2px_rgba(16,24,20,0.03)]`}
          aria-label="Tìm kiếm bất động sản"
        />
      </label>
      <button type="submit" className={`${ui.btnPrimary} h-12 px-6 text-[15px] sm:min-w-[132px]`}>
        Tìm kiếm
      </button>
    </form>
  );
}
