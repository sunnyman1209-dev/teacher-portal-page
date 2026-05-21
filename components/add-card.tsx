"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Plus, Sparkles } from "lucide-react"

interface AddCardProps {
  onClick?: () => void
  label?: string
}

export function AddCard({ onClick, label = "자료 추가하기" }: AddCardProps) {
  return (
    <Card 
      className="relative border-2 border-dashed border-border/60 hover:border-primary/40 transition-all duration-300 cursor-pointer group bg-gradient-to-br from-muted/20 to-transparent hover:from-primary/4 hover:to-primary/2 overflow-hidden"
      onClick={onClick}
    >
      {/* Background geometric decorations */}
      <div className="absolute -top-8 -right-8 w-24 h-24 rounded-full bg-primary/3 group-hover:bg-primary/5 transition-all duration-500" />
      <div className="absolute -bottom-6 -left-6 w-20 h-20 rounded-full bg-accent/4 group-hover:bg-accent/8 transition-all duration-500" />
      
      <CardContent className="flex flex-col items-center justify-center h-full min-h-[200px] gap-4 relative z-10">
        {/* Decorative corner elements */}
        <div className="absolute top-4 right-4 flex gap-1.5 opacity-30 group-hover:opacity-60 transition-opacity">
          <div className="w-1.5 h-1.5 rounded-full bg-primary" />
          <div className="w-1 h-1 rounded-full bg-accent" />
        </div>
        <div className="absolute bottom-4 left-4 flex gap-1 opacity-20 group-hover:opacity-50 transition-opacity">
          <div className="w-1 h-1 rounded-full bg-chart-3" />
          <div className="w-1.5 h-1.5 rounded-full bg-primary/60" />
        </div>
        
        {/* Corner lines */}
        <div className="absolute top-3 left-3 w-4 h-px bg-gradient-to-r from-border/60 to-transparent group-hover:from-primary/30 transition-all" />
        <div className="absolute top-3 left-3 w-px h-4 bg-gradient-to-b from-border/60 to-transparent group-hover:from-primary/30 transition-all" />
        <div className="absolute bottom-3 right-3 w-4 h-px bg-gradient-to-l from-border/60 to-transparent group-hover:from-primary/30 transition-all" />
        <div className="absolute bottom-3 right-3 w-px h-4 bg-gradient-to-t from-border/60 to-transparent group-hover:from-primary/30 transition-all" />
        
        <div className="relative">
          <div className="w-16 h-16 rounded-2xl bg-muted/60 flex items-center justify-center group-hover:bg-primary/12 transition-all duration-300 group-hover:scale-105 border border-border/30 group-hover:border-primary/20">
            <Plus className="w-7 h-7 text-muted-foreground group-hover:text-primary transition-colors" />
          </div>
          <div className="absolute -top-1.5 -right-1.5 opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:scale-110">
            <Sparkles className="w-4 h-4 text-accent" />
          </div>
        </div>
        <span className="text-sm font-medium text-muted-foreground group-hover:text-primary transition-colors">
          {label}
        </span>
      </CardContent>
    </Card>
  )
}
