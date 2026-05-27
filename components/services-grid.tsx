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
} from "lucide-react"

export function ServicesGrid() {
  const { isTeenMode } = useMode()

  if (isTeenMode) {
    return <TeenServices />
  }

  return <ElderlyServices />
}

function TeenServices() {
  const services = [
    {
      icon: GraduationCap,
      title: "دوره‌های آموزشی",
      description: "آموزش مهارت‌های نوین",
      color: "from-primary to-primary/50",
      badges: ["هوش مصنوعی", "برنامه‌نویسی"],
    },
    {
      icon: CreditCard,
      title: "تمدید عضویت",
      description: "تمدید آنلاین کارت عضویت",
      color: "from-secondary to-secondary/50",
      badges: ["سریع", "آنلاین"],
    },
    {
      icon: Hotel,
      title: "رزرو اقامتگاه",
      description: "هتل و استراحتگاه کارگری",
      color: "from-accent to-accent/50",
      badges: ["تخفیف ویژه"],
    },
    {
      icon: Users,
      title: "انجمن‌های تخصصی",
      description: "جامعه کارگران فناوری",
      color: "from-chart-5 to-chart-5/50",
      badges: ["فعال"],
    },
  ]

  const courses = [
    { icon: Brain, title: "هوش مصنوعی", progress: 45 },
    { icon: Code, title: "برنامه‌نویسی پایتون", progress: 78 },
    { icon: Cpu, title: "اتوماسیون صنعتی", progress: 23 },
  ]

  return (
    <section className="py-12">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl font-bold mb-8 text-center">
          خدمات <span className="text-primary neon-text">هوشمند</span>
        </h2>

        {/* Main Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative glass-card rounded-2xl p-6 hover:scale-105 transition-all duration-300 cursor-pointer"
            >
              <div
                className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-4 group-hover:neon-glow transition-all`}
              >
                <service.icon className="w-7 h-7 text-foreground" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{service.title}</h3>
              <p className="text-sm text-muted-foreground mb-4">
                {service.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {service.badges.map((badge, i) => (
                  <span
                    key={i}
                    className="text-xs px-2 py-1 rounded-full bg-primary/20 text-primary"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          ))}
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
  const services = [
    {
      icon: RefreshCw,
      title: "تمدید سریع عضویت",
      description: "تمدید کارت عضویت با یک کلیک",
      action: "تمدید کنید",
    },
    {
      icon: FileText,
      title: "دریافت فیش حقوقی و بیمه",
      description: "مشاهده و دریافت اسناد مالی",
      action: "مشاهده",
    },
    {
      icon: Building2,
      title: "رزرو هتل و استراحتگاه",
      description: "رزرو آسان اقامتگاه‌های کارگری",
      action: "رزرو کنید",
    },
  ]

  return (
    <section className="py-8 md:py-12">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold mb-10 text-center text-foreground">
          خدمات اصلی
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {services.map((service, index) => (
            <button
              key={index}
              className="group bg-card border-2 border-border rounded-2xl p-8 text-right hover:border-primary hover:shadow-xl transition-all duration-300 min-h-[200px] flex flex-col"
            >
              <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <service.icon className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-foreground">
                {service.title}
              </h3>
              <p className="text-xl text-muted-foreground mb-6 flex-grow">
                {service.description}
              </p>
              <span className="inline-flex items-center justify-center w-full py-5 bg-primary text-primary-foreground text-xl font-semibold rounded-xl group-hover:bg-primary/90 transition-colors">
                {service.action}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
