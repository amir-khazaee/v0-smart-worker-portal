"use client"

import { useMode } from "./mode-context"
import {
  CreditCard,
  Hotel,
  GraduationCap,
  ShoppingCart,
  UserPlus,
  RefreshCw,
  IdCard,
  Building2,
  Ticket,
  Percent,
  Calendar,
  BadgeCheck,
  Tag,
  MapPin,
} from "lucide-react"

// Shared service data for both modes
const services = [
  {
    title: "خدمات اداری اعضا",
    subtitle: "سامانه سما",
    icon: CreditCard,
    color: "#1a365d",
    items: [
      { icon: UserPlus, title: "ثبت نام جدید" },
      { icon: RefreshCw, title: "تمدید عضویت" },
      { icon: IdCard, title: "کارت عضویت دیجیتال" },
    ],
  },
  {
    title: "سامانه رزرواسیون استراحتگاه",
    subtitle: "سامانه سرا",
    icon: Hotel,
    color: "#166534",
    items: [
      { icon: Building2, title: "رزرو هتل/استراحتگاه" },
      { icon: Ticket, title: "سهمیه کارگر" },
      { icon: Percent, title: "تخفیف‌های ویژه" },
    ],
  },
  {
    title: "آموزش و توانمندسازی",
    subtitle: "سامانه سدا",
    icon: GraduationCap,
    color: "#7c3aed",
    items: [
      { icon: UserPlus, title: "ثبت نام دوره‌ها" },
      { icon: Calendar, title: "برنامه کلاس‌ها" },
      { icon: BadgeCheck, title: "گواهینامه‌ها" },
    ],
  },
  {
    title: "تعاونی اعضا",
    subtitle: null,
    icon: ShoppingCart,
    color: "#ea580c",
    items: [
      { icon: Tag, title: "شبکه تخفیف" },
      { icon: ShoppingCart, title: "خرید اقلام" },
      { icon: MapPin, title: "لیست شعب امکان" },
    ],
  },
]

export function ServicesGrid() {
  const { isTeenMode } = useMode()

  return (
    <section className={`${isTeenMode ? "py-8" : "py-12"}`}>
      <div className="container mx-auto px-4">
        <h2
          className={`font-bold text-center mb-8 text-foreground ${
            isTeenMode ? "text-xl" : "text-2xl md:text-3xl"
          }`}
        >
          خدمات یکپارچه
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <div
              key={index}
              className={`service-card bg-white border-2 border-gray-200 rounded-2xl shadow-sm hover:shadow-lg ${
                isTeenMode ? "p-5" : "p-6"
              }`}
            >
              {/* Card Header */}
              <div
                className={`flex flex-col items-center gap-3 pb-4 border-b border-gray-100 ${
                  isTeenMode ? "mb-4" : "mb-5"
                }`}
              >
                <div
                  className={`flex items-center justify-center rounded-xl ${
                    isTeenMode ? "w-14 h-14" : "w-16 h-16"
                  }`}
                  style={{ backgroundColor: service.color }}
                >
                  <service.icon
                    className={`text-white ${
                      isTeenMode ? "w-7 h-7" : "w-8 h-8"
                    }`}
                  />
                </div>
                <div className="text-center">
                  <h3
                    className={`font-bold ${
                      isTeenMode ? "text-base" : "text-lg"
                    }`}
                    style={{ color: service.color }}
                  >
                    {service.title}
                  </h3>
                  {service.subtitle && (
                    <span
                      className={`text-muted-foreground ${
                        isTeenMode ? "text-xs" : "text-sm"
                      }`}
                    >
                      {service.subtitle}
                    </span>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                {service.items.map((item, itemIndex) => (
                  <button
                    key={itemIndex}
                    className={`w-full flex items-center gap-3 rounded-xl bg-gray-50 hover:bg-opacity-10 border border-gray-200 hover:border-opacity-30 transition-all text-right ${
                      isTeenMode ? "p-3" : "p-3.5"
                    }`}
                    style={{
                      ["--hover-bg" as string]: service.color,
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = `${service.color}10`
                      e.currentTarget.style.borderColor = `${service.color}50`
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = ""
                      e.currentTarget.style.borderColor = ""
                    }}
                  >
                    <div
                      className={`flex items-center justify-center rounded-lg shrink-0 ${
                        isTeenMode ? "w-9 h-9" : "w-10 h-10"
                      }`}
                      style={{ backgroundColor: `${service.color}15` }}
                    >
                      <item.icon
                        className={`${isTeenMode ? "w-4 h-4" : "w-5 h-5"}`}
                        style={{ color: service.color }}
                      />
                    </div>
                    <span
                      className={`font-medium ${
                        isTeenMode ? "text-sm" : "text-base"
                      }`}
                      style={{ color: service.color }}
                    >
                      {item.title}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
