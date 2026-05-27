"use client"

import { useMode } from "./mode-context"
import { Phone, MessageCircle, Mail, Clock, Heart, Shield, Headphones } from "lucide-react"

export function Footer() {
  const { isTeenMode } = useMode()

  return (
    <footer
      className={`border-t transition-all duration-300 ${
        isTeenMode
          ? "bg-muted/30 border-border py-8"
          : "bg-[#1a365d] py-16"
      }`}
    >
      <div className="container mx-auto px-4">
        {/* Support Info */}
        <div
          className={`text-center ${
            isTeenMode ? "mb-6" : "mb-12"
          }`}
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            {isTeenMode ? (
              <Clock className="w-5 h-5 text-primary" />
            ) : (
              <Headphones className="w-12 h-12 text-white" />
            )}
            <h3
              className={`font-bold ${
                isTeenMode ? "text-lg text-foreground" : "text-3xl text-white"
              }`}
            >
              پشتیبانی تلفنی ۲۴ ساعته
            </h3>
          </div>

          {/* Phone Numbers */}
          <div
            className={`flex flex-col sm:flex-row items-center justify-center ${
              isTeenMode ? "gap-4" : "gap-8 md:gap-12"
            }`}
          >
            <a
              href="tel:02112345678"
              className={`flex items-center gap-4 ${
                isTeenMode
                  ? "text-lg hover:text-primary transition-colors"
                  : "text-4xl md:text-5xl font-bold text-white hover:text-white/80 transition-colors bg-white/10 px-8 py-4 rounded-2xl"
              }`}
              dir="ltr"
            >
              <Phone
                className={isTeenMode ? "w-5 h-5" : "w-10 h-10"}
              />
              ۰۲۱-۱۲۳۴۵۶۷۸
            </a>
            <span
              className={`hidden sm:block ${
                isTeenMode ? "text-muted-foreground" : "text-3xl text-white/50"
              }`}
            >
              |
            </span>
            <a
              href="tel:02187654321"
              className={`flex items-center gap-4 ${
                isTeenMode
                  ? "text-lg hover:text-primary transition-colors"
                  : "text-4xl md:text-5xl font-bold text-white hover:text-white/80 transition-colors bg-white/10 px-8 py-4 rounded-2xl"
              }`}
              dir="ltr"
            >
              <Phone
                className={isTeenMode ? "w-5 h-5" : "w-10 h-10"}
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

        {/* Elderly mode official footer */}
        {!isTeenMode && (
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-8 pt-8 border-t border-white/20">
            <div className="flex items-center gap-3 text-white/80">
              <Shield className="w-8 h-8" />
              <span className="text-xl">سامانه رسمی وزارت تعاون، کار و رفاه اجتماعی</span>
            </div>
          </div>
        )}

        {/* Copyright */}
        <div
          className={`text-center pt-6 border-t ${
            isTeenMode 
              ? "text-sm text-muted-foreground border-border" 
              : "text-xl text-white/70 border-white/20"
          }`}
        >
          <p className="flex items-center justify-center gap-2">
            ساخته شده با
            <Heart
              className={`${
                isTeenMode ? "w-4 h-4" : "w-6 h-6"
              } text-red-500 fill-red-500`}
            />
            برای کارگران ایران
          </p>
          <p className="mt-3">© ۱۴۰۵ - پنجره هوشمند کارگر</p>
        </div>
      </div>
    </footer>
  )
}
