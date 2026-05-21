import { Sparkles, GraduationCap, Wrench, Cog, School } from "lucide-react"

export function HeroHeader() {
  return (
    <header className="relative overflow-hidden">
      {/* Background with dot grid pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/6 via-transparent to-accent/6" />
      
      {/* Dot grid pattern overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(circle, currentColor 1.5px, transparent 1.5px)`,
          backgroundSize: '20px 20px',
        }}
      />
      
      {/* Geometric decorations */}
      <div className="absolute top-6 right-[15%] w-32 h-32 border border-primary/10 rounded-full" />
      <div className="absolute top-12 right-[12%] w-20 h-20 border border-accent/15 rounded-full" />
      <div className="absolute bottom-8 left-[8%] w-24 h-24 border border-primary/8 rounded-2xl rotate-12" />
      <div className="absolute top-20 left-[5%] w-4 h-4 bg-primary/20 rounded-full" />
      <div className="absolute top-16 right-[25%] w-3 h-3 bg-accent/30 rounded-full" />
      <div className="absolute bottom-16 right-[20%] w-5 h-5 bg-chart-3/20 rounded-full" />
      
      {/* Floating soft blobs */}
      <div className="absolute top-4 right-12 w-28 h-28 rounded-full bg-primary/4 blur-3xl" />
      <div className="absolute bottom-8 left-16 w-24 h-24 rounded-full bg-accent/8 blur-2xl" />
      <div className="absolute top-1/2 right-1/4 w-16 h-16 rounded-full bg-chart-3/6 blur-2xl" />
      
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-8">
          {/* Avatar/Icon Area */}
          <div className="relative">
            <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-3xl bg-gradient-to-br from-primary/15 via-primary/8 to-accent/15 flex items-center justify-center border-2 border-primary/12 shadow-xl shadow-primary/8 backdrop-blur-sm">
              <GraduationCap className="w-14 h-14 sm:w-16 sm:h-16 text-primary" />
            </div>
            <div className="absolute -bottom-2 -right-2 w-10 h-10 rounded-xl bg-accent/60 flex items-center justify-center shadow-lg shadow-accent/20 border border-accent/30">
              <Sparkles className="w-5 h-5 text-accent-foreground" />
            </div>
            <div className="absolute -top-1 -left-1 w-7 h-7 rounded-lg bg-primary/25 flex items-center justify-center border border-primary/20">
              <Cog className="w-4 h-4 text-primary" />
            </div>
            {/* Small decorative dots around avatar */}
            <div className="absolute -right-4 top-1/4 w-2 h-2 rounded-full bg-chart-3/40" />
            <div className="absolute -left-3 bottom-1/3 w-1.5 h-1.5 rounded-full bg-accent/50" />
          </div>

          {/* Text Content */}
          <div className="flex-1">
            {/* School & Department Info */}
            <div className="flex flex-wrap items-center gap-2.5 mb-4">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-primary/10 text-primary text-xs font-semibold border border-primary/15 shadow-sm">
                <School className="w-3.5 h-3.5" />
                삼일공업고등학교
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-accent/25 text-accent-foreground text-xs font-semibold border border-accent/25 shadow-sm">
                <Wrench className="w-3.5 h-3.5" />
                기계과
              </span>
              {/* Decorative line */}
              <div className="hidden sm:flex items-center gap-1.5 ml-2">
                <div className="w-8 h-px bg-gradient-to-r from-border to-transparent" />
                <div className="w-1.5 h-1.5 rounded-full bg-primary/30" />
                <div className="w-1 h-1 rounded-full bg-accent/40" />
              </div>
            </div>
            
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground tracking-tight mb-4">
              이우재 선생님의 수업공간
            </h1>
            
            <p className="text-muted-foreground text-sm sm:text-base max-w-xl leading-relaxed">
              기계과 학생들을 위한 수업자료와 평가자료를 한눈에 확인하세요. 
              <span className="text-primary/80 font-medium">함께 배우고 성장</span>하는 공간입니다.
            </p>
            
            {/* Decorative element under text */}
            <div className="flex items-center gap-2 mt-5">
              <div className="w-12 h-1 rounded-full bg-gradient-to-r from-primary/50 to-primary/20" />
              <div className="w-6 h-1 rounded-full bg-accent/40" />
              <div className="w-3 h-1 rounded-full bg-chart-3/30" />
            </div>
          </div>

          {/* Decorative Elements - Desktop only */}
          <div className="hidden lg:flex flex-col gap-5 relative">
            {/* Connecting line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-border/50 to-transparent" />
            
            <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/12 to-primary/5 flex items-center justify-center border border-primary/12 shadow-md">
              <svg className="w-10 h-10 text-primary/70" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <div className="absolute -right-1 -top-1 w-3 h-3 rounded-full bg-primary/30" />
            </div>
            <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-accent/20 to-accent/8 flex items-center justify-center border border-accent/20 shadow-md">
              <svg className="w-10 h-10 text-accent-foreground/70" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437l1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008z" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <div className="absolute -left-1 -bottom-1 w-2.5 h-2.5 rounded-full bg-accent/40" />
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom wave decoration with geometric elements */}
      <div className="absolute bottom-0 left-0 right-0">
        <div className="flex justify-center gap-3 pb-3">
          <div className="w-1 h-1 rounded-full bg-primary/30" />
          <div className="w-1.5 h-1.5 rounded-full bg-accent/40" />
          <div className="w-1 h-1 rounded-full bg-chart-3/30" />
        </div>
        <div className="h-8 bg-gradient-to-t from-background to-transparent" />
      </div>
    </header>
  )
}
