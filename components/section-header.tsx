import { BookOpen, ClipboardCheck, Bell, Sparkles } from "lucide-react"

interface SectionHeaderProps {
  title: string
  type: "lesson" | "assessment" | "notice"
  count?: number
}

export function SectionHeader({ title, type, count }: SectionHeaderProps) {
  const icons = {
    lesson: BookOpen,
    assessment: ClipboardCheck,
    notice: Bell,
  }
  const Icon = icons[type]
  
  const colors = {
    lesson: "bg-gradient-to-br from-primary/15 to-primary/8 text-primary border-primary/15",
    assessment: "bg-gradient-to-br from-accent/35 to-accent/20 text-accent-foreground border-accent/25",
    notice: "bg-gradient-to-br from-chart-3/20 to-chart-3/8 text-chart-3 border-chart-3/15",
  }

  const badgeColors = {
    lesson: "bg-primary/8 text-primary border-primary/15",
    assessment: "bg-accent/25 text-accent-foreground border-accent/25",
    notice: "bg-chart-3/12 text-chart-3 border-chart-3/15",
  }

  const accentColor = {
    lesson: "bg-primary",
    assessment: "bg-accent",
    notice: "bg-chart-3",
  }
  
  return (
    <div className="flex items-center justify-between mb-8 relative">
      {/* Decorative shapes */}
      <div className={`absolute -left-2 top-1/2 -translate-y-1/2 w-1 h-8 rounded-full ${accentColor[type]}/30`} />
      
      <div className="flex items-center gap-4">
        <div className={`relative p-3.5 rounded-2xl ${colors[type]} border shadow-sm`}>
          <Icon className="w-6 h-6" />
          {/* Small corner decoration */}
          <div className={`absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full ${accentColor[type]}/40`} />
        </div>
        <div>
          <div className="flex items-center gap-2.5">
            <h2 className="text-xl sm:text-2xl font-bold text-foreground">{title}</h2>
            {type === "notice" && (
              <Sparkles className="w-4 h-4 text-accent animate-pulse" />
            )}
            {/* Decorative line after title */}
            <div className="hidden sm:flex items-center gap-1 ml-1">
              <div className={`w-6 h-0.5 rounded-full ${accentColor[type]}/30`} />
              <div className={`w-2 h-0.5 rounded-full ${accentColor[type]}/20`} />
            </div>
          </div>
          {count !== undefined && (
            <div className="flex items-center gap-2 mt-1.5">
              <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full border ${badgeColors[type]}`}>
                {count}개
              </span>
              <span className="text-xs text-muted-foreground">자료 등록됨</span>
            </div>
          )}
        </div>
      </div>
      
      {/* Decorative line with dots */}
      <div className="h-px flex-1 bg-gradient-to-r from-border/50 via-border/30 to-transparent ml-6 hidden sm:block relative">
        <div className="absolute right-0 top-1/2 -translate-y-1/2 flex gap-1.5">
          <div className={`w-1.5 h-1.5 rounded-full ${accentColor[type]}/40`} />
          <div className="w-1.5 h-1.5 rounded-full bg-muted-foreground/20" />
          <div className={`w-1.5 h-1.5 rounded-full ${accentColor[type]}/25`} />
        </div>
        {/* Additional geometric element */}
        <div className="absolute right-12 top-1/2 -translate-y-1/2 w-4 h-px bg-gradient-to-r from-border/40 to-transparent" />
      </div>
    </div>
  )
}
