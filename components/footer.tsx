"use client"

import { useMode } from "./mode-context"
import { Phone, MessageCircle, Mail, Heart, Headphones } from "lucide-react"

export function Footer() {
  const { isTeenMode } = useMode()

  return (
    <footer className="bg-white border-t border-border py-10">
      <div className="container mx-auto px-4">
        {/* Support Info */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Headphones
              className={`text-primary ${isTeenMode ? "w-6 h-6" : "w-8 h-8"}`}
            />
            <h3
              className={`font-bold text-foreground ${
                isTeenMode ? "text-lg" : "text-xl"
              }`}
            >
              پشتیبانی تلفنی ۲۴ ساعته
            </h3>
          </div>

          {/* Phone Numbers */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
            <a
              href="tel:02112345678"
              className={`flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-semibold ${
                isTeenMode ? "text-lg" : "text-xl"
              }`}
              dir="ltr"
            >
              <Phone className={isTeenMode ? "w-5 h-5" : "w-6 h-6"} />
              ۰۲۱-۱۲۳۴۵۶۷۸
            </a>
            <span className="hidden sm:block text-muted-foreground">|</span>
            <a
              href="tel:02187654321"
              className={`flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-semibold ${
                isTeenMode ? "text-lg" : "text-xl"
              }`}
              dir="ltr"
            >
              <Phone className={isTeenMode ? "w-5 h-5" : "w-6 h-6"} />
              ۰۲۱-۸۷۶۵۴۳۲۱
            </a>
          </div>
        </div>

        {/* Links */}
        <div
          className={`grid grid-cols-2 md:grid-cols-4 gap-6 mb-8 ${
            isTeenMode ? "text-sm" : "text-base"
          }`}
        >
          <div>
            <h4 className="font-semibold mb-3 text-foreground">خدمات</h4>
            <ul className="space-y-2 text-muted-foreground">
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
            <h4 className="font-semibold mb-3 text-foreground">منابع</h4>
            <ul className="space-y-2 text-muted-foreground">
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
            <h4 className="font-semibold mb-3 text-foreground">درباره ما</h4>
            <ul className="space-y-2 text-muted-foreground">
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
            <h4 className="font-semibold mb-3 text-foreground">ارتباط با ما</h4>
            <div className="flex gap-3">
              <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center hover:bg-primary/10 cursor-pointer transition-colors">
                <MessageCircle className="w-5 h-5 text-muted-foreground" />
              </div>
              <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center hover:bg-primary/10 cursor-pointer transition-colors">
                <Mail className="w-5 h-5 text-muted-foreground" />
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div
          className={`text-center pt-6 border-t border-border text-muted-foreground ${
            isTeenMode ? "text-sm" : "text-base"
          }`}
        >
          <p className="flex items-center justify-center gap-2">
            ساخته شده با
            <Heart
              className={`text-red-500 fill-red-500 ${
                isTeenMode ? "w-4 h-4" : "w-5 h-5"
              }`}
            />
            برای کارگران ایران
          </p>
          <p className="mt-2">© ۱۴۰۵ - پنجره هوشمند اعضا</p>
        </div>
      </div>
    </footer>
  )
}
