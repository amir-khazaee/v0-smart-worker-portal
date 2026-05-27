"use client"

import { useMode } from "./mode-context"
import {
  CreditCard,
  Building2,
  GraduationCap,
  RefreshCw,
  FileText,
  Hotel,
  Users,
  Award,
  Code,
  Brain,
  Cpu,
  UserPlus,
  IdCard,
  Percent,
  Calendar,
  BadgeCheck,
  Ticket,
} from "lucide-react"

export function ServicesGrid() {
  const { isTeenMode } = useMode()

  if (isTeenMode) {
    return <TeenServices />
  }

  return <ElderlyServices />
}

function TeenServices() {
  const courses = [
    { icon: Brain, title: "هوش مصنوعی", progress: 45 },
    { icon: Code, title: "برنامه‌نویسی پایتون", progress: 78 },
    { icon: Cpu, title: "اتوماسیون صنعتی", progress: 23 },
  ]

  return (
    <section className="py-12">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl font-bold mb-8 text-center">
          خدمات <span className="text-primary neon-text">یکپارچه</span>
        </h2>

        {/* Three Unified Service Blocks */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
          {/* Block 1: Membership & Admin */}
          <div className="glass-card rounded-2xl p-6 hover:scale-[1.02] transition-all duration-300">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-primary/50 flex items-center justify-center">
                <CreditCard className="w-6 h-6 text-foreground" />
              </div>
              <h3 className="text-lg font-bold">عضویت و خدمات اداری</h3>
            </div>
            <div className="space-y-3">
              <button className="w-full flex items-center gap-3 p-3 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors text-right">
                <UserPlus className="w-5 h-5 text-primary" />
                <span>ثبت نام جدید</span>
              </button>
              <button className="w-full flex items-center gap-3 p-3 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors text-right">
                <RefreshCw className="w-5 h-5 text-primary" />
                <span>تمدید عضویت</span>
              </button>
              <button className="w-full flex items-center gap-3 p-3 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors text-right">
                <IdCard className="w-5 h-5 text-primary" />
                <span>کارت عضویت دیجیتال</span>
              </button>
            </div>
          </div>

          {/* Block 2: Accommodation & Tourism */}
          <div className="glass-card rounded-2xl p-6 hover:scale-[1.02] transition-all duration-300">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-secondary to-secondary/50 flex items-center justify-center">
                <Hotel className="w-6 h-6 text-foreground" />
              </div>
              <div>
                <h3 className="text-lg font-bold">اسکان و گردشگری</h3>
                <span className="text-xs text-muted-foreground">سامانه وسارا</span>
              </div>
            </div>
            <div className="space-y-3">
              <button className="w-full flex items-center gap-3 p-3 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors text-right">
                <Building2 className="w-5 h-5 text-secondary" />
                <span>رزرو هتل/استراحتگاه</span>
              </button>
              <button className="w-full flex items-center gap-3 p-3 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors text-right">
                <Ticket className="w-5 h-5 text-secondary" />
                <span>سهمیه کارگر</span>
              </button>
              <button className="w-full flex items-center gap-3 p-3 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors text-right">
                <Percent className="w-5 h-5 text-secondary" />
                <span>تخفیف‌های ویژه</span>
              </button>
            </div>
          </div>

          {/* Block 3: Education & Empowerment */}
          <div className="glass-card rounded-2xl p-6 hover:scale-[1.02] transition-all duration-300">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent to-accent/50 flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-foreground" />
              </div>
              <div>
                <h3 className="text-lg font-bold">آموزش و توانمندسازی</h3>
                <span className="text-xs text-muted-foreground">سامانه صدا</span>
              </div>
            </div>
            <div className="space-y-3">
              <button className="w-full flex items-center gap-3 p-3 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors text-right">
                <UserPlus className="w-5 h-5 text-accent" />
                <span>ثبت نام دوره‌ها</span>
              </button>
              <button className="w-full flex items-center gap-3 p-3 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors text-right">
                <Calendar className="w-5 h-5 text-accent" />
                <span>برنامه کلاس‌ها</span>
              </button>
              <button className="w-full flex items-center gap-3 p-3 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors text-right">
                <BadgeCheck className="w-5 h-5 text-accent" />
                <span>گواهینامه‌ها</span>
              </button>
            </div>
          </div>
        </div>

        {/* Courses Progress Section */}
        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold flex items-center gap-2">
              <Award className="w-6 h-6 text-primary" />
              دوره‌های در حال گذراندن
            </h3>
            <button className="text-sm text-primary hover:underline">
              مشاهده همه
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {courses.map((course, index) => (
              <div
                key={index}
                className="bg-muted/30 rounded-xl p-4 hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                    <course.icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className="font-medium">{course.title}</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-l from-primary to-secondary rounded-full"
                    style={{ width: `${course.progress}%` }}
                  />
                </div>
                <span className="text-xs text-muted-foreground mt-2 block">
                  {course.progress}% تکمیل شده
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function ElderlyServices() {
  return (
    <section className="py-10 md:py-16">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold mb-10 text-center text-[#1a365d]">
          خدمات یکپارچه
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Block 1: Membership & Admin Services */}
          <div className="bg-white border-2 border-gray-200 rounded-3xl p-8 shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center gap-4 mb-8 pb-6 border-b-2 border-gray-100">
              <div className="w-20 h-20 rounded-2xl bg-[#1a365d] flex items-center justify-center">
                <CreditCard className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-[#1a365d]">
                عضویت و خدمات اداری
              </h3>
            </div>
            <div className="space-y-4">
              <button className="w-full flex items-center gap-4 p-5 rounded-2xl bg-gray-50 hover:bg-[#1a365d]/5 border-2 border-gray-200 hover:border-[#1a365d]/30 transition-all text-right min-h-[70px]">
                <div className="w-14 h-14 rounded-xl bg-[#1a365d]/10 flex items-center justify-center shrink-0">
                  <UserPlus className="w-7 h-7 text-[#1a365d]" />
                </div>
                <span className="text-xl font-semibold text-[#1a365d]">ثبت نام جدید</span>
              </button>
              <button className="w-full flex items-center gap-4 p-5 rounded-2xl bg-gray-50 hover:bg-[#1a365d]/5 border-2 border-gray-200 hover:border-[#1a365d]/30 transition-all text-right min-h-[70px]">
                <div className="w-14 h-14 rounded-xl bg-[#1a365d]/10 flex items-center justify-center shrink-0">
                  <RefreshCw className="w-7 h-7 text-[#1a365d]" />
                </div>
                <span className="text-xl font-semibold text-[#1a365d]">تمدید عضویت</span>
              </button>
              <button className="w-full flex items-center gap-4 p-5 rounded-2xl bg-gray-50 hover:bg-[#1a365d]/5 border-2 border-gray-200 hover:border-[#1a365d]/30 transition-all text-right min-h-[70px]">
                <div className="w-14 h-14 rounded-xl bg-[#1a365d]/10 flex items-center justify-center shrink-0">
                  <IdCard className="w-7 h-7 text-[#1a365d]" />
                </div>
                <span className="text-xl font-semibold text-[#1a365d]">کارت عضویت دیجیتال</span>
              </button>
            </div>
          </div>

          {/* Block 2: Accommodation & Tourism (Whsaraa) */}
          <div className="bg-white border-2 border-gray-200 rounded-3xl p-8 shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center gap-4 mb-8 pb-6 border-b-2 border-gray-100">
              <div className="w-20 h-20 rounded-2xl bg-[#166534] flex items-center justify-center">
                <Hotel className="w-10 h-10 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-[#166534]">
                  اسکان و گردشگری
                </h3>
                <span className="text-lg text-gray-500">سامانه وسارا</span>
              </div>
            </div>
            <div className="space-y-4">
              <button className="w-full flex items-center gap-4 p-5 rounded-2xl bg-gray-50 hover:bg-[#166534]/5 border-2 border-gray-200 hover:border-[#166534]/30 transition-all text-right min-h-[70px]">
                <div className="w-14 h-14 rounded-xl bg-[#166534]/10 flex items-center justify-center shrink-0">
                  <Building2 className="w-7 h-7 text-[#166534]" />
                </div>
                <span className="text-xl font-semibold text-[#166534]">رزرو هتل/استراحتگاه</span>
              </button>
              <button className="w-full flex items-center gap-4 p-5 rounded-2xl bg-gray-50 hover:bg-[#166534]/5 border-2 border-gray-200 hover:border-[#166534]/30 transition-all text-right min-h-[70px]">
                <div className="w-14 h-14 rounded-xl bg-[#166534]/10 flex items-center justify-center shrink-0">
                  <Ticket className="w-7 h-7 text-[#166534]" />
                </div>
                <span className="text-xl font-semibold text-[#166534]">سهمیه کارگر</span>
              </button>
              <button className="w-full flex items-center gap-4 p-5 rounded-2xl bg-gray-50 hover:bg-[#166534]/5 border-2 border-gray-200 hover:border-[#166534]/30 transition-all text-right min-h-[70px]">
                <div className="w-14 h-14 rounded-xl bg-[#166534]/10 flex items-center justify-center shrink-0">
                  <Percent className="w-7 h-7 text-[#166534]" />
                </div>
                <span className="text-xl font-semibold text-[#166534]">تخفیف‌های ویژه</span>
              </button>
            </div>
          </div>

          {/* Block 3: Education & Empowerment (Sada) */}
          <div className="bg-white border-2 border-gray-200 rounded-3xl p-8 shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center gap-4 mb-8 pb-6 border-b-2 border-gray-100">
              <div className="w-20 h-20 rounded-2xl bg-[#7c3aed] flex items-center justify-center">
                <GraduationCap className="w-10 h-10 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-[#7c3aed]">
                  آموزش و توانمندسازی
                </h3>
                <span className="text-lg text-gray-500">سامانه صدا</span>
              </div>
            </div>
            <div className="space-y-4">
              <button className="w-full flex items-center gap-4 p-5 rounded-2xl bg-gray-50 hover:bg-[#7c3aed]/5 border-2 border-gray-200 hover:border-[#7c3aed]/30 transition-all text-right min-h-[70px]">
                <div className="w-14 h-14 rounded-xl bg-[#7c3aed]/10 flex items-center justify-center shrink-0">
                  <UserPlus className="w-7 h-7 text-[#7c3aed]" />
                </div>
                <span className="text-xl font-semibold text-[#7c3aed]">ثبت نام دوره‌ها</span>
              </button>
              <button className="w-full flex items-center gap-4 p-5 rounded-2xl bg-gray-50 hover:bg-[#7c3aed]/5 border-2 border-gray-200 hover:border-[#7c3aed]/30 transition-all text-right min-h-[70px]">
                <div className="w-14 h-14 rounded-xl bg-[#7c3aed]/10 flex items-center justify-center shrink-0">
                  <Calendar className="w-7 h-7 text-[#7c3aed]" />
                </div>
                <span className="text-xl font-semibold text-[#7c3aed]">برنامه کلاس‌ها</span>
              </button>
              <button className="w-full flex items-center gap-4 p-5 rounded-2xl bg-gray-50 hover:bg-[#7c3aed]/5 border-2 border-gray-200 hover:border-[#7c3aed]/30 transition-all text-right min-h-[70px]">
                <div className="w-14 h-14 rounded-xl bg-[#7c3aed]/10 flex items-center justify-center shrink-0">
                  <BadgeCheck className="w-7 h-7 text-[#7c3aed]" />
                </div>
                <span className="text-xl font-semibold text-[#7c3aed]">گواهینامه‌ها</span>
              </button>
            </div>
          </div>
        </div>

        {/* Quick Access for Elderly */}
        <div className="mt-12 max-w-4xl mx-auto">
          <div className="bg-[#fef9c3] border-2 border-[#ca8a04] rounded-3xl p-8">
            <h3 className="text-2xl font-bold text-[#854d0e] mb-6 text-center">
              دسترسی سریع
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <button className="flex items-center gap-4 p-6 bg-white rounded-2xl border-2 border-[#ca8a04]/30 hover:border-[#ca8a04] transition-all min-h-[80px]">
                <div className="w-16 h-16 rounded-xl bg-[#ca8a04] flex items-center justify-center shrink-0">
                  <RefreshCw className="w-8 h-8 text-white" />
                </div>
                <span className="text-xl font-bold text-[#854d0e]">تمدید سریع عضویت</span>
              </button>
              <button className="flex items-center gap-4 p-6 bg-white rounded-2xl border-2 border-[#ca8a04]/30 hover:border-[#ca8a04] transition-all min-h-[80px]">
                <div className="w-16 h-16 rounded-xl bg-[#ca8a04] flex items-center justify-center shrink-0">
                  <FileText className="w-8 h-8 text-white" />
                </div>
                <span className="text-xl font-bold text-[#854d0e]">دریافت فیش حقوقی و بیمه</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
