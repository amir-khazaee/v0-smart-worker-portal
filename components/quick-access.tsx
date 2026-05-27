"use client"

import { useMode } from "./mode-context"
import { RefreshCw, Headphones, ClipboardList } from "lucide-react"

export function QuickAccess() {
  const { isTeenMode } = useMode()

  const quickActions = [
    { icon: RefreshCw, title: "تمدید سریع عضویت" },
    { icon: Headphones, title: "پشتیبانی" },
    { icon: ClipboardList, title: "پیگیری درخواست" },
  ]

  return (
    <section className="py-6 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2
            className={`text-center font-semibold mb-4 text-muted-foreground ${
              isTeenMode ? "text-sm" : "text-base"
            }`}
          >
            دسترسی سریع
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {quickActions.map((action, index) => (
              <button
                key={index}
                className={`flex items-center gap-2 bg-white border border-border rounded-xl hover:border-primary/50 hover:bg-primary/5 transition-all ${
                  isTeenMode ? "px-4 py-2.5" : "px-5 py-3"
                }`}
              >
                <action.icon
                  className={`text-primary ${
                    isTeenMode ? "w-4 h-4" : "w-5 h-5"
                  }`}
                />
                <span
                  className={`font-medium text-foreground ${
                    isTeenMode ? "text-sm" : "text-base"
                  }`}
                >
                  {action.title}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
