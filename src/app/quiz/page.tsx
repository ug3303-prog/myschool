"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BrainCircuit, CheckCircle2, XCircle, Trophy, RefreshCw } from "lucide-react";
import { Progress } from "@/components/ui/progress";

const QUIZ_DATA = [
  {
    question: "돈을 쓰지 않고 모아두는 것을 무엇이라고 할까요?",
    options: ["소비", "저축", "투자", "기부"],
    answer: 1, // index 1 (저축)
  },
  {
    question: "물건의 가격이 계속해서 오르는 현상을 뜻하는 단어는?",
    options: ["인플레이션", "디플레이션", "이자", "세금"],
    answer: 0,
  },
  {
    question: "이자에 이자가 또 붙어서 시간이 지날수록 돈이 눈덩이처럼 커지는 것은?",
    options: ["단리", "세금", "복리", "주식"],
    answer: 2,
  },
  {
    question: "회사의 주인이 되는 증서로, 회사가 돈을 잘 벌면 가치가 올라가는 것은?",
    options: ["예금", "주식", "영수증", "지폐"],
    answer: 1,
  },
  {
    question: "우리가 원하는 물건을 사거나 서비스를 이용하기 위해 돈을 쓰는 것을 무엇이라고 할까요?",
    options: ["저축", "투자", "세금", "소비"],
    answer: 3,
  },
];

export default function QuizPage() {
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);

  const handleSelect = (index: number) => {
    if (showResult) return;
    
    setSelectedOption(index);
    setShowResult(true);

    const isCorrect = index === QUIZ_DATA[currentQ].answer;
    if (isCorrect) {
      setScore(prev => prev + 1);
    }

    setTimeout(() => {
      if (currentQ < QUIZ_DATA.length - 1) {
        setCurrentQ(prev => prev + 1);
        setSelectedOption(null);
        setShowResult(false);
      } else {
        setIsFinished(true);
      }
    }, 1500);
  };

  const restartQuiz = () => {
    setCurrentQ(0);
    setScore(0);
    setIsFinished(false);
    setSelectedOption(null);
    setShowResult(false);
  };

  const progress = ((currentQ + 1) / QUIZ_DATA.length) * 100;

  return (
    <div className="p-4 md:p-8 space-y-6 max-w-3xl mx-auto animate-in fade-in duration-500">
      <header className="mb-8 text-center md:text-left">
        <h1 className="text-3xl md:text-4xl font-bold text-primary flex items-center justify-center md:justify-start gap-3">
          <BrainCircuit className="w-8 h-8" />
          경제 퀴즈
        </h1>
        <p className="text-muted-foreground mt-2">지금까지 배운 경제 지식을 퀴즈로 확인해볼까요?</p>
      </header>

      {isFinished ? (
        <Card className="border-primary/50 shadow-xl shadow-primary/10 bg-gradient-to-b from-primary/10 to-transparent">
          <CardHeader className="text-center pt-8">
            <Trophy className="w-20 h-20 text-primary mx-auto mb-4 animate-bounce" />
            <CardTitle className="text-4xl font-bold text-foreground">퀴즈 완료!</CardTitle>
          </CardHeader>
          <CardContent className="text-center pb-10 space-y-6">
            <p className="text-2xl">
              총 {QUIZ_DATA.length}문제 중 <span className="text-4xl font-bold text-primary mx-2">{score}</span>문제를 맞혔어요!
            </p>
            {score === QUIZ_DATA.length ? (
              <p className="text-xl text-green-400 font-bold">완벽해요! 경제 박사님이시네요! 🎓</p>
            ) : score >= 3 ? (
              <p className="text-xl text-blue-400 font-bold">참 잘했어요! 조금만 더 공부하면 완벽하겠어요! 👍</p>
            ) : (
              <p className="text-xl text-muted-foreground font-bold">단어장을 보고 다시 한번 도전해볼까요? 💪</p>
            )}
            
            <Button size="lg" onClick={restartQuiz} className="mt-8 text-lg px-8 py-6 h-auto rounded-full shadow-[0_0_20px_rgba(251,191,36,0.3)]">
              <RefreshCw className="w-5 h-5 mr-2" /> 다시 도전하기
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6">
          <div className="flex items-center justify-between text-sm font-medium mb-2">
            <span>문제 {currentQ + 1} / {QUIZ_DATA.length}</span>
            <span className="text-primary">현재 점수: {score}점</span>
          </div>
          <Progress value={progress} className="h-3 [&>div]:bg-primary bg-card border" />

          <Card className="border-border/50 shadow-lg mt-8 bg-card/80 backdrop-blur">
            <CardHeader className="pb-8 pt-8">
              <CardTitle className="text-2xl md:text-3xl leading-relaxed text-center">
                Q. {QUIZ_DATA[currentQ].question}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {QUIZ_DATA[currentQ].options.map((opt, idx) => {
                  let btnState = "default";
                  if (showResult) {
                    if (idx === QUIZ_DATA[currentQ].answer) {
                      btnState = "correct";
                    } else if (idx === selectedOption) {
                      btnState = "wrong";
                    }
                  }

                  return (
                    <Button
                      key={idx}
                      variant="outline"
                      className={`h-20 text-xl font-medium justify-between px-6 transition-all duration-300 ${
                        btnState === "correct" 
                          ? "bg-green-500/20 border-green-500 text-green-400 shadow-[0_0_15px_rgba(34,197,94,0.3)]" 
                          : btnState === "wrong"
                          ? "bg-red-500/20 border-red-500 text-red-400"
                          : selectedOption === idx
                          ? "border-primary bg-primary/10"
                          : "hover:border-primary/50 hover:bg-primary/5"
                      }`}
                      onClick={() => handleSelect(idx)}
                      disabled={showResult}
                    >
                      <span>{opt}</span>
                      {btnState === "correct" && <CheckCircle2 className="w-6 h-6 text-green-500" />}
                      {btnState === "wrong" && <XCircle className="w-6 h-6 text-red-500" />}
                    </Button>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
