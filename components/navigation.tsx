"use client"

import { useState, useEffect } from "react"
import { BookOpen, ClipboardCheck, Bell, Home, Menu, X, Wrench, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"

const navItems = [
  { id: "home", label: "홈", icon: Home, href: "#" },
  { id: "lesson", label: "수업자료", icon: BookOpen, href: "#lesson" },
  { id: "assessment", label: "평가자료", icon: ClipboardCheck, href: "#assessment" },
  { id: "notice", label: "공지사항", icon: Bell, href: "#notice" },
]

export function Navigation() {
  const [activeItem, setActiveItem] = useState("home")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  // Handle scroll to update active item
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["notice", "assessment", "lesson"]
      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          if (rect.top <= 150) {
            setActiveItem(section)
            return
          }
        }
      }
      setActiveItem("home")
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex fixed left-0 top-0 h-screen w-60 bg-card/95 backdrop-blur-md border-r border-border/40 flex-col z-40 overflow-hidden">
        {/* Background decorations */}
        <div className="absolute top-20 -left-8 w-32 h-32 rounded-full bg-primary/3 blur-2xl" />
        <div className="absolute bottom-32 -right-12 w-40 h-40 rounded-full bg-accent/4 blur-3xl" />
        
        {/* Dot pattern overlay */}
        <div 
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: `radial-gradient(circle, currentColor 1px, transparent 1px)`,
            backgroundSize: '16px 16px',
          }}
        />
        
        {/* Logo Area */}
        <div className="relative p-5 border-b border-border/30">
          <div className="flex items-center gap-3">
            <div className="relative w-11 h-11 rounded-xl bg-gradient-to-br from-primary/20 to-primary/8 flex items-center justify-center border border-primary/15 shadow-sm">
              <Wrench className="w-5 h-5 text-primary" />
              <div className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-accent/50" />
            </div>
            <div>
              <span className="font-bold text-foreground text-sm block">Woojae Class</span>
              <span className="text-xs text-muted-foreground">기계과 수업공간</span>
            </div>
          </div>
          {/* Decorative line */}
          <div className="absolute bottom-0 left-5 right-5 h-px bg-gradient-to-r from-transparent via-border/50 to-transparent" />
        </div>

        {/* Navigation */}
        <nav className="relative flex-1 p-4">
          <div className="mb-4 flex items-center gap-2">
            <span className="text-xs font-medium text-muted-foreground px-3 uppercase tracking-wider">메뉴</span>
            <div className="flex-1 h-px bg-gradient-to-r from-border/30 to-transparent" />
          </div>
          <ul className="space-y-1.5">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  onClick={() => setActiveItem(item.id)}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 relative overflow-hidden group",
                    activeItem === item.id
                      ? "bg-primary/12 text-primary shadow-sm border border-primary/10"
                      : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                  )}
                >
                  {activeItem === item.id && (
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 rounded-r-full bg-primary" />
                  )}
                  <item.icon className={cn(
                    "w-5 h-5 transition-transform duration-200",
                    activeItem !== item.id && "group-hover:scale-110"
                  )} />
                  {item.label}
                  {item.id === "notice" && (
                    <span className="ml-auto w-2 h-2 rounded-full bg-accent animate-pulse" />
                  )}
                  {activeItem === item.id && (
                    <Sparkles className="ml-auto w-3.5 h-3.5 text-primary/60" />
                  )}
                </a>
              </li>
            ))}
          </ul>
          
          {/* Decorative elements */}
          <div className="absolute bottom-8 left-8 flex gap-1.5 opacity-40">
            <div className="w-1.5 h-1.5 rounded-full bg-primary/50" />
            <div className="w-1 h-1 rounded-full bg-accent/60" />
            <div className="w-1.5 h-1.5 rounded-full bg-chart-3/40" />
          </div>
        </nav>

        {/* Bottom Info */}
        <div className="relative p-4 border-t border-border/30 bg-gradient-to-t from-muted/20 to-transparent">
          <div className="px-3 py-3 rounded-xl bg-gradient-to-br from-primary/5 to-primary/2 border border-primary/8">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-1.5 h-1.5 rounded-full bg-primary/50" />
              <p className="text-xs font-semibold text-foreground">삼일공업고등학교</p>
            </div>
            <p className="text-xs text-muted-foreground pl-3.5">이우재 선생님</p>
          </div>
        </div>
      </aside>

      {/* Mobile Top Navigation */}
      <nav className="lg:hidden fixed top-0 left-0 right-0 h-14 bg-card/95 backdrop-blur-md border-b border-border/40 z-50 flex items-center justify-between px-4 shadow-sm">
        <div className="flex items-center gap-2.5">
          <div className="relative w-8 h-8 rounded-lg bg-gradient-to-br from-primary/20 to-primary/8 flex items-center justify-center border border-primary/15">
            <Wrench className="w-4 h-4 text-primary" />
            <div className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full bg-accent/50" />
          </div>
          <div>
            <span className="font-bold text-foreground text-sm">Woojae Class</span>
          </div>
        </div>
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 rounded-lg hover:bg-muted transition-colors"
          aria-label={mobileMenuOpen ? "메뉴 닫기" : "메뉴 열기"}
        >
          {mobileMenuOpen ? (
            <X className="w-5 h-5 text-foreground" />
          ) : (
            <Menu className="w-5 h-5 text-foreground" />
          )}
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-14 bg-background/98 backdrop-blur-md z-40 overflow-hidden">
          {/* Background decorations */}
          <div className="absolute top-20 -left-8 w-32 h-32 rounded-full bg-primary/4 blur-2xl" />
          <div className="absolute bottom-32 -right-12 w-40 h-40 rounded-full bg-accent/5 blur-3xl" />
          
          <nav className="relative p-4">
            <div className="mb-4 px-2 flex items-center gap-2">
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">메뉴</span>
              <div className="flex-1 h-px bg-gradient-to-r from-border/40 to-transparent" />
            </div>
            <ul className="space-y-2">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={() => {
                      setActiveItem(item.id)
                      setMobileMenuOpen(false)
                    }}
                    className={cn(
                      "flex items-center gap-3 px-4 py-3.5 rounded-xl text-base font-medium transition-all relative",
                      activeItem === item.id
                        ? "bg-primary/12 text-primary border border-primary/10"
                        : "text-muted-foreground hover:bg-muted/60"
                    )}
                  >
                    {activeItem === item.id && (
                      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-7 rounded-r-full bg-primary" />
                    )}
                    <item.icon className="w-5 h-5" />
                    {item.label}
                    {item.id === "notice" && (
                      <span className="ml-auto w-2 h-2 rounded-full bg-accent animate-pulse" />
                    )}
                  </a>
                </li>
              ))}
            </ul>

            {/* Mobile Bottom Info */}
            <div className="mt-8 mx-2 p-4 rounded-xl bg-gradient-to-br from-muted/40 to-muted/20 border border-border/30">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-1.5 h-1.5 rounded-full bg-primary/50" />
                <p className="text-sm font-semibold text-foreground">삼일공업고등학교 기계과</p>
              </div>
              <p className="text-xs text-muted-foreground pl-3.5 mt-1">이우재 선생님의 수업공간</p>
            </div>
          </nav>
        </div>
      )}
    </>
  )
}
