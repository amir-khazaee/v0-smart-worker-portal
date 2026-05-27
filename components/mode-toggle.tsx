"use client"

import { useMode } from "./mode-context"

export function ModeToggle() {
  const { mode, setMode, isTeenMode } = useMode()

  return (
    <div className="flex items-center justify-center">
      <div className="relative flex rounded-xl overflow-hidden bg-muted border border-border">
        <button
          onClick={() => setMode("elderly")}
          className={`relative z-10 font-semibold transition-all duration-200 ${
            !isTeenMode
              ? "px-5 py-2.5 text-sm bg-primary text-primary-foreground"
              : "px-5 py-2.5 text-sm text-muted-foreground hover:text-foreground"
          }`}
        >
          نسخه پیشکسوتان
        </button>
        <button
          onClick={() => setMode("teen")}
          className={`relative z-10 font-semibold transition-all duration-200 ${
            isTeenMode
              ? "px-5 py-2.5 text-sm bg-primary text-primary-foreground"
              : "px-5 py-2.5 text-sm text-muted-foreground hover:text-foreground"
          }`}
        >
          نسخه اعضا
        </button>
      </div>
    </div>
  )
}
