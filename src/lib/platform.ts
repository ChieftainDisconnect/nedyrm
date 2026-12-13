// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { isTauri } from "@tauri-apps/api/core";

export const IS_TAURI = isTauri();
export const IS_MAC = typeof navigator !== "undefined" && /Mac/i.test(navigator.userAgent);
