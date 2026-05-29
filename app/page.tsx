import { Navigation } from "@/components/navigation"
import { HeroHeader } from "@/components/hero-header"
import { ResourceCard } from "@/components/resource-card"
import { AddCard } from "@/components/add-card"
import { SectionHeader } from "@/components/section-header"
import { NoticeCard } from "@/components/notice-card"

// 샘플 데이터 - 실제 사용 시 수정하세요
const lessonMaterials = [
  {
    id: 1,
    title: "기계요소 설계 기초",
    description: "나사, 볼트, 너트의 종류와 규격을 이해하고 설계에 적용합니다.",
    link: "",
    subject: "기계설계",
    date: "2026.03.05",
    views: 156,
  },
  {
    id: 2,
    title: "CNC 선반 프로그래밍",
    description: "G코드와 M코드를 활용한 CNC 선반 가공 프로그램을 작성합니다.",
    link: "",
    subject: "CNC가공",
    date: "2026.03.12",
    views: 203,
  },
  {
    id: 3,
    title: "CAD 도면 작성법",
    description: "기계제도 규격에 맞는 2D 도면 작성 방법을 학습합니다.",
    link: "",
    subject: "CAD/CAM",
    date: "2026.03.19",
    views: 178,
  },
  {
    id: 4,
    title: "VI단원 CAD 핵심 슬라이드",
    description: "기초제도 CAD 핵심 개념 24슬라이드",
    link: "https://educational-slide-deck.vercel.app",
    subject: "기초제도",
    date: "2026.05.29",
    views: 0,
  },
]

const assessmentMaterials = [
  {
    id: 1,
    title: "1차 수행평가: 도면 해독",
    description: "주어진 기계도면을 해독하고 부품 치수를 분석하는 평가입니다.",
    link: "",
    subject: "수행평가",
    date: "2026.04.01",
    views: 287,
  },
  {
    id: 2,
    title: "2차 수행평가: CNC 실습",
    description: "CNC 프로그램을 작성하여 실제 가공물을 제작하는 평가입니다.",
    link: "",
    subject: "수행평가",
    date: "2026.05.10",
    views: 195,
  },
  {
    id: 3,
    title: "기말고사 범위 안내",
    description: "기계요소, CNC가공, CAD 전 범위 포함. 이론 및 실기 병행.",
    link: "",
    subject: "지필평가",
    date: "2026.06.15",
    views: 342,
  },
]

const notices = [
  {
    id: 1,
    title: "2학기 실습복 착용 안내",
    date: "2026.08.28",
    isNew: true,
  },
  {
    id: 2,
    title: "CNC 실습실 안전 교육 일정",
    date: "2026.08.25",
    isNew: true,
  },
  {
    id: 3,
    title: "기능경기대회 참가자 모집",
    date: "2026.08.20",
    isNew: false,
  },
]

