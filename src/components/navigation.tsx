"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Gamepad2, Calculator, Wallet, BookOpen, BrainCircuit } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { name: "홈", path: "/", icon: Home },
  { name: "시뮬레이션", path: "/simulation", icon: Gamepad2 },
  { name: "계산기", path: "/calculator", icon: Calculator },
  { name: "용돈기입장", path: "/allowance", icon: Wallet },
  { name: "단어장", path: "/vocabulary", icon: BookOpen },
  { name: "퀴즈", path: "/quiz", icon: BrainCircuit },
];

export function Navigation() {
  const pathname = usePathname();

  return (
    <>
      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-card/90 backdrop-blur-md border-t border-border z-50 pb-safe">
        <ul className="flex items-center justify-around p-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.path;
            return (
              <li key={item.path} className="flex-1">
                <Link
                  href={item.path}
                  className={cn(
                    "flex flex-col items-center justify-center p-2 rounded-xl transition-all duration-300",
                    isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <Icon className={cn("w-6 h-6 mb-1 transition-all duration-300", isActive && "scale-110 drop-shadow-[0_0_10px_var(--color-primary)]")} />
                  <span className="text-[10px] font-medium">{item.name}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Desktop Side Navigation */}
      <nav className="hidden md:flex flex-col w-64 bg-card/50 backdrop-blur-md border-r border-border min-h-screen sticky top-0 p-4 shadow-2xl">
        <div className="mb-8 p-4 text-center">
          <h1 className="text-3xl font-bold text-primary drop-shadow-[0_0_15px_rgba(251,191,36,0.4)]">
            💰 금융 탐험대
          </h1>
          <p className="text-xs text-muted-foreground mt-2">초등학생을 위한 경제 게임</p>
        </div>
        <ul className="space-y-3 flex-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.path;
            return (
              <li key={item.path}>
                <Link
                  href={item.path}
                  className={cn(
                    "flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300 group",
                    isActive 
                      ? "bg-primary/10 text-primary border border-primary/30 shadow-[inset_0_0_20px_rgba(251,191,36,0.1)]" 
                      : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground border border-transparent"
                  )}
                >
                  <Icon className={cn("w-6 h-6 transition-transform duration-300 group-hover:scale-110", isActive && "drop-shadow-[0_0_10px_var(--color-primary)]")} />
                  <span className="text-lg font-medium">{item.name}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
