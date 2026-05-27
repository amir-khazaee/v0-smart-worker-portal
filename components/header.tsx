"use client"

import { useState } from "react"
import { useMode } from "./mode-context"
import { Search, Bell, Wallet, User, Menu, X } from "lucide-react"

interface HeaderProps {
  onMenuToggle?: () => void
  isSidebarOpen?: boolean
}

export function Header({ onMenuToggle, isSidebarOpen }: HeaderProps) {
  const { mode, setMode, isTeenMode } = useMode()
  const [searchQuery, setSearchQuery] = useState("")

  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-lg border-b border-border/50 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 lg:h-18 gap-4">
          {/* Right Section: Logo + Hamburger */}
          <div className="flex items-center gap-3">
            {/* Hamburger Menu (Mobile Only in Members Mode) */}
            {isTeenMode && (
              <button
                onClick={onMenuToggle}
                className="lg:hidden p-2 rounded-lg hover:bg-muted transition-colors"
                aria-label={isSidebarOpen ? "بستن منو" : "باز کردن منو"}
              >
                {isSidebarOpen ? (
                  <X className="w-5 h-5 text-foreground" />
                ) : (
                  <Menu className="w-5 h-5 text-foreground" />
                )}
              </button>
            )}

            {/* Logo */}
            <div className="flex items-center gap-2.5">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary/80 shadow-md">
                <span className="text-lg font-bold text-primary-foreground">W</span>
              </div>
              <div className="hidden sm:flex flex-col">
                <h1 className="text-base font-bold leading-tight text-foreground">
                  پنجره هوشمند اعضا
                </h1>
              </div>
            </div>
          </div>

          {/* Center Section: Search + Mode Toggle */}
          <div className="flex-1 flex items-center justify-center gap-3 max-w-2xl mx-auto">
            {/* Global Search */}
            <div className="hidden md:flex relative flex-1 max-w-md">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="جستجو در خدمات..."
                className="w-full pr-10 pl-4 py-2 text-sm rounded-full border border-border bg-muted/50 focus:bg-white focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-all outline-none"
              />
            </div>

            {/* Mode Toggle - Pill Switch */}
            <div className="flex items-center rounded-full bg-muted p-1 border border-border/50">
              <button
                onClick={() => setMode("elderly")}
                className={`px-3 py-1.5 text-xs font-medium rounded-full transition-all whitespace-nowrap ${
                  mode === "elderly"
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                نسخه پیشکسوتان
              </button>
              <button
                onClick={() => setMode("teen")}
                className={`px-3 py-1.5 text-xs font-medium rounded-full transition-all whitespace-nowrap ${
                  mode === "teen"
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                نسخه اعضا
              </button>
            </div>
          </div>

          {/* Left Section: Notifications, Wallet, Profile */}
          <div className="flex items-center gap-2">
            {/* Notification Bell */}
            {isTeenMode && (
              <button className="relative p-2 rounded-lg hover:bg-muted transition-colors">
                <Bell className="w-5 h-5 text-muted-foreground" />
                <span className="absolute top-1 left-1 w-2 h-2 bg-red-500 rounded-full" />
              </button>
            )}

            {/* Wallet Balance */}
            {isTeenMode && (
              <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-muted/50 border border-border/50">
                <Wallet className="w-4 h-4 text-muted-foreground" />
                <span className="text-xs font-medium text-foreground">موجودی:</span>
                <span className="text-xs font-bold text-primary">۰ ریال</span>
              </div>
            )}

            {/* User Profile */}
            <button className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-muted transition-colors">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 border border-border">
                <User className="w-4 h-4 text-primary" />
              </div>
              <span className="hidden lg:block text-sm font-medium text-foreground">
                ورود
              </span>
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
