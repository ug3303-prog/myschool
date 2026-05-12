"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";
import { Progress } from "@/components/ui/progress";

const WORDS = [
  { term: "저축", definition: "돈을 쓰지 않고 은행 같은 곳에 모아두는 것. 미래에 필요할 때 쓰기 위해 모아요." },
  { term: "이자", definition: "돈을 빌려주거나 은행에 맡겼을 때, 그 대가로 받는 보너스 돈이에요." },
  { term: "투자", definition: "돈을 더 많이 벌기 위해 주식이나 부동산 등에 돈을 넣는 것. 하지만 잃을 수도 있어요!" },
  { term: "주식", definition: "회사의 주인이 되는 증서. 회사가 돈을 잘 벌면 주식의 가치도 올라가요." },
  { term: "인플레이션", definition: "물건의 가격이 계속해서 오르는 현상. 천원으로 살 수 있던 과자가 이천원이 되는 마법(?)이에요." },
  { term: "소비", definition: "우리가 원하는 물건을 사거나 서비스를 이용하기 위해 돈을 쓰는 것." },
  { term: "세금", definition: "나라를 운영하기 위해 국민들이 내는 돈. 도로를 만들거나 학교를 세우는 데 쓰여요." },
  { term: "복리", definition: "이자에 또 이자가 붙는 마법 같은 계산법. 시간이 지날수록 돈이 눈덩이처럼 커져요." },
];

export default function VocabularyPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const nextCard = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % WORDS.length);
    }, 150);
  };

  const prevCard = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + WORDS.length) % WORDS.length);
    }, 150);
  };

  const flipCard = () => {
    setIsFlipped(!isFlipped);
  };

  const progress = ((currentIndex + 1) / WORDS.length) * 100;

  return (
    <div className="p-4 md:p-8 space-y-8 max-w-4xl mx-auto animate-in fade-in duration-500">
      <header className="mb-6">
        <h1 className="text-3xl md:text-4xl font-bold text-primary flex items-center gap-3">
          <BookOpen className="w-8 h-8" />
          경제 단어장
        </h1>
        <p className="text-muted-foreground mt-2 text-lg">어려운 경제 용어를 쉽게 배워보세요. 카드를 클릭하면 뜻이 보입니다!</p>
      </header>

      <div className="flex flex-col items-center max-w-2xl mx-auto space-y-6">
        <div className="w-full flex items-center gap-4 text-sm font-medium text-muted-foreground">
          <span>{currentIndex + 1} / {WORDS.length}</span>
          <Progress value={progress} className="h-2 flex-1 [&>div]:bg-primary" />
        </div>

        {/* Flashcard 3D Container */}
        <div 
          className="w-full aspect-[4/3] md:aspect-[16/9] perspective-1000"
          onClick={flipCard}
        >
          <div 
            className={`w-full h-full relative transition-transform duration-500 transform-style-3d cursor-pointer ${
              isFlipped ? "rotate-y-180" : ""
            }`}
            style={{ transformStyle: 'preserve-3d', transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
          >
            {/* Front */}
            <Card className="absolute w-full h-full backface-hidden bg-gradient-to-br from-primary/20 to-secondary/20 border-primary/30 shadow-xl flex items-center justify-center p-8" style={{ backfaceVisibility: 'hidden' }}>
              <CardContent className="p-0 text-center space-y-4">
                <p className="text-5xl md:text-7xl font-bold text-foreground drop-shadow-md">{WORDS[currentIndex].term}</p>
                <p className="text-muted-foreground flex items-center justify-center gap-2 mt-8 animate-pulse">
                  <RotateCcw className="w-4 h-4" /> 클릭해서 뜻 확인하기
                </p>
              </CardContent>
            </Card>

            {/* Back */}
            <Card className="absolute w-full h-full backface-hidden bg-card border-primary/50 shadow-xl flex items-center justify-center p-8" style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}>
              <CardContent className="p-0 text-center">
                <p className="text-2xl md:text-4xl text-primary font-bold mb-6">{WORDS[currentIndex].term}</p>
                <p className="text-xl md:text-2xl leading-relaxed text-foreground">{WORDS[currentIndex].definition}</p>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="flex items-center justify-center gap-6 mt-8 w-full">
          <Button variant="outline" size="lg" onClick={prevCard} className="w-32 h-14 text-lg rounded-full">
            <ChevronLeft className="w-6 h-6 mr-1" /> 이전
          </Button>
          <Button variant="default" size="lg" onClick={nextCard} className="w-32 h-14 text-lg rounded-full bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_15px_rgba(251,191,36,0.3)]">
            다음 <ChevronRight className="w-6 h-6 ml-1" />
          </Button>
        </div>
      </div>
    </div>
  );
}
