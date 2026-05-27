"use client"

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

const services = [
  {
    id: "sama",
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
    id: "sara",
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
    id: "sada",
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
    id: "coop",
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
  return (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold text-muted-foreground">
        همه خدمات
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {services.map((service) => (
          <div
            key={service.id}
            className="group bg-white border border-border rounded-2xl p-5 hover:shadow-lg hover:border-primary/20 transition-all"
          >
            {/* Card Header */}
            <div className="flex items-center gap-3 mb-4 pb-4 border-b border-border/50">
              <div
                className="flex items-center justify-center w-12 h-12 rounded-xl shadow-sm"
                style={{ backgroundColor: service.color }}
              >
                <service.icon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4
                  className="font-bold text-sm"
                  style={{ color: service.color }}
                >
                  {service.title}
                </h4>
                {service.subtitle && (
                  <span className="text-xs text-muted-foreground">
                    {service.subtitle}
                  </span>
                )}
              </div>
            </div>

            {/* Sub-services as pills */}
            <div className="flex flex-wrap gap-2">
              {service.items.map((item, index) => (
                <button
                  key={index}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all hover:scale-105"
                  style={{
                    backgroundColor: `${service.color}08`,
                    borderColor: `${service.color}20`,
                    color: service.color,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = `${service.color}15`
                    e.currentTarget.style.borderColor = `${service.color}40`
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = `${service.color}08`
                    e.currentTarget.style.borderColor = `${service.color}20`
                  }}
                >
                  <item.icon className="w-3 h-3" />
                  {item.title}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
