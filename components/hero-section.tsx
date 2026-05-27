"use client"

import { useMode } from "./mode-context"
import { Sparkles, Rocket, Search, Mic } from "lucide-react"

export function HeroSection() {
  const { isTeenMode, isElderlyMode } = useMode()

  if (isTeenMode) {
    return <TeenHero />
  }

  return <ElderlyHero />
}

function TeenHero() {
  return (
    <section className="relative py-16 md:py-24 overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-20 w-64 h-64 bg-primary/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 left-20 w-48 h-48 bg-secondary/20 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 border border-primary/30 mb-6">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">سامانه صدا</span>
          </div>

          {/* Main heading */}
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            <span className="neon-text">آینده شغلی</span>
            <br />
            <span className="text-foreground">خود را بساز</span>
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            دوره‌های آموزشی هوش مصنوعی، برنامه‌نویسی و مهارت‌های نوین
          </p>

          {/* Progress Bar - Gamified */}
          <div className="max-w-md mx-auto mb-8">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">سطح عضویت</span>
              <span className="text-sm font-semibold text-primary">نقره‌ای</span>
            </div>
            <div className="h-3 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-l from-primary to-secondary rounded-full neon-glow transition-all duration-1000"
                style={{ width: "65%" }}
              />
            </div>
            <div className="flex items-center justify-between mt-2">
              <span className="text-xs text-muted-foreground">۶۵۰ امتیاز</span>
              <span className="text-xs text-muted-foreground">۱۰۰۰ امتیاز تا طلایی</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-xl neon-glow hover:scale-105 transition-transform flex items-center justify-center gap-2">
              <Rocket className="w-5 h-5" />
              شروع یادگیری
            </button>
            <button className="w-full sm:w-auto px-8 py-4 border border-border bg-muted/50 text-foreground font-semibold rounded-xl hover:bg-muted transition-colors">
              ثبت‌نام دانشجو کارگر
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

function ElderlyHero() {
  return (
    <section className="py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* Welcome message */}
          <h1 className="text-3xl md:text-5xl font-bold mb-6 leading-relaxed text-foreground">
            به خانه خود خوش آمدید،
            <br />
            <span className="text-primary">پیشکسوت گرامی</span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground mb-10 leading-relaxed">
            خدمات رفاهی شما در دسترس است
          </p>

          {/* Large Search Bar */}
          <div className="max-w-3xl mx-auto mb-8">
            <div className="relative">
              <div className="flex items-center bg-card border-2 border-border rounded-2xl overflow-hidden shadow-lg">
                <div className="flex-1 flex items-center px-6">
                  <Search className="w-8 h-8 text-muted-foreground ml-4" />
                  <input
                    type="text"
                    placeholder="رزرو استراحتگاه و هتل‌های کارگری..."
                    className="w-full py-6 text-xl bg-transparent outline-none placeholder:text-muted-foreground"
                  />
                </div>
                <button className="h-full px-8 py-6 bg-primary text-primary-foreground text-xl font-semibold hover:bg-primary/90 transition-colors flex items-center gap-3">
                  <Search className="w-6 h-6" />
                  جستجو
                </button>
              </div>
            </div>

            {/* Voice Search Button */}
            <button className="mt-6 w-full sm:w-auto px-10 py-5 bg-secondary text-secondary-foreground text-xl font-semibold rounded-2xl hover:bg-secondary/90 transition-colors flex items-center justify-center gap-4 mx-auto shadow-lg">
              <Mic className="w-8 h-8" />
              جستجوی صوتی
            </button>
          </div>

          {/* Helper text */}
          <p className="text-lg text-muted-foreground">
            سامانه وسارا - رزرو آنلاین اقامتگاه‌های کارگری
          </p>
        </div>
      </div>
    </section>
  )
}
