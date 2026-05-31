import { createContext, useCallback, useContext, useState, type ReactNode } from "react";

type Toast = { id: number; msg: string };
type ToastCtx = { push: (msg: string) => void };

const Ctx = createContext<ToastCtx | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const push = useCallback((msg: string) => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, msg }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 2500);
  }, []);

  return (
    <Ctx.Provider value={{ push }}>
      {children}
      <div className="pointer-events-none fixed bottom-6 right-6 z-[100] flex flex-col gap-2">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="pointer-events-auto flex items-center gap-2 rounded-lg border border-yellow-400/40 bg-neutral-900/95 px-4 py-3 text-sm text-white shadow-xl backdrop-blur"
          >
            <span className="grid h-6 w-6 place-items-center rounded-full bg-yellow-400 text-xs font-bold text-black">✓</span>
            {t.msg}
          </div>
        ))}
      </div>
    </Ctx.Provider>
  );
}

export function useToast() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useToast must be inside <ToastProvider>");
  return c;
}
