"use client"

import { CalendarDays, CheckCircle2 } from "lucide-react"

export function GreetingBanner() {
  const today = new Date()
  const persianDate = today.toLocaleDateString("fa-IR", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-l from-primary/10 via-primary/5 to-transparent border border-primary/20 p-6">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-32 h-32 bg-primary/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-24 h-24 bg-primary/5 rounded-full translate-x-1/2 translate-y-1/2" />

      <div className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-foreground mb-1">
            خوش آمدید!
          </h2>
          <div className="flex items-center gap-2 text-sm">
            <CheckCircle2 className="w-4 h-4 text-green-600" />
            <span className="text-muted-foreground">وضعیت عضویت:</span>
            <span className="font-semibold text-green-600">فعال</span>
          </div>
        </div>

        <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/80 border border-border/50">
          <CalendarDays className="w-4 h-4 text-muted-foreground" />
          <span className="text-sm text-muted-foreground">{persianDate}</span>
        </div>
      </div>
    </div>
  )
}
