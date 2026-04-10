"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import { motion } from "framer-motion";
import {
  Globe,
  Layout,
  Database,
  Search,
  Server,
  Sparkles,
  MousePointerClick,
  Building2,
  Microscope,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";

const iconMap: Record<string, React.ElementType> = {
  globe: Globe,
  layout: Layout,
  database: Database,
  search: Search,
  server: Server,
  sparkles: Sparkles,
};

const modules = [
  { id: 1, title: "웹은 어떻게 동작할까?", description: "URL을 치면 일어나는 일, 프론트엔드와 백엔드의 차이를 배웁니다", icon: "globe", color: "#3B82F6", totalLessons: 5 },
  { id: 2, title: "화면 만들기 - 프론트엔드", description: "컴포넌트, React, Tailwind CSS로 웹 화면을 만드는 방법", icon: "layout", color: "#8B5CF6", totalLessons: 6 },
  { id: 3, title: "데이터 다루기 - 백엔드", description: "API, CRUD, 데이터베이스, 인증 시스템의 원리", icon: "database", color: "#14B8A6", totalLessons: 6 },
  { id: 4, title: "실전 웹앱 해부", description: "쿠팡, 노션, 배달의민족이 어떻게 만들어졌는지", icon: "search", color: "#F59E0B", totalLessons: 5 },
  { id: 5, title: "인프라와 배포", description: "Docker, 도메인, NAS 배포까지", icon: "server", color: "#F97316", totalLessons: 4 },
  { id: 6, title: "AI로 개발하기", description: "AI 코딩 도구 활용법과 프롬프트 엔지니어링", icon: "sparkles", color: "#EC4899", totalLessons: 4 },
];

function MiniDemo() {
  const [clicked, setClicked] = useState<string | null>(null);

  const explanations: Record<string, { term: string; desc: string }> = {
    input: { term: "프론트엔드", desc: "사용자가 보고 타이핑하는 부분 — HTML input 태그로 만들어져 있어요" },
    button: { term: "이벤트 핸들러", desc: "클릭하면 실행되는 코드 — onClick 이벤트가 검색 함수를 호출해요" },
    results: { term: "API 응답", desc: "서버에 요청을 보내고 받은 데이터를 화면에 표시하는 영역이에요" },
  };

  return (
    <div className="relative rounded-xl border bg-card p-6 shadow-sm max-w-md w-full">
      <div className="text-xs text-muted-foreground mb-3 flex items-center gap-1">
        <MousePointerClick className="h-3 w-3" />
        각 영역을 클릭해보세요
      </div>
      <div className="space-y-3">
        <div
          className={`rounded-lg border-2 p-3 cursor-pointer transition-all ${clicked === "input" ? "border-blue-500 bg-blue-50 dark:bg-blue-950" : "border-border hover:border-blue-300"}`}
          onClick={() => setClicked(clicked === "input" ? null : "input")}
        >
          <div className="bg-muted rounded px-3 py-2 text-sm text-muted-foreground">검색어를 입력하세요...</div>
        </div>
        <div
          className={`rounded-lg border-2 p-3 cursor-pointer transition-all ${clicked === "button" ? "border-green-500 bg-green-50 dark:bg-green-950" : "border-border hover:border-green-300"}`}
          onClick={() => setClicked(clicked === "button" ? null : "button")}
        >
          <div className="bg-primary text-primary-foreground rounded px-4 py-2 text-sm text-center font-medium">검색</div>
        </div>
        <div
          className={`rounded-lg border-2 p-3 cursor-pointer transition-all ${clicked === "results" ? "border-amber-500 bg-amber-50 dark:bg-amber-950" : "border-border hover:border-amber-300"}`}
          onClick={() => setClicked(clicked === "results" ? null : "results")}
        >
          <div className="space-y-1">
            <div className="h-3 bg-muted rounded w-3/4" />
            <div className="h-3 bg-muted rounded w-1/2" />
            <div className="h-3 bg-muted rounded w-2/3" />
          </div>
        </div>
      </div>
      {clicked && explanations[clicked] && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 rounded-lg bg-primary/5 border border-primary/20 p-4"
        >
          <Badge className="mb-2">{explanations[clicked].term}</Badge>
          <p className="text-sm text-muted-foreground">{explanations[clicked].desc}</p>
        </motion.div>
      )}
    </div>
  );
}

export default function LandingPage() {
  const { data: session } = useSession();

  return (
    <div className="mx-auto max-w-[1200px] px-4">
      {/* Hero */}
      <section className="py-16 md:py-24">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 space-y-6">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-bold tracking-tight"
            >
              웹 개발,{" "}
              <span className="text-primary">클릭하면서</span> 배우세요
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-lg text-muted-foreground max-w-lg"
            >
              실제 웹사이트 화면을 클릭하면 그 뒤에서 무슨 일이 일어나는지 보여드립니다
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Link href={session ? "/learn" : "/register"}>
                <Button size="lg" className="gap-2">
                  {session ? "학습 계속하기" : "무료로 시작하기"}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </motion.div>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="flex-1 flex justify-center"
          >
            <MiniDemo />
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 border-t">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">이렇게 배웁니다</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { icon: MousePointerClick, title: "클릭하며 배우기", desc: "실제 웹 화면을 모형으로 만들어 클릭하면 개발 개념이 보입니다", color: "text-blue-500" },
            { icon: Building2, title: "내 업종으로 이해하기", desc: "설비업, 요식업, 건설업 등 내 업종에 맞는 비유로 설명합니다", color: "text-green-500" },
            { icon: Microscope, title: "실전 웹앱 해부", desc: "쿠팡, 노션 같은 실제 서비스가 어떻게 만들어졌는지 들여다봅니다", color: "text-amber-500" },
          ].map((feature) => (
            <Card key={feature.title} className="text-center">
              <CardHeader>
                <feature.icon className={`h-10 w-10 mx-auto mb-2 ${feature.color}`} />
                <CardTitle className="text-lg">{feature.title}</CardTitle>
                <CardDescription>{feature.desc}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* Modules preview */}
      <section className="py-16 border-t">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-4">커리큘럼</h2>
        <p className="text-center text-muted-foreground mb-12">6개 모듈, 30개 레슨으로 웹 개발의 전체 그림을 배웁니다</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {modules.map((mod) => {
            const Icon = iconMap[mod.icon] || Globe;
            return (
              <Card key={mod.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div
                      className="flex h-10 w-10 items-center justify-center rounded-lg"
                      style={{ backgroundColor: `${mod.color}15` }}
                    >
                      <Icon className="h-5 w-5" style={{ color: mod.color }} />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-base">{mod.title}</CardTitle>
                      <CardDescription className="text-xs">{mod.totalLessons}개 레슨</CardDescription>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">{mod.description}</p>
                </CardHeader>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 text-center border-t">
        <h2 className="text-2xl md:text-3xl font-bold mb-4">지금 시작하세요</h2>
        <p className="text-muted-foreground mb-8">완전 무료</p>
        <Link href={session ? "/learn" : "/register"}>
          <Button size="lg" className="gap-2">
            {session ? "학습 계속하기" : "무료로 시작하기"}
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </section>
    </div>
  );
}
