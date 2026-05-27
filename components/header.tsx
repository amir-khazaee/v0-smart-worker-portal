"use client"

import { useMode } from "./mode-context"
import { ModeToggle } from "./mode-toggle"
import { User } from "lucide-react"

export function Header() {
  const { isTeenMode } = useMode()

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-border shadow-sm">
      <div className="container mx-auto px-4">
        <div
          className={`flex items-center justify-between ${
            isTeenMode ? "h-16" : "h-20"
          }`}
        >
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div
              className={`flex items-center justify-center rounded-xl bg-primary font-bold ${
                isTeenMode ? "w-10 h-10" : "w-14 h-14"
              }`}
            >
              <span
                className={`text-primary-foreground ${
                  isTeenMode ? "text-xl" : "text-2xl"
                }`}
              >
                W
              </span>
            </div>
            <div className="flex flex-col">
              <h1
                className={`font-bold leading-tight text-foreground ${
                  isTeenMode ? "text-lg" : "text-xl"
                }`}
              >
                پنجره هوشمند اعضا
              </h1>
              <span
                className={`text-muted-foreground ${
                  isTeenMode ? "text-xs" : "text-sm"
                }`}
              >
                سامانه یکپارچه خانه کارگر
              </span>
            </div>
          </div>

          {/* Profile */}
          <div className="flex items-center gap-3">
            <div
              className={`flex items-center justify-center rounded-full border-2 border-border bg-muted ${
                isTeenMode ? "w-10 h-10" : "w-12 h-12"
              }`}
            >
              <User
                className={`text-muted-foreground ${
                  isTeenMode ? "w-5 h-5" : "w-6 h-6"
                }`}
              />
            </div>
            <span
              className={`hidden lg:block font-medium text-foreground ${
                isTeenMode ? "text-sm" : "text-base"
              }`}
            >
              ورود / ثبت‌نام
            </span>
          </div>
        </div>

        {/* Centered Mode Toggle */}
        <div className="flex justify-center pb-4">
          <ModeToggle />
        </div>
      </div>
    </header>
  )
}
