"use client"

import { useMode } from "./mode-context"
import { ModeToggle } from "./mode-toggle"
import { User } from "lucide-react"

export function Header() {
  const { isTeenMode } = useMode()

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b transition-all duration-300 ${
        isTeenMode
          ? "bg-background/80 backdrop-blur-xl border-border"
          : "bg-card border-border shadow-sm"
      }`}
    >
      <div className="container mx-auto px-4">
        <div
          className={`flex items-center justify-between ${
            isTeenMode ? "h-16" : "h-20"
          }`}
        >
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div
              className={`flex items-center justify-center rounded-xl ${
                isTeenMode
                  ? "w-10 h-10 bg-primary/20 neon-glow"
                  : "w-14 h-14 bg-primary"
              }`}
            >
              <span
                className={`font-bold ${
                  isTeenMode
                    ? "text-lg text-primary neon-text"
                    : "text-2xl text-primary-foreground"
                }`}
              >
                پ
              </span>
            </div>
            <h1
              className={`font-bold ${
                isTeenMode ? "text-lg" : "text-2xl"
              }`}
            >
              پنجره هوشمند کارگر
            </h1>
          </div>

          {/* Mode Toggle */}
          <div className="hidden md:block">
            <ModeToggle />
          </div>

          {/* Profile */}
          <div className="flex items-center gap-3">
            <div
              className={`flex items-center justify-center rounded-full border-2 ${
                isTeenMode
                  ? "w-10 h-10 border-primary/50 bg-muted"
                  : "w-14 h-14 border-primary bg-muted"
              }`}
            >
              <User
                className={isTeenMode ? "w-5 h-5 text-muted-foreground" : "w-7 h-7 text-primary"}
              />
            </div>
          </div>
        </div>

        {/* Mobile Mode Toggle */}
        <div className="md:hidden pb-4 flex justify-center">
          <ModeToggle />
        </div>
      </div>
    </header>
  )
}
