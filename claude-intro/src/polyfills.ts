// Buffer polyfill for browser
import { Buffer as BufferPolyfill } from 'buffer/'

// 전역 타입 확장
declare global {
    interface Window {
        Buffer: typeof BufferPolyfill
        global: typeof globalThis
    }
    // eslint-disable-next-line no-var
    var global: typeof globalThis
}

// Buffer를 전역으로 설정 (gray-matter가 사용)
if (typeof window !== 'undefined') {
    window.Buffer = BufferPolyfill
    window.global = window
        ; (globalThis as any).Buffer = BufferPolyfill
}

// Node.js 스타일 global 객체 설정
if (typeof (globalThis as any)['global'] === 'undefined') {
    (globalThis as any)['global'] = globalThis
}

export { BufferPolyfill as Buffer }

// 브라우저 저장소를 쓸 수 없는 환경(비공개 창, 샌드박스)에서도 화면이 멈추지 않도록 메모리 저장소로 대신한다
(['localStorage', 'sessionStorage'] as const).forEach((name) => {
  try {
    const s = window[name];
    const k = '__probe__';
    s.setItem(k, '1');
    s.removeItem(k);
  } catch {
    const mem = new Map<string, string>();
    const fallback = {
      getItem: (k: string) => (mem.has(k) ? (mem.get(k) as string) : null),
      setItem: (k: string, v: string) => void mem.set(k, String(v)),
      removeItem: (k: string) => void mem.delete(k),
      clear: () => mem.clear(),
      key: (i: number) => Array.from(mem.keys())[i] ?? null,
      get length() { return mem.size; },
    };
    try { Object.defineProperty(window, name, { value: fallback, configurable: true }); } catch { /* 무시 */ }
  }
});
