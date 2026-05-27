"use client"

import {
  CreditCard,
  Hotel,
  GraduationCap,
  ShoppingCart,
  ChevronLeft,
} from "lucide-react"

const services = [
  {
    id: "sama",
    title: "خدمات اداری اعضا",
    subtitle: "سامانه سما",
    description: "ثبت نام، تمدید عضویت و کارت دیجیتال",
    icon: CreditCard,
    color: "#1a365d",
  },
  {
    id: "sara",
    title: "رزرو استراحتگاه",
    subtitle: "سامانه سرا",
    description: "رزرو هتل، سهمیه کارگر و تخفیف‌ها",
    icon: Hotel,
    color: "#166534",
  },
  {
    id: "sada",
    title: "آموزش و توانمندسازی",
    subtitle: "سامانه سدا",
    description: "دوره‌های آموزشی و گواهینامه‌ها",
    icon: GraduationCap,
    color: "#7c3aed",
  },
  {
    id: "coop",
    title: "تعاونی اعضا",
    subtitle: null,
    description: "شبکه تخفیف و خرید اقلام",
    icon: ShoppingCart,
    color: "#ea580c",
  },
]

export function ElderlyServicesGrid() {
  return (
    <div className="space-y-6">
      {services.map((service) => (
        <button
          key={service.id}
          className="w-full flex items-center justify-between gap-6 p-6 bg-white border-4 border-border rounded-3xl hover:border-primary/50 hover:shadow-xl transition-all text-right"
        >
          <div className="flex items-center gap-5">
            <div
              className="flex items-center justify-center w-20 h-20 rounded-2xl shadow-md flex-shrink-0"
              style={{ backgroundColor: service.color }}
            >
              <service.icon className="w-10 h-10 text-white" />
            </div>
            <div>
              <h3
                className="text-2xl font-bold mb-1"
                style={{ color: service.color }}
              >
                {service.title}
              </h3>
              {service.subtitle && (
                <p className="text-lg text-muted-foreground mb-1">
                  {service.subtitle}
                </p>
              )}
              <p className="text-base text-muted-foreground">
                {service.description}
              </p>
            </div>
          </div>
          <ChevronLeft
            className="w-8 h-8 text-muted-foreground flex-shrink-0"
          />
        </button>
      ))}
    </div>
  )
}
