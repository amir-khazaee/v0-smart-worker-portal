"use client"

import { useMode } from "./mode-context"
import { ModeToggle } from "./mode-toggle"
import { User } from "lucide-react"

export function Header() {
  const { isTeenMode } = useMode()

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isTeenMode
          ? "bg-background/80 backdrop-blur-xl border-b border-border"
          : "bg-[#1a365d] shadow-lg"
      }`}
    >
      <div className="container mx-auto px-4">
        <div
          className={`flex items-center justify-between ${
            isTeenMode ? "h-16" : "h-24"
          }`}
        >
          {/* Logo */}
          <div className="flex items-center gap-3">
            {/* Stylized W Logo */}
            <div
              className={`flex items-center justify-center rounded-xl font-bold ${
                isTeenMode
                  ? "w-10 h-10 bg-primary/20 neon-glow"
                  : "w-16 h-16 bg-white/10 border-2 border-white/30"
              }`}
            >
              <span
                className={`${
                  isTeenMode
                    ? "text-xl text-primary neon-text"
                    : "text-3xl text-white"
                }`}
              >
                W
              </span>
            </div>
            <div className="flex flex-col">
              <h1
                className={`font-bold leading-tight ${
                  isTeenMode 
                    ? "text-lg text-foreground" 
                    : "text-2xl text-white"
                }`}
              >
                پنجره هوشمند کارگر
              </h1>
              {!isTeenMode && (
                <span className="text-sm text-white/70">
                  سامانه یکپارچه خدمات کارگری
                </span>
              )}
            </div>
          </div>

          {/* Mode Toggle */}
          <div className="hidden md:block">
            <ModeToggle />
          </div>

          {/* Profile */}
          <div className="flex items-center gap-3">
            <div
              className={`flex items-center justify-center rounded-full ${
                isTeenMode
                  ? "w-10 h-10 border-2 border-primary/50 bg-muted"
                  : "w-14 h-14 border-2 border-white/50 bg-white/10"
              }`}
            >
              <User
                className={
                  isTeenMode 
                    ? "w-5 h-5 text-muted-foreground" 
                    : "w-7 h-7 text-white"
                }
              />
            </div>
            {!isTeenMode && (
              <span className="hidden lg:block text-lg text-white font-medium">
                ورود / ثبت‌نام
              </span>
            )}
          </div>
        </div>

        {/* Mobile Mode Toggle */}
        <div className={`md:hidden pb-4 flex justify-center ${!isTeenMode ? "bg-[#1a365d]" : ""}`}>
          <ModeToggle />
        </div>
      </div>
    </header>
  )
}
