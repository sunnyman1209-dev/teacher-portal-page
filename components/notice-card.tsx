"use client"

import { Bell, ChevronRight, Calendar } from "lucide-react"

interface NoticeCardProps {
  title: string
  date: string
  isNew?: boolean
}

export function NoticeCard({ title, date, isNew = false }: NoticeCardProps) {
  return (
    <div className="group relative flex items-center gap-4 p-4 rounded-xl bg-card border border-border/40 hover:border-chart-3/30 hover:shadow-lg hover:shadow-chart-3/5 transition-all duration-300 cursor-pointer hover:-translate-y-1 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute -right-4 -top-4 w-16 h-16 rounded-full bg-chart-3/4 group-hover:bg-chart-3/8 transition-all duration-500" />
      <div className="absolute -left-6 -bottom-6 w-12 h-12 rounded-full bg-chart-3/3 group-hover:bg-chart-3/6 transition-all duration-500" />
      
      <div className="relative z-10 p-2.5 rounded-xl bg-gradient-to-br from-chart-3/12 to-chart-3/5 group-hover:from-chart-3/20 group-hover:to-chart-3/8 transition-all border border-chart-3/12">
        <Bell className="w-5 h-5 text-chart-3" />
        {/* Small decoration */}
        <div className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full bg-chart-3/40 group-hover:bg-chart-3/60 transition-all" />
      </div>
      <div className="flex-1 min-w-0 relative z-10">
        <div className="flex items-center gap-2 mb-1">
          <h3 className="font-semibold text-foreground text-sm truncate group-hover:text-chart-3 transition-colors">
            {title}
          </h3>
          {isNew && (
            <span className="flex-shrink-0 px-2 py-0.5 text-[10px] font-bold rounded-full bg-accent/70 text-accent-foreground animate-pulse">
              NEW
            </span>
          )}
        </div>
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Calendar className="w-3 h-3" />
          <span>{date}</span>
        </div>
      </div>
      <ChevronRight className="relative z-10 w-5 h-5 text-muted-foreground group-hover:text-chart-3 group-hover:translate-x-1 transition-all" />
    </div>
  )
}
