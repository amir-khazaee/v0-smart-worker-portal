"use client"

import { useMode } from "./mode-context"

export function ModeToggle() {
  const { mode, setMode, isTeenMode } = useMode()

  return (
    <div className="flex items-center gap-2">
      <div
        className={`relative flex rounded-full p-1 ${
          isTeenMode
            ? "bg-muted/50 border border-border"
            : "bg-muted border-2 border-primary/20"
        }`}
      >
        <button
          onClick={() => setMode("teen")}
          className={`relative z-10 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
            isTeenMode
              ? "text-primary-foreground"
              : "text-muted-foreground hover:text-foreground"
          } ${isTeenMode ? "" : "text-lg px-6 py-3"}`}
        >
          نسخه نوجوانان
        </button>
        <button
          onClick={() => setMode("elderly")}
          className={`relative z-10 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
            !isTeenMode
              ? "text-primary-foreground"
              : "text-muted-foreground hover:text-foreground"
          } ${!isTeenMode ? "text-lg px-6 py-3" : ""}`}
        >
          نسخه پیشکسوتان
        </button>
        <div
          className={`absolute top-1 bottom-1 rounded-full transition-all duration-300 ease-out ${
            isTeenMode
              ? "bg-primary neon-glow"
              : "bg-primary shadow-lg"
          }`}
          style={{
            width: isTeenMode ? "calc(50% - 4px)" : "calc(50% - 4px)",
            right: isTeenMode ? "auto" : "4px",
            left: isTeenMode ? "4px" : "auto",
          }}
        />
      </div>
    </div>
  )
}
