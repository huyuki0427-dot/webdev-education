"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  CheckCircle2,
  Code2,
  Building2,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";

interface HotspotData {
  id: string;
  elementId: string;
  term: string;
  termEn: string;
  description: string;
  codeExample: string | null;
  analogy: Record<string, string> | null;
}

interface LessonContentProps {
  lessonId: string;
  moduleId: number;
  moduleTitle: string;
  moduleColor: string;
  title: string;
  subtitle: string | null;
  description: string;
  hasMockup: boolean;
  mockupType: string | null;
  sections: Array<{ title: string; body: string }>;
  hotspots: HotspotData[];
  isCompleted: boolean;
  isLoggedIn: boolean;
  userIndustry: string | null;
}

function SearchPortalMockup({
  hotspots,
  onClickHotspot,
  activeHotspot,
}: {
  hotspots: HotspotData[];
  onClickHotspot: (h: HotspotData) => void;
  activeHotspot: string | null;
}) {
  const getHotspot = (elementId: string) =>
    hotspots.find((h) => h.elementId === elementId);

  function HotspotArea({
    elementId,
    children,
    className,
  }: {
    elementId: string;
    children: React.ReactNode;
    className?: string;
  }) {
    const hotspot = getHotspot(elementId);
    if (!hotspot) return <div className={className}>{children}</div>;

    return (
      <div
        className={`cursor-pointer rounded-lg border-2 transition-all ${
          activeHotspot === elementId
            ? "border-primary bg-primary/5 shadow-md"
            : "border-transparent hover:border-primary/30"
        } ${className || ""}`}
        onClick={() => onClickHotspot(hotspot)}
      >
        {children}
      </div>
    );
  }

  return (
    <div className="rounded-xl border bg-card overflow-hidden">
      {/* URL Bar */}
      <HotspotArea elementId="url-bar" className="border-b p-3 bg-muted/50">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-400" />
            <div className="w-3 h-3 rounded-full bg-yellow-400" />
            <div className="w-3 h-3 rounded-full bg-green-400" />
          </div>
          <div className="flex-1 bg-background rounded px-3 py-1.5 text-sm text-muted-foreground">
            https://search.example.com/search
          </div>
        </div>
      </HotspotArea>

      <div className="p-6 space-y-4">
        {/* Header with login */}
        <div className="flex justify-between items-center">
          <span className="font-bold text-lg">SearchPortal</span>
          <HotspotArea elementId="login-link">
            <span className="text-sm text-primary hover:underline px-2 py-1">
              로그인
            </span>
          </HotspotArea>
        </div>

        {/* Search area */}
        <div className="flex gap-2">
          <HotspotArea elementId="search-input" className="flex-1">
            <div className="border rounded-lg px-4 py-3 text-sm text-muted-foreground bg-background">
              검색어를 입력하세요...
            </div>
          </HotspotArea>
          <HotspotArea elementId="search-button">
            <div className="bg-primary text-primary-foreground rounded-lg px-6 py-3 text-sm font-medium">
              검색
            </div>
          </HotspotArea>
        </div>

        {/* Results */}
        <HotspotArea elementId="search-results" className="p-2">
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="space-y-1">
                <div className="h-4 bg-primary/20 rounded w-2/3" />
                <div className="h-3 bg-muted rounded w-full" />
                <div className="h-3 bg-muted rounded w-4/5" />
              </div>
            ))}
          </div>
        </HotspotArea>
      </div>
    </div>
  );
}

