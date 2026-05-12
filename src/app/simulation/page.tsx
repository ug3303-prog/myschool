"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Wallet, TrendingUp, ShoppingBag, Heart, Gamepad2, Coins } from "lucide-react";

export default function SimulationPage() {
  const [month, setMonth] = useState(1);
  const [money, setMoney] = useState(0);
  const [savings, setSavings] = useState(0);
  const [investments, setInvestments] = useState(0);
  const [happiness, setHappiness] = useState(50);
  const [logs, setLogs] = useState<string[]>([]);
  const [isGameOver, setIsGameOver] = useState(false);

  const MONTHLY_ALLOWANCE = 10000;

  const nextMonth = (action: "save" | "invest" | "spend") => {
    let newLogs = [...logs];
    let newMoney = money + MONTHLY_ALLOWANCE;
    let newSavings = savings;
    let newInvestments = investments;
    let newHappiness = happiness;

    // Apply Interest on Savings (1% per month)
    if (newSavings > 0) {
      const interest = Math.floor(newSavings * 0.01);
      newSavings += interest;
      newLogs.unshift(`💰 예금 이자 ${interest}원이 붙었어요!`);
    }

    // Apply Investment return (-5% to +10%)
    if (newInvestments > 0) {
      const returnRate = (Math.random() * 0.15) - 0.05; // -5% to +10%
      const returnAmt = Math.floor(newInvestments * returnRate);
      newInvestments += returnAmt;
      if (returnAmt > 0) {
        newLogs.unshift(`📈 투자 수익 ${returnAmt}원 발생!`);
      } else {
        newLogs.unshift(`📉 투자 손실 ${returnAmt}원 발생...`);
      }
    }

    if (action === "save") {
      newSavings += MONTHLY_ALLOWANCE;
      newMoney -= MONTHLY_ALLOWANCE;
      newLogs.unshift(`🏦 이번 달 용돈 ${MONTHLY_ALLOWANCE}원을 모두 저축했어요.`);
    } else if (action === "invest") {
      newInvestments += MONTHLY_ALLOWANCE;
      newMoney -= MONTHLY_ALLOWANCE;
      newLogs.unshift(`📊 이번 달 용돈 ${MONTHLY_ALLOWANCE}원을 주식에 투자했어요.`);
    } else if (action === "spend") {
      newMoney -= MONTHLY_ALLOWANCE;
      newHappiness = Math.min(100, newHappiness + 15);
      newLogs.unshift(`🛍️ 맛있는 간식을 사먹었어요! 행복도 +15`);
    }

    setMoney(newMoney);
    setSavings(newSavings);
    setInvestments(newInvestments);
    setHappiness(newHappiness);
    setLogs(newLogs.slice(0, 5)); // Keep only recent 5 logs

    if (month >= 12) {
      setIsGameOver(true);
    } else {
      setMonth(month + 1);
    }
  };

  const restartGame = () => {
    setMonth(1);
    setMoney(0);
    setSavings(0);
    setInvestments(0);
    setHappiness(50);
    setLogs([]);
    setIsGameOver(false);
  };

  return (
    <div className="p-4 md:p-8 space-y-6 max-w-4xl mx-auto animate-in fade-in duration-500">
      <header className="mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-primary flex items-center gap-3">
            <Gamepad2 className="w-8 h-8" />
            인생 시뮬레이션
          </h1>
          <p className="text-muted-foreground mt-2">12개월 동안 현명한 선택을 해보세요!</p>
        </div>
        <div className="bg-card px-4 py-2 rounded-xl border border-border shadow-sm">
          <span className="text-xl font-bold text-primary">{month}</span>
          <span className="text-muted-foreground"> / 12 개월</span>
        </div>
      </header>

      {isGameOver ? (
        <Card className="bg-gradient-to-b from-primary/20 to-transparent border-primary shadow-xl">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl text-primary mb-2">🎉 시뮬레이션 종료!</CardTitle>
            <CardDescription className="text-lg">1년 동안의 경제 생활 결과입니다.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div className="p-4 bg-card rounded-xl">
                <p className="text-sm text-muted-foreground">최종 자산</p>
                <p className="text-2xl font-bold">{money + savings + investments}원</p>
              </div>
              <div className="p-4 bg-card rounded-xl">
                <p className="text-sm text-muted-foreground">저축액</p>
                <p className="text-2xl font-bold text-blue-400">{savings}원</p>
              </div>
              <div className="p-4 bg-card rounded-xl">
                <p className="text-sm text-muted-foreground">투자액</p>
                <p className="text-2xl font-bold text-green-400">{investments}원</p>
              </div>
              <div className="p-4 bg-card rounded-xl">
                <p className="text-sm text-muted-foreground">행복도</p>
                <p className="text-2xl font-bold text-red-400">{happiness}%</p>
              </div>
            </div>
            <div className="flex justify-center mt-6">
              <Button size="lg" onClick={restartGame} className="w-full md:w-auto text-lg px-8">
                다시 시작하기
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-8 space-y-6">
            {/* Status Cards */}
            <div className="grid grid-cols-2 gap-4">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-2">
                    <Wallet className="w-5 h-5 text-primary" />
                    <h3 className="font-medium text-muted-foreground">보유 현금</h3>
                  </div>
                  <p className="text-3xl font-bold">{money}원</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-2">
                    <Heart className="w-5 h-5 text-red-400" />
                    <h3 className="font-medium text-muted-foreground">행복도</h3>
                  </div>
                  <div className="flex items-center gap-4">
                    <p className="text-3xl font-bold w-16">{happiness}%</p>
                    <Progress value={happiness} className="h-3 flex-1 bg-card border [&>div]:bg-red-400" />
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-2">
                    <Coins className="w-5 h-5 text-blue-400" />
                    <h3 className="font-medium text-muted-foreground">은행 저축</h3>
                  </div>
                  <p className="text-2xl font-bold text-blue-400">{savings}원</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-2">
                    <TrendingUp className="w-5 h-5 text-green-400" />
                    <h3 className="font-medium text-muted-foreground">주식 투자</h3>
                  </div>
                  <p className="text-2xl font-bold text-green-400">{investments}원</p>
                </CardContent>
              </Card>
            </div>

            {/* Actions */}
            <Card className="border-primary/50 shadow-lg shadow-primary/5">
              <CardHeader>
                <CardTitle>이번 달 용돈 {MONTHLY_ALLOWANCE}원 도착! 💸</CardTitle>
                <CardDescription>용돈을 어떻게 사용할까요? 하나의 행동을 선택해주세요.</CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button 
                  variant="outline" 
                  className="h-24 flex flex-col gap-2 hover:border-blue-400 hover:bg-blue-400/10 text-lg"
                  onClick={() => nextMonth("save")}
                >
                  <Coins className="w-8 h-8 text-blue-400" />
                  저축 (안전제일)
                </Button>
                <Button 
                  variant="outline" 
                  className="h-24 flex flex-col gap-2 hover:border-green-400 hover:bg-green-400/10 text-lg"
                  onClick={() => nextMonth("invest")}
                >
                  <TrendingUp className="w-8 h-8 text-green-400" />
                  투자 (위험감수)
                </Button>
                <Button 
                  variant="outline" 
                  className="h-24 flex flex-col gap-2 hover:border-red-400 hover:bg-red-400/10 text-lg"
                  onClick={() => nextMonth("spend")}
                >
                  <ShoppingBag className="w-8 h-8 text-red-400" />
                  소비 (행복도 증가)
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="md:col-span-4">
            <Card className="h-full bg-card/50">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  📜 최근 소식
                </CardTitle>
              </CardHeader>
              <CardContent>
                {logs.length === 0 ? (
                  <p className="text-muted-foreground text-center py-8">아직 기록이 없습니다.</p>
                ) : (
                  <ul className="space-y-4">
                    {logs.map((log, index) => (
                      <li key={index} className="text-sm bg-background p-3 rounded-lg border animate-in slide-in-from-top-2">
                        {log}
                      </li>
                    ))}
                  </ul>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}