export default function Home() {
  return (
    <div className="min-h-screen bg-background relative">
      {/* Global background pattern */}
      <div 
        className="fixed inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle, currentColor 1px, transparent 1px)`,
          backgroundSize: '24px 24px',
        }}
      />
      
      {/* Global decorative blobs */}
      <div className="fixed top-1/4 right-0 w-96 h-96 rounded-full bg-primary/3 blur-3xl pointer-events-none" />
      <div className="fixed bottom-1/4 left-0 w-80 h-80 rounded-full bg-accent/4 blur-3xl pointer-events-none" />
      <div className="fixed top-1/2 left-1/3 w-64 h-64 rounded-full bg-chart-3/3 blur-3xl pointer-events-none" />
      
      <Navigation />
      
      {/* Main Content with sidebar offset on desktop */}
      <div className="relative lg:ml-60 pt-14 lg:pt-0">
        {/* Hero Header */}
        <HeroHeader />

        {/* Main Content */}
        <main className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          
          {/* 수업자료 Section */}
          <section id="lesson" className="mb-20 scroll-mt-20 relative">
            {/* Section background decoration */}
            <div className="absolute -left-4 top-0 w-1 h-full bg-gradient-to-b from-primary/30 via-primary/15 to-transparent rounded-full hidden lg:block" />
            {/* Floating decoration */}
            <div className="absolute -right-8 top-12 w-16 h-16 border border-primary/8 rounded-2xl rotate-12 hidden xl:block" />
            <div className="absolute -right-4 top-8 w-3 h-3 rounded-full bg-primary/15 hidden xl:block" />
            
            <SectionHeader title="수업자료" type="lesson" count={lessonMaterials.length} />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {lessonMaterials.map((material) => (
                <ResourceCard
                  key={material.id}
                  title={material.title}
                  description={material.description}
                  link={material.link || undefined}
                  type="lesson"
                  subject={material.subject}
                  date={material.date}
                  views={material.views}
                />
              ))}
              <AddCard label="수업자료 추가" />
            </div>
          </section>

          {/* Enhanced Divider with geometric elements */}
          <div className="relative mb-20">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border/25" />
            </div>
            <div className="relative flex justify-center">
              <div className="bg-background px-8 flex items-center gap-3">
                {/* Geometric shapes */}
                <div className="w-2 h-2 rotate-45 bg-primary/25 rounded-sm" />
                <div className="w-3 h-3 rounded-full border-2 border-accent/30" />
                <div className="w-8 h-px bg-gradient-to-r from-border/50 to-transparent" />
                <div className="flex gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary/35" />
                  <div className="w-1.5 h-1.5 rounded-full bg-accent/45" />
                  <div className="w-1.5 h-1.5 rounded-full bg-chart-3/35" />
                </div>
                <div className="w-8 h-px bg-gradient-to-l from-border/50 to-transparent" />
                <div className="w-3 h-3 rounded-full border-2 border-primary/25" />
                <div className="w-2 h-2 rotate-45 bg-accent/30 rounded-sm" />
              </div>
            </div>
          </div>

          {/* 평가자료 Section */}
          <section id="assessment" className="mb-20 scroll-mt-20 relative">
            {/* Section background decoration */}
            <div className="absolute -left-4 top-0 w-1 h-full bg-gradient-to-b from-accent/40 via-accent/20 to-transparent rounded-full hidden lg:block" />
            {/* Floating decoration */}
            <div className="absolute -right-6 top-20 w-12 h-12 border border-accent/10 rounded-full hidden xl:block" />
            <div className="absolute -right-10 top-32 w-2.5 h-2.5 rounded-full bg-accent/20 hidden xl:block" />
            
            <SectionHeader title="평가자료" type="assessment" count={assessmentMaterials.length} />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {assessmentMaterials.map((material) => (
                <ResourceCard
                  key={material.id}
                  title={material.title}
                  description={material.description}
                  link={material.link || undefined}
                  type="assessment"
                  subject={material.subject}
                  date={material.date}
                  views={material.views}
                />
              ))}
              <AddCard label="평가자료 추가" />
            </div>
          </section>

          {/* Enhanced Divider */}
          <div className="relative mb-20">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border/25" />
            </div>
            <div className="relative flex justify-center">
              <div className="bg-background px-8 flex items-center gap-3">
                <div className="w-2 h-2 rotate-45 bg-accent/30 rounded-sm" />
                <div className="w-3 h-3 rounded-full border-2 border-chart-3/25" />
                <div className="w-8 h-px bg-gradient-to-r from-border/50 to-transparent" />
                <div className="flex gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent/40" />
                  <div className="w-1.5 h-1.5 rounded-full bg-chart-3/45" />
                  <div className="w-1.5 h-1.5 rounded-full bg-primary/35" />
                </div>
                <div className="w-8 h-px bg-gradient-to-l from-border/50 to-transparent" />
                <div className="w-3 h-3 rounded-full border-2 border-accent/25" />
                <div className="w-2 h-2 rotate-45 bg-chart-3/25 rounded-sm" />
              </div>
            </div>
          </div>

          {/* 공지사항 Section */}
          <section id="notice" className="mb-16 scroll-mt-20 relative">
            {/* Section background decoration */}
            <div className="absolute -left-4 top-0 w-1 h-full bg-gradient-to-b from-chart-3/35 via-chart-3/18 to-transparent rounded-full hidden lg:block" />
            {/* Floating decoration */}
            <div className="absolute -right-8 top-8 w-8 h-8 border border-chart-3/12 rounded-lg rotate-6 hidden xl:block" />
            
            <SectionHeader title="공지사항" type="notice" count={notices.length} />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {notices.map((notice) => (
                <NoticeCard
                  key={notice.id}
                  title={notice.title}
                  date={notice.date}
                  isNew={notice.isNew}
                />
              ))}
            </div>
          </section>

        </main>

        {/* Footer */}
        <footer className="relative border-t border-border/30 bg-gradient-to-b from-card/40 to-card/70 overflow-hidden">
          {/* Footer background decorations */}
          <div className="absolute top-0 left-1/4 w-48 h-48 rounded-full bg-primary/3 blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-40 h-40 rounded-full bg-accent/4 blur-2xl" />
          
          <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-3">
                <div className="relative w-11 h-11 rounded-xl bg-gradient-to-br from-primary/15 to-primary/8 flex items-center justify-center border border-primary/15 shadow-sm">
                  <span className="text-primary font-bold text-sm">W</span>
                  <div className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-accent/50" />
                </div>
                <div>
                  <span className="text-sm font-semibold text-foreground block">이우재 선생님의 수업공간</span>
                  <span className="text-xs text-muted-foreground">삼일공업고등학교 기계과</span>
                </div>
              </div>
              <div className="flex items-center gap-4">
                {/* Decorative dots */}
                <div className="flex gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-primary/30" />
                  <div className="w-2 h-2 rounded-full bg-accent/40" />
                  <div className="w-2 h-2 rounded-full bg-chart-3/30" />
                </div>
                <div className="w-px h-4 bg-border/40" />
                <p className="text-xs text-muted-foreground">
                  2026 Woojae Class. 함께 성장하는 기계과 수업공간.
                </p>
              </div>
            </div>
            
            {/* Footer bottom decoration */}
            <div className="flex justify-center mt-8">
              <div className="flex items-center gap-2">
                <div className="w-4 h-px bg-gradient-to-r from-transparent to-border/40" />
                <div className="w-1 h-1 rounded-full bg-primary/30" />
                <div className="w-1.5 h-1.5 rounded-full bg-accent/35" />
                <div className="w-1 h-1 rounded-full bg-chart-3/25" />
                <div className="w-4 h-px bg-gradient-to-l from-transparent to-border/40" />
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}
