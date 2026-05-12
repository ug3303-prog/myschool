import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Wallet, Gamepad2, Calculator, BookOpen, BrainCircuit, TrendingUp, Sparkles } from "lucide-react";

export default function Home() {
  return (
    <div className="p-4 md:p-8 space-y-6 max-w-5xl mx-auto animate-in fade-in zoom-in duration-500">
      <header className="mb-8">
        <h1 className="text-3xl md:text-5xl font-bold text-primary flex items-center gap-3 drop-shadow-md">
          <Sparkles className="text-accent w-8 h-8" />
          나의 금융 대시보드
        </h1>
        <p className="text-muted-foreground mt-2 text-lg">오늘도 경제 지식을 쑥쑥 키워볼까요?</p>
      </header>

      {/* Asset Overview */}
      <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card className="bg-gradient-to-br from-primary/20 via-primary/10 to-transparent border-primary/30 shadow-lg shadow-primary/10 relative overflow-hidden">
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-primary/20 rounded-full blur-2xl" />
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xl font-medium">총 자산</CardTitle>
            <Wallet className="w-6 h-6 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-primary">50,000 <span className="text-2xl font-normal text-muted-foreground">골드</span></div>
            <p className="text-sm text-muted-foreground mt-2 flex items-center gap-1">
              <TrendingUp className="w-4 h-4 text-green-400" /> 
              <span className="text-green-400">이번 달 +5,000</span>
            </p>
          </CardContent>
        </Card>

        <Card className="bg-card/50 backdrop-blur border-border/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xl font-medium">퀴즈 포인트</CardTitle>
            <BrainCircuit className="w-6 h-6 text-secondary-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">1,250 <span className="text-xl font-normal text-muted-foreground">pt</span></div>
            <p className="text-sm text-muted-foreground mt-2">상위 15%</p>
          </CardContent>
        </Card>
      </section>

      {/* Quick Links */}
      <section>
        <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
          🚀 바로가기
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Link href="/simulation" className="group">
            <Card className="h-full bg-card/60 hover:bg-primary/10 hover:border-primary/50 transition-all duration-300 transform group-hover:-translate-y-1 group-hover:shadow-[0_10px_20px_-10px_rgba(251,191,36,0.3)]">
              <CardHeader className="pb-2">
                <div className="w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                  <Gamepad2 className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-lg">시뮬레이션</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-muted-foreground">매달 용돈을 관리하며 미래를 준비해봐요!</p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/calculator" className="group">
            <Card className="h-full bg-card/60 hover:bg-secondary/20 hover:border-secondary transition-all duration-300 transform group-hover:-translate-y-1">
              <CardHeader className="pb-2">
                <div className="w-12 h-12 rounded-2xl bg-secondary/20 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                  <Calculator className="w-6 h-6 text-secondary-foreground" />
                </div>
                <CardTitle className="text-lg">복리 계산기</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-muted-foreground">이자에 이자가 붙는 마법을 확인하세요.</p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/vocabulary" className="group">
            <Card className="h-full bg-card/60 hover:bg-chart-3/20 hover:border-chart-3 transition-all duration-300 transform group-hover:-translate-y-1">
              <CardHeader className="pb-2">
                <div className="w-12 h-12 rounded-2xl bg-chart-3/20 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                  <BookOpen className="w-6 h-6 text-chart-3" />
                </div>
                <CardTitle className="text-lg">단어장</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-muted-foreground">어려운 경제 용어를 쉽게 배워요.</p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/quiz" className="group">
            <Card className="h-full bg-card/60 hover:bg-destructive/20 hover:border-destructive transition-all duration-300 transform group-hover:-translate-y-1">
              <CardHeader className="pb-2">
                <div className="w-12 h-12 rounded-2xl bg-destructive/20 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                  <BrainCircuit className="w-6 h-6 text-destructive" />
                </div>
                <CardTitle className="text-lg">퀴즈</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-muted-foreground">내 경제 지식은 몇 점? 퀴즈로 확인해요.</p>
              </CardContent>
            </Card>
          </Link>
        </div>
      </section>
    </div>
  );
}
