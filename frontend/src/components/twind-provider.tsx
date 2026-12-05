"use client";

import { install } from "@twind/core";
import config from "@/lib/twind.config";

declare global {
  interface Window {
    __twind_installed__?: boolean;
  }
}

if (typeof window !== "undefined" && !window.__twind_installed__) {
  install(config);
  window.__twind_installed__ = true;
}

export function TwindProvider() {
  return null;
}
