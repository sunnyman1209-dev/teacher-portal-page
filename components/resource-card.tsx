"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink, BookOpen, FileText, Eye, Calendar, ArrowRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"

interface ResourceCardProps {
  title: string
  description: string
  link?: string
  type: "lesson" | "assessment"
  subject?: string
  date?: string
  views?: number
}

export function ResourceCard({ 
  title, 
  description, 
  link, 
  type, 
  subject = "기계",
  date = "2026.01.15",
  views = 0
}: ResourceCardProps) {
  const Icon = type === "lesson" ? BookOpen : FileText
  
  return (
    <Card className="group relative overflow-hidden transition-all duration-300 border border-border/50 hover:border-primary/30 bg-card hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/5">
      {/* Top accent line with gradient */}
      <div className={`absolute top-0 left-0 right-0 h-1 ${type === "lesson" ? "bg-gradient-to-r from-primary/70 via-primary/50 to-primary/30" : "bg-gradient-to-r from-accent/80 via-accent/60 to-accent/40"}`} />
      
      {/* Corner circle decoration */}
      <div className={`absolute -top-6 -right-6 w-20 h-20 rounded-full ${type === "lesson" ? "bg-primary/4" : "bg-accent/8"} transition-all duration-300 group-hover:scale-125`} />
      <div className={`absolute -bottom-8 -left-8 w-24 h-24 rounded-full ${type === "lesson" ? "bg-primary/3" : "bg-accent/5"} transition-all duration-500 group-hover:scale-110`} />
      
      {/* Small geometric decorations */}
      <div className="absolute top-4 right-4 flex gap-1 opacity-40 group-hover:opacity-70 transition-opacity">
        <div className={`w-1 h-1 rounded-full ${type === "lesson" ? "bg-primary" : "bg-accent"}`} />
        <div className={`w-1 h-1 rounded-full ${type === "lesson" ? "bg-primary/60" : "bg-accent/60"}`} />
      </div>
      
      <CardHeader className="pb-3 pt-6 relative z-10">
        <div className="flex items-start justify-between gap-2 mb-3">
          <Badge 
            variant="secondary" 
            className={`text-xs font-semibold px-2.5 py-1 ${type === "lesson" ? "bg-primary/10 text-primary hover:bg-primary/15 border border-primary/15" : "bg-accent/30 text-accent-foreground hover:bg-accent/40 border border-accent/25"}`}
          >
            {subject}
          </Badge>
          <div className={`p-2.5 rounded-xl ${type === "lesson" ? "bg-primary/8" : "bg-accent/20"} transition-all duration-300 group-hover:scale-110 group-hover:rotate-3`}>
            <Icon className={`w-4 h-4 ${type === "lesson" ? "text-primary" : "text-accent-foreground"}`} />
          </div>
        </div>
        <CardTitle className="text-base font-bold text-foreground leading-snug line-clamp-2 group-hover:text-primary transition-colors duration-200">
          {title}
        </CardTitle>
      </CardHeader>
      
      <CardContent className="pt-0 pb-5 relative z-10">
        <CardDescription className="text-muted-foreground text-sm mb-4 line-clamp-2 min-h-[44px] leading-relaxed">
          {description}
        </CardDescription>
        
        {/* Meta info with subtle styling */}
        <div className="flex items-center gap-3 mb-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5 bg-muted/40 px-2.5 py-1.5 rounded-lg border border-border/30">
            <Calendar className="w-3 h-3 text-primary/50" />
            <span>{date}</span>
          </div>
          <div className="flex items-center gap-1.5 bg-muted/40 px-2.5 py-1.5 rounded-lg border border-border/30">
            <Eye className="w-3 h-3 text-primary/50" />
            <span>{views}회</span>
          </div>
        </div>
        
        <Button 
          variant="outline" 
          size="sm" 
          className="w-full border-border/50 bg-transparent group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all duration-300 font-medium"
          asChild={!!link}
          disabled={!link}
        >
          {link ? (
            <a href={link} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2">
              바로가기
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
          ) : (
            <span className="flex items-center justify-center gap-2">
              바로가기
              <ExternalLink className="w-3.5 h-3.5" />
            </span>
          )}
        </Button>
      </CardContent>
    </Card>
  )
}
