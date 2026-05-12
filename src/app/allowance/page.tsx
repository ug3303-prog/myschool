"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, Legend } from "recharts";
import { Wallet, Plus, ArrowUpCircle, ArrowDownCircle, Trash2 } from "lucide-react";

type Transaction = {
  id: string;
  type: "income" | "expense";
  amount: number;
  category: string;
  description: string;
  date: string;
};

const CATEGORIES = ["간식", "학용품", "장난감/게임", "교통비", "기타"];
const COLORS = ["#fbbf24", "#3b82f6", "#10b981", "#f43f5e", "#8b5cf6"];

export default function AllowancePage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [mounted, setMounted] = useState(false);

  const [type, setType] = useState<"income" | "expense">("expense");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [description, setDescription] = useState("");

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem("allowance-data");
    if (saved) {
      try {
        setTransactions(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    } else {
      // Dummy data
      setTransactions([
        { id: "1", type: "income", amount: 10000, category: "용돈", description: "이번 달 용돈", date: new Date().toISOString() },
        { id: "2", type: "expense", amount: 2500, category: "간식", description: "아이스크림", date: new Date().toISOString() },
      ]);
    }
  }, []);

  useEffect(() => {
    if (mounted) {
      localStorage.setItem("allowance-data", JSON.stringify(transactions));
    }
  }, [transactions, mounted]);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || isNaN(Number(amount)) || Number(amount) <= 0) return;
    
    const newTx: Transaction = {
      id: Date.now().toString(),
      type,
      amount: Number(amount),
      category: type === "income" ? "용돈/수입" : category,
      description: description || (type === "income" ? "용돈" : "지출"),
      date: new Date().toISOString(),
    };
    
    setTransactions([newTx, ...transactions]);
    setAmount("");
    setDescription("");
  };

  const handleDelete = (id: string) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  const totalIncome = transactions.filter(t => t.type === "income").reduce((acc, curr) => acc + curr.amount, 0);
  const totalExpense = transactions.filter(t => t.type === "expense").reduce((acc, curr) => acc + curr.amount, 0);
  const balance = totalIncome - totalExpense;

  const expensesByCategory = CATEGORIES.map(cat => ({
    name: cat,
    value: transactions.filter(t => t.type === "expense" && t.category === cat).reduce((acc, curr) => acc + curr.amount, 0)
  })).filter(item => item.value > 0);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("ko-KR").format(value) + "원";
  };

  if (!mounted) return null;

  return (
    <div className="p-4 md:p-8 space-y-6 max-w-5xl mx-auto animate-in fade-in duration-500">
      <header className="mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-primary flex items-center gap-3">
            <Wallet className="w-8 h-8" />
            용돈 기입장
          </h1>
          <p className="text-muted-foreground mt-2">나의 수입과 지출을 꼼꼼하게 기록해봐요.</p>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-4 space-y-6">
          <Card className="bg-gradient-to-br from-primary/20 via-transparent to-transparent border-primary/30 relative overflow-hidden">
             <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-primary/20 rounded-full blur-xl" />
             <CardContent className="pt-6">
               <p className="text-sm font-medium text-muted-foreground mb-1">현재 잔액</p>
               <p className="text-4xl font-bold text-primary mb-4">{formatCurrency(balance)}</p>
               <div className="flex gap-4 text-sm">
                 <div className="flex items-center gap-1 text-green-400">
                   <ArrowUpCircle className="w-4 h-4" />
                   <span>수입 {formatCurrency(totalIncome)}</span>
                 </div>
                 <div className="flex items-center gap-1 text-red-400">
                   <ArrowDownCircle className="w-4 h-4" />
                   <span>지출 {formatCurrency(totalExpense)}</span>
                 </div>
               </div>
             </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>내역 추가</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleAdd} className="space-y-4">
                <div className="grid grid-cols-2 gap-2 p-1 bg-muted rounded-lg">
                  <button
                    type="button"
                    onClick={() => setType("income")}
                    className={`py-2 text-sm font-medium rounded-md transition-colors ${type === "income" ? "bg-background shadow text-green-400" : "text-muted-foreground"}`}
                  >
                    수입
                  </button>
                  <button
                    type="button"
                    onClick={() => setType("expense")}
                    className={`py-2 text-sm font-medium rounded-md transition-colors ${type === "expense" ? "bg-background shadow text-red-400" : "text-muted-foreground"}`}
                  >
                    지출
                  </button>
                </div>

                <div className="space-y-2">
                  <Label>금액 (원)</Label>
                  <Input 
                    type="number" 
                    placeholder="예: 5000" 
                    value={amount} 
                    onChange={e => setAmount(e.target.value)}
                    className="text-lg"
                  />
                </div>

                {type === "expense" && (
                  <div className="space-y-2">
                    <Label>카테고리</Label>
                    <select 
                      className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                      value={category}
                      onChange={e => setCategory(e.target.value)}
                    >
                      {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                    </select>
                  </div>
                )}

                <div className="space-y-2">
                  <Label>내용</Label>
                  <Input 
                    placeholder="어디에 썼나요?" 
                    value={description} 
                    onChange={e => setDescription(e.target.value)}
                  />
                </div>

                <Button type="submit" className="w-full h-12 text-lg">
                  <Plus className="w-5 h-5 mr-1" />
                  기록하기
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-8 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>어디에 돈을 가장 많이 썼을까요?</CardTitle>
            </CardHeader>
            <CardContent className="h-[250px]">
              {expensesByCategory.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={expensesByCategory}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {expensesByCategory.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <RechartsTooltip 
                      formatter={(value: any) => formatCurrency(Number(value))}
                      contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: 'none', borderRadius: '8px', color: '#fff' }}
                    />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                  지출 내역이 없습니다.
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>최근 내역</CardTitle>
            </CardHeader>
            <CardContent>
              {transactions.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">기록이 없습니다.</div>
              ) : (
                <div className="space-y-3">
                  {transactions.map(t => (
                    <div key={t.id} className="flex items-center justify-between p-3 rounded-lg border bg-card hover:bg-accent/5 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${t.type === 'income' ? 'bg-green-400/20 text-green-400' : 'bg-red-400/20 text-red-400'}`}>
                          {t.type === 'income' ? <ArrowUpCircle className="w-5 h-5" /> : <ArrowDownCircle className="w-5 h-5" />}
                        </div>
                        <div>
                          <p className="font-medium">{t.description}</p>
                          <p className="text-xs text-muted-foreground">{t.category} • {new Date(t.date).toLocaleDateString()}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={`font-bold ${t.type === 'income' ? 'text-green-400' : 'text-red-400'}`}>
                          {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}
                        </span>
                        <button onClick={() => handleDelete(t.id)} className="text-muted-foreground hover:text-destructive p-1 rounded">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
