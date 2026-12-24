"use client";
import { useSyncExternalStore } from "react";

/** 1cm 가 화면에서 몇 픽셀인지. 화면마다 달라 카드로 한 번 맞추면 이 브라우저가 기억한다. */
const KEY = "screen-px-per-cm";
/** 휴대폰은 화면이 촘촘해 같은 1cm 에 픽셀이 더 들어간다. 맞추기 전에 쓰는 어림값이다. */
const PHONE = 60;
const DESKTOP = 44;
export const SCALE_LIMITS = { min: 30, max: 80 };

const listeners = new Set<() => void>();
let memory: number | undefined;
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};
function saved() {
  if (memory) return memory;
  try {
    return Number(localStorage.getItem(KEY)) || 0;
  } catch {
    return 0;
  }
}
function save(value: number) {
  memory = value;
  try {
    localStorage.setItem(KEY, String(value));
  } catch {
    // 저장이 막힌 창에서는 이 탭이 열려 있는 동안만 기억한다.
  }
  listeners.forEach((listener) => listener());
}

export function useScreenScale(isMobile: boolean) {
  const fitted = useSyncExternalStore(subscribe, saved, () => 0);
  return {
    pxPerCm: fitted || (isMobile ? PHONE : DESKTOP),
    fitted: fitted > 0,
    fit: save,
  };
}
