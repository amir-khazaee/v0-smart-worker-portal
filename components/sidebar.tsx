"use client"

import {
  LayoutDashboard,
  CreditCard,
  Hotel,
  GraduationCap,
  ShoppingCart,
  Headphones,
  ChevronLeft,
} from "lucide-react"

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
  activeSection: string
  onSectionChange: (section: string) => void
}

const navItems = [
  { id: "dashboard", icon: LayoutDashboard, label: "پیشخوان" },
  { id: "sama", icon: CreditCard, label: "خدمات اداری (سما)" },
  { id: "sara", icon: Hotel, label: "استراحتگاه (سرا)" },
  { id: "sada", icon: GraduationCap, label: "آموزش (سدا)" },
  { id: "coop", icon: ShoppingCart, label: "تعاونی" },
  { id: "support", icon: Headphones, label: "پشتیبانی" },
]

export function Sidebar({ isOpen, onClose, activeSection, onSectionChange }: SidebarProps) {
  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-16 lg:top-18 right-0 h-[calc(100vh-4rem)] lg:h-[calc(100vh-4.5rem)] bg-white border-l border-border shadow-lg z-50 transition-all duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full lg:translate-x-0"
        } w-64 lg:w-56`}
      >
        <nav className="p-4 space-y-1">
          {navItems.map((item) => {
            const isActive = activeSection === item.id
            return (
              <button
                key={item.id}
                onClick={() => {
                  onSectionChange(item.id)
                  onClose()
                }}
                className={`w-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "text-foreground hover:bg-muted"
                }`}
              >
                <div className="flex items-center gap-3">
                  <item.icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </div>
                {isActive && <ChevronLeft className="w-4 h-4" />}
              </button>
            )
          })}
        </nav>

        {/* Support Card */}
        <div className="absolute bottom-4 left-4 right-4">
          <div className="p-4 rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20">
            <p className="text-xs text-muted-foreground mb-2">نیاز به کمک دارید؟</p>
            <button className="w-full py-2 px-3 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors">
              تماس با پشتیبانی
            </button>
          </div>
        </div>
      </aside>
    </>
  )
}
