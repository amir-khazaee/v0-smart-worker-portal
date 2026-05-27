"use client"

import { useMode } from "./mode-context"
import { Phone, MessageCircle, Mail, Heart, Headphones } from "lucide-react"

export function Footer() {
  const { isTeenMode } = useMode()

  if (!isTeenMode) {
    // Simplified footer for elderly mode
    return (
      <footer className="bg-white border-t-4 border-border py-8">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center">
            <div className="flex items-center justify-center gap-3 mb-6">
              <Headphones className="w-10 h-10 text-primary" />
              <h3 className="text-2xl font-bold text-foreground">
                پشتیبانی تلفنی
              </h3>
            </div>

            <a
              href="tel:02112345678"
              className="inline-flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground rounded-2xl text-2xl font-bold hover:bg-primary/90 transition-colors"
              dir="ltr"
            >
              <Phone className="w-8 h-8" />
              ۰۲۱-۱۲۳۴۵۶۷۸
            </a>

            <p className="mt-6 text-lg text-muted-foreground">
              © ۱۴۰۵ - پنجره هوشمند اعضا
            </p>
          </div>
        </div>
      </footer>
    )
  }

  return (
    <footer className="bg-white border-t border-border py-8">
      <div className="container mx-auto px-4">
        {/* Support Info */}
        <div className="text-center mb-6">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Headphones className="w-5 h-5 text-primary" />
            <h3 className="font-bold text-foreground">
              پشتیبانی ۲۴ ساعته
            </h3>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <a
              href="tel:02112345678"
              className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-semibold"
              dir="ltr"
            >
              <Phone className="w-4 h-4" />
              ۰۲۱-۱۲۳۴۵۶۷۸
            </a>
            <span className="hidden sm:block text-muted-foreground">|</span>
            <a
              href="tel:02187654321"
              className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-semibold"
              dir="ltr"
            >
              <Phone className="w-4 h-4" />
              ۰۲۱-۸۷۶۵۴۳۲۱
            </a>
          </div>
        </div>

        {/* Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 text-sm">
          <div>
            <h4 className="font-semibold mb-2 text-foreground">خدمات</h4>
            <ul className="space-y-1 text-muted-foreground">
              <li className="hover:text-primary cursor-pointer transition-colors">
                دوره‌های آموزشی
              </li>
              <li className="hover:text-primary cursor-pointer transition-colors">
                رزرو اقامتگاه
              </li>
              <li className="hover:text-primary cursor-pointer transition-colors">
                تمدید عضویت
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-2 text-foreground">منابع</h4>
            <ul className="space-y-1 text-muted-foreground">
              <li className="hover:text-primary cursor-pointer transition-colors">
                انجمن کارگران
              </li>
              <li className="hover:text-primary cursor-pointer transition-colors">
                مقالات آموزشی
              </li>
              <li className="hover:text-primary cursor-pointer transition-colors">
                سوالات متداول
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-2 text-foreground">درباره ما</h4>
            <ul className="space-y-1 text-muted-foreground">
              <li className="hover:text-primary cursor-pointer transition-colors">
                تماس با ما
              </li>
              <li className="hover:text-primary cursor-pointer transition-colors">
                شرایط استفاده
              </li>
              <li className="hover:text-primary cursor-pointer transition-colors">
                حریم خصوصی
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-2 text-foreground">ارتباط با ما</h4>
            <div className="flex gap-2">
              <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center hover:bg-primary/10 cursor-pointer transition-colors">
                <MessageCircle className="w-4 h-4 text-muted-foreground" />
              </div>
              <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center hover:bg-primary/10 cursor-pointer transition-colors">
                <Mail className="w-4 h-4 text-muted-foreground" />
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center pt-4 border-t border-border text-muted-foreground text-sm">
          <p className="flex items-center justify-center gap-1">
            ساخته شده با
            <Heart className="w-3 h-3 text-red-500 fill-red-500" />
            برای کارگران ایران
          </p>
          <p className="mt-1">© ۱۴۰۵ - پنجره هوشمند اعضا</p>
        </div>
      </div>
    </footer>
  )
}
