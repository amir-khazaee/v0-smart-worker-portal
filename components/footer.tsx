"use client"

import { useMode } from "./mode-context"
import { Phone, MessageCircle, Mail, Clock, Heart } from "lucide-react"

export function Footer() {
  const { isTeenMode } = useMode()

  return (
    <footer
      className={`border-t transition-all duration-300 ${
        isTeenMode
          ? "bg-muted/30 border-border py-8"
          : "bg-card border-border py-12"
      }`}
    >
      <div className="container mx-auto px-4">
        {/* Support Info */}
        <div
          className={`text-center ${
            isTeenMode ? "mb-6" : "mb-10"
          }`}
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <Clock
              className={`${
                isTeenMode
                  ? "w-5 h-5 text-primary"
                  : "w-8 h-8 text-primary"
              }`}
            />
            <h3
              className={`font-bold ${
                isTeenMode ? "text-lg" : "text-2xl"
              }`}
            >
              پشتیبانی تلفنی ۲۴ ساعته
            </h3>
          </div>

          {/* Phone Numbers */}
          <div
            className={`flex flex-col sm:flex-row items-center justify-center ${
              isTeenMode ? "gap-4" : "gap-8"
            }`}
          >
            <a
              href="tel:02112345678"
              className={`flex items-center gap-3 ${
                isTeenMode
                  ? "text-lg hover:text-primary"
                  : "text-3xl md:text-4xl font-bold text-primary hover:underline"
              } transition-colors`}
              dir="ltr"
            >
              <Phone
                className={isTeenMode ? "w-5 h-5" : "w-8 h-8"}
              />
              ۰۲۱-۱۲۳۴۵۶۷۸
            </a>
            <span
              className={`hidden sm:block ${
                isTeenMode ? "text-muted-foreground" : "text-2xl text-muted-foreground"
              }`}
            >
              |
            </span>
            <a
              href="tel:02187654321"
              className={`flex items-center gap-3 ${
                isTeenMode
                  ? "text-lg hover:text-primary"
                  : "text-3xl md:text-4xl font-bold text-primary hover:underline"
              } transition-colors`}
              dir="ltr"
            >
              <Phone
                className={isTeenMode ? "w-5 h-5" : "w-8 h-8"}
              />
              ۰۲۱-۸۷۶۵۴۳۲۱
            </a>
          </div>
        </div>

        {/* Links (Teen mode only) */}
        {isTeenMode && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
            <div>
              <h4 className="font-semibold mb-3 text-foreground">خدمات</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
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
              <ul className="space-y-2 text-sm text-muted-foreground">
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
              <ul className="space-y-2 text-sm text-muted-foreground">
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
                <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center hover:bg-primary/20 cursor-pointer transition-colors">
                  <MessageCircle className="w-5 h-5 text-muted-foreground" />
                </div>
                <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center hover:bg-primary/20 cursor-pointer transition-colors">
                  <Mail className="w-5 h-5 text-muted-foreground" />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Copyright */}
        <div
          className={`text-center pt-6 border-t border-border ${
            isTeenMode ? "text-sm" : "text-lg"
          } text-muted-foreground`}
        >
          <p className="flex items-center justify-center gap-2">
            ساخته شده با
            <Heart
              className={`${
                isTeenMode ? "w-4 h-4" : "w-6 h-6"
              } text-destructive fill-destructive`}
            />
            برای کارگران ایران
          </p>
          <p className="mt-2">© ۱۴۰۵ - پنجره هوشمند کارگر</p>
        </div>
      </div>
    </footer>
  )
}