export function LessonContent({
  lessonId,
  moduleId,
  moduleTitle,
  moduleColor,
  title,
  subtitle,
  description,
  hasMockup,
  mockupType,
  sections,
  hotspots,
  isCompleted: initialCompleted,
  isLoggedIn,
  userIndustry,
}: LessonContentProps) {
  const router = useRouter();
  const [activeHotspot, setActiveHotspot] = useState<HotspotData | null>(null);
  const [completed, setCompleted] = useState(initialCompleted);
  const [completing, setCompleting] = useState(false);

  async function handleComplete() {
    if (!isLoggedIn || completed) return;
    setCompleting(true);

    try {
      const res = await fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lessonId }),
      });

      if (res.ok) {
        setCompleted(true);
        router.refresh();
      }
    } finally {
      setCompleting(false);
    }
  }

  return (
    <div>
      <Link href={`/learn/${moduleId}`}>
        <Button variant="ghost" size="sm" className="mb-4 gap-1">
          <ArrowLeft className="h-4 w-4" />
          {moduleTitle}
        </Button>
      </Link>

      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold">{title}</h1>
        {subtitle && (
          <p className="text-lg text-muted-foreground mt-1">{subtitle}</p>
        )}
        <p className="text-muted-foreground mt-2">{description}</p>
      </div>

      <div
        className={`grid gap-8 ${
          hasMockup ? "lg:grid-cols-2" : "max-w-3xl"
        }`}
      >
        {/* Mockup */}
        {hasMockup && mockupType === "search_portal" && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold">
              모형을 클릭해 보세요
            </h2>
            <SearchPortalMockup
              hotspots={hotspots}
              onClickHotspot={setActiveHotspot}
              activeHotspot={activeHotspot?.elementId || null}
            />

            {/* Hotspot detail */}
            <AnimatePresence mode="wait">
              {activeHotspot && (
                <motion.div
                  key={activeHotspot.elementId}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <Card className="border-primary/30">
                    <CardHeader className="pb-3">
                      <div className="flex items-center gap-2">
                        <Badge style={{ backgroundColor: moduleColor, color: "white" }}>
                          {activeHotspot.term}
                        </Badge>
                        <span className="text-sm text-muted-foreground">
                          {activeHotspot.termEn}
                        </span>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-sm leading-relaxed">
                        {activeHotspot.description}
                      </p>

                      {activeHotspot.codeExample && (
                        <div>
                          <div className="flex items-center gap-1 text-xs text-muted-foreground mb-1">
                            <Code2 className="h-3 w-3" />
                            코드 예시
                          </div>
                          <pre className="rounded-lg bg-muted p-3 text-xs overflow-x-auto">
                            <code>{activeHotspot.codeExample}</code>
                          </pre>
                        </div>
                      )}

                      {activeHotspot.analogy && (
                        <div>
                          <div className="flex items-center gap-1 text-xs text-muted-foreground mb-2">
                            <Building2 className="h-3 w-3" />
                            업종별 비유
                          </div>
                          <Tabs
                            defaultValue={
                              userIndustry && activeHotspot.analogy[userIndustry]
                                ? userIndustry
                                : Object.keys(activeHotspot.analogy)[0]
                            }
                          >
                            <TabsList className="h-8">
                              {Object.keys(activeHotspot.analogy).map(
                                (industry) => (
                                  <TabsTrigger
                                    key={industry}
                                    value={industry}
                                    className="text-xs px-3 h-7"
                                  >
                                    {industry}
                                  </TabsTrigger>
                                )
                              )}
                            </TabsList>
                            {Object.entries(activeHotspot.analogy).map(
                              ([industry, desc]) => (
                                <TabsContent
                                  key={industry}
                                  value={industry}
                                  className="mt-2"
                                >
                                  <p className="text-sm bg-muted/50 rounded-lg p-3">
                                    {desc}
                                  </p>
                                </TabsContent>
                              )
                            )}
                          </Tabs>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* Non-mockup placeholder */}
        {hasMockup && mockupType && mockupType !== "search_portal" && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold">인터랙티브 모형</h2>
            <Card className="p-8 text-center text-muted-foreground">
              <p>이 레슨의 인터랙티브 모형은 준비 중입니다.</p>
            </Card>
          </div>
        )}

        {/* Content sections */}
        <div className="space-y-6">
          <h2 className="text-lg font-semibold">학습 내용</h2>
          {sections.length > 0 ? (
            sections.map((section, i) => (
              <div key={i} className="space-y-2">
                <h3 className="font-medium text-base">{section.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {section.body}
                </p>
                {i < sections.length - 1 && <Separator className="mt-4" />}
              </div>
            ))
          ) : (
            <Card className="p-8 text-center text-muted-foreground">
              <p>이 레슨의 콘텐츠는 준비 중입니다.</p>
            </Card>
          )}

          {/* Complete button */}
          {isLoggedIn && (
            <div className="pt-4">
              <Button
                onClick={handleComplete}
                disabled={completed || completing}
                className="gap-2"
                variant={completed ? "outline" : "default"}
              >
                {completing && (
                  <Loader2 className="h-4 w-4 animate-spin" />
                )}
                {completed && <CheckCircle2 className="h-4 w-4" />}
                {completed ? "학습 완료!" : "학습 완료하기"}
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
