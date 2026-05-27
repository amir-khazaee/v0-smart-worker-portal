"use client"

import { useMode } from "./mode-context"

export function ModeToggle() {
  const { mode, setMode, isTeenMode } = useMode()

  return (
    <div className="flex items-center">
      <div
        className={`relative flex rounded-xl overflow-hidden ${
          isTeenMode
            ? "bg-muted/50 border border-border"
            : "bg-white/10 border-2 border-white/30"
        }`}
      >
        <button
          onClick={() => setMode("teen")}
          className={`relative z-10 font-semibold transition-all duration-300 ${
            isTeenMode
              ? "px-5 py-2.5 text-sm bg-primary text-primary-foreground"
              : "px-6 py-4 text-lg text-white/70 hover:text-white"
          }`}
        >
          نسخه نوجوانان
        </button>
        <button
          onClick={() => setMode("elderly")}
          className={`relative z-10 font-semibold transition-all duration-300 ${
            !isTeenMode
              ? "px-6 py-4 text-lg bg-white text-[#1a365d]"
              : "px-5 py-2.5 text-sm text-muted-foreground hover:text-foreground"
          }`}
        >
          نسخه پیشکسوتان
        </button>
      </div>
    </div>
  )
}
