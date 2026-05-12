"use client";

import { useState, useMemo } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { Calculator as CalcIcon, TrendingUp, Sparkles } from "lucide-react";

export default function CalculatorPage() {
  const [principal, setPrincipal] = useState(10000);
  const [rate, setRate] = useState(5);
  const [years, setYears] = useState(10);

  const data = useMemo(() => {
    let result = [];
    for (let i = 0; i <= years; i++) {
      const simpleInterest = principal * (1 + (rate / 100) * i);
      const compoundInterest = principal * Math.pow(1 + rate / 100, i);
      result.push({
        year: `${i}년`,
        단리: Math.floor(simpleInterest),
        복리: Math.floor(compoundInterest),
      });
    }
    return result;
  }, [principal, rate, years]);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("ko-KR").format(value) + "원";
  };

  const finalSimple = data[data.length - 1].단리;
  const finalCompound = data[data.length - 1].복리;
  const diff = finalCompound - finalSimple;

  return (
    <div className="p-4 md:p-8 space-y-6 max-w-5xl mx-auto animate-in fade-in duration-500">
      <header className="mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-primary flex items-center gap-3">
            <CalcIcon className="w-8 h-8" />
            복리 계산기
          </h1>
          <p className="text-muted-foreground mt-2">시간이 마법을 부르는 복리의 힘을 눈으로 확인하세요!</p>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-4 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>조건 설정</CardTitle>
            </CardHeader>
            <CardContent className="space-y-8">
              <div className="space-y-4">
                <div className="flex justify-between">
                  <label className="font-medium">원금 (처음 저축할 돈)</label>
                  <span className="text-primary font-bold">{formatCurrency(principal)}</span>
                </div>
                <Slider 
                  value={[principal]} 
                  onValueChange={(val) => setPrincipal(val[0])} 
                  max={1000000} 
                  step={10000} 
                  className="[&_[role=slider]]:border-primary [&_[role=slider]]:bg-primary"
                />
              </div>

              <div className="space-y-4">
                <div className="flex justify-between">
                  <label className="font-medium">이자율 (1년마다 붙는 이자)</label>
                  <span className="text-primary font-bold">{rate}%</span>
                </div>
                <Slider 
                  value={[rate]} 
                  onValueChange={(val) => setRate(val[0])} 
                  max={20} 
                  step={1} 
                  className="[&_[role=slider]]:border-primary [&_[role=slider]]:bg-primary"
                />
              </div>

              <div className="space-y-4">
                <div className="flex justify-between">
                  <label className="font-medium">기간 (저축하는 기간)</label>
                  <span className="text-primary font-bold">{years}년</span>
                </div>
                <Slider 
                  value={[years]} 
                  onValueChange={(val) => setYears(val[0])} 
                  max={30} 
                  step={1} 
                  className="[&_[role=slider]]:border-primary [&_[role=slider]]:bg-primary"
                />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-primary/10 border-primary/30">
            <CardContent className="pt-6 space-y-4">
              <div className="flex items-center gap-2">
                <Sparkles className="text-primary w-5 h-5" />
                <h3 className="font-bold text-lg">복리의 마법 결과</h3>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">단리로 모으면</span>
                  <span className="font-medium">{formatCurrency(finalSimple)}</span>
                </div>
                <div className="flex justify-between items-center text-sm border-b pb-2">
                  <span className="text-muted-foreground">복리로 모으면</span>
                  <span className="font-medium text-primary text-lg">{formatCurrency(finalCompound)}</span>
                </div>
                <div className="flex justify-between items-center pt-2">
                  <span className="font-bold">차이</span>
                  <span className="font-bold text-green-400">+{formatCurrency(diff)}!</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-8">
          <Card className="h-full min-h-[400px]">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                자산 성장 그래프
              </CardTitle>
              <CardDescription>단리(파란색)와 복리(금색)의 차이가 시간이 갈수록 벌어지는 것을 보세요.</CardDescription>
            </CardHeader>
            <CardContent className="h-[300px] md:h-[400px] w-full pb-4">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="year" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis 
                    stroke="#888888" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false} 
                    tickFormatter={(value) => `${value / 10000}만`}
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: 'none', borderRadius: '8px', color: '#fff' }}
                    itemStyle={{ color: '#fff' }}
                    formatter={(value: any) => [formatCurrency(Number(value)), ""]}
                  />
                  <Legend wrapperStyle={{ paddingTop: '20px' }} />
                  <Line type="monotone" dataKey="단리" stroke="#3b82f6" strokeWidth={3} dot={false} />
                  <Line type="monotone" dataKey="복리" stroke="#fbbf24" strokeWidth={3} dot={false} activeDot={{ r: 8 }} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
