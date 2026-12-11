"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";

/**
 * 브라우저 저장소(localStorage)를 React 상태처럼 읽고 쓰는 작은 저장소.
 * - 서버 스냅샷은 항상 null → 정적 HTML 과 첫 렌더가 어긋나지 않는다.
 * - 같은 탭의 변경은 리스너로, 다른 탭의 변경은 storage 이벤트로 반영한다.
 * - 서버에는 아무것도 보내지 않는다.
 */
const listeners = new Map<string, Set<() => void>>();
const cache = new Map<string, string | null>();

function subscribeKey(key: string, onChange: () => void) {
  let set = listeners.get(key);
  if (!set) {
    set = new Set();
    listeners.set(key, set);
  }
  set.add(onChange);
  const onStorage = (event: StorageEvent) => {
    if (event.key === key) {
      cache.delete(key);
      onChange();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    set?.delete(onChange);
    window.removeEventListener("storage", onStorage);
  };
}

export function readKey(key: string): string | null {
  if (cache.has(key)) return cache.get(key) ?? null;
  let value: string | null = null;
  try {
    value = window.localStorage.getItem(key);
  } catch {
    value = null;
  }
  cache.set(key, value);
  return value;
}

export function writeKey(key: string, value: string | null): void {
  try {
    if (value === null) window.localStorage.removeItem(key);
    else window.localStorage.setItem(key, value);
  } catch {
    /* 저장 실패는 무시한다(사생활 보호 모드 등) */
  }
  cache.set(key, value);
  listeners.get(key)?.forEach((listener) => listener());
}

export function useStoredValue(key: string): string | null {
  const subscribe = useCallback((onChange: () => void) => subscribeKey(key, onChange), [key]);
  const getSnapshot = useCallback(() => readKey(key), [key]);
  const getServerSnapshot = useCallback(() => null, []);
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function useStoredJson<T>(key: string): T | null {
  const raw = useStoredValue(key);
  return useMemo(() => {
    if (!raw) return null;
    try {
      return JSON.parse(raw) as T;
    } catch {
      return null;
    }
  }, [raw]);
}
