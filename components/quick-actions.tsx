"use client"

import { IdCard, Hotel, Percent } from "lucide-react"

export function QuickActions() {
  const actions = [
    {
      icon: IdCard,
      title: "کارت عضویت دیجیتال",
      color: "#1a365d",
    },
    {
      icon: Hotel,
      title: "رزرو استراحتگاه",
      color: "#166534",
    },
    {
      icon: Percent,
      title: "شبکه تخفیف",
      color: "#ea580c",
    },
  ]

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-muted-foreground">
        خدمات پرکاربرد
      </h3>
      <div className="flex flex-wrap gap-3">
        {actions.map((action, index) => (
          <button
            key={index}
            className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-white border-2 border-border hover:border-primary/30 hover:shadow-md transition-all group"
          >
            <div
              className="flex items-center justify-center w-10 h-10 rounded-lg transition-transform group-hover:scale-105"
              style={{ backgroundColor: `${action.color}15` }}
            >
              <action.icon
                className="w-5 h-5"
                style={{ color: action.color }}
              />
            </div>
            <span className="font-medium text-foreground text-sm">
              {action.title}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}
