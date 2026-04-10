"use client";

import Link from "next/link";
import {
  Globe,
  Layout,
  Database,
  Search,
  Server,
  Sparkles,
  Lock,
  Clock,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const iconMap: Record<string, React.ElementType> = {
  globe: Globe,
  layout: Layout,
  database: Database,
  search: Search,
  server: Server,
  sparkles: Sparkles,
};

interface ModuleData {
  id: number;
  title: string;
  description: string;
  icon: string;
  color: string;
  sortOrder: number;
  totalLessons: number;
}

interface ModuleListProps {
  modules: ModuleData[];
  progressMap: Record<number, { completed: number; total: number }>;
  isLoggedIn: boolean;
}

export function ModuleList({ modules, progressMap, isLoggedIn }: ModuleListProps) {
  return (
    <div className="space-y-4">
      {modules.map((mod, index) => {
        const Icon = iconMap[mod.icon] || Globe;
        const progress = progressMap[mod.id];
        const prevProgress = index > 0 ? progressMap[modules[index - 1].id] : null;
        const isUnlocked =
          index === 0 ||
          !isLoggedIn ||
          (prevProgress && prevProgress.completed >= prevProgress.total);
        const progressPercent =
          progress && progress.total > 0
            ? Math.round((progress.completed / progress.total) * 100)
            : 0;

        const estimatedMinutes = mod.totalLessons * 12;

        const content = (
          <Card
            className={`transition-all ${
              isUnlocked
                ? "hover:shadow-md cursor-pointer"
                : "opacity-50 cursor-not-allowed"
            }`}
          >
            <CardHeader>
              <div className="flex items-start gap-4">
                <div className="flex flex-col items-center gap-2">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-full text-white font-bold text-lg"
                    style={{ backgroundColor: mod.color }}
                  >
                    {isUnlocked ? (
                      mod.sortOrder
                    ) : (
                      <Lock className="h-5 w-5" />
                    )}
                  </div>
                </div>
                <div className="flex-1 space-y-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <Icon className="h-5 w-5" style={{ color: mod.color }} />
                    <CardTitle className="text-lg">{mod.title}</CardTitle>
                  </div>
                  <CardDescription>{mod.description}</CardDescription>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span>{mod.totalLessons}개 레슨</span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />약 {estimatedMinutes}분
                    </span>
                  </div>
                  {isLoggedIn && progress && isUnlocked && (
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>진행률</span>
                        <span>{progressPercent}%</span>
                      </div>
                      <Progress value={progressPercent} className="h-2" />
                    </div>
                  )}
                  {!isUnlocked && (
                    <Badge variant="secondary" className="text-xs">
                      <Lock className="h-3 w-3 mr-1" />
                      이전 모듈을 완료하세요
                    </Badge>
                  )}
                </div>
              </div>
            </CardHeader>
          </Card>
        );

        if (isUnlocked) {
          return (
            <Link key={mod.id} href={`/learn/${mod.id}`}>
              {content}
            </Link>
          );
        }

        return <div key={mod.id}>{content}</div>;
      })}
    </div>
  );
}
