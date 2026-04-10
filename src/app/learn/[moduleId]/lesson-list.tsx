"use client";

import Link from "next/link";
import {
  Globe,
  Layout,
  Database,
  Search,
  Server,
  Sparkles,
  CheckCircle2,
  Clock,
  ArrowLeft,
  Zap,
} from "lucide-react";
import { Card, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

const iconMap: Record<string, React.ElementType> = {
  globe: Globe,
  layout: Layout,
  database: Database,
  search: Search,
  server: Server,
  sparkles: Sparkles,
};

interface LessonData {
  id: string;
  title: string;
  subtitle: string | null;
  description: string;
  sortOrder: number;
  hasMockup: boolean;
  estimatedMinutes: number;
  isCompleted: boolean;
}

interface LessonListProps {
  moduleTitle: string;
  moduleDescription: string;
  moduleIcon: string;
  moduleColor: string;
  progressPercent: number;
  totalCompleted: number;
  totalLessons: number;
  lessons: LessonData[];
  moduleId: number;
}

export function LessonList({
  moduleTitle,
  moduleDescription,
  moduleIcon,
  moduleColor,
  progressPercent,
  totalCompleted,
  totalLessons,
  lessons,
  moduleId,
}: LessonListProps) {
  const Icon = iconMap[moduleIcon] || Globe;

  const firstIncomplete = lessons.find((l) => !l.isCompleted);

  return (
    <div>
      {/* Back + Header */}
      <Link href="/learn">
        <Button variant="ghost" size="sm" className="mb-4 gap-1">
          <ArrowLeft className="h-4 w-4" />
          모듈 목록
        </Button>
      </Link>

      <div className="mb-8 space-y-4">
        <div className="flex items-center gap-3">
          <div
            className="flex h-12 w-12 items-center justify-center rounded-lg"
            style={{ backgroundColor: `${moduleColor}15` }}
          >
            <Icon className="h-6 w-6" style={{ color: moduleColor }} />
          </div>
          <div>
            <h1 className="text-2xl font-bold">{moduleTitle}</h1>
            <p className="text-muted-foreground">{moduleDescription}</p>
          </div>
        </div>
        <div className="space-y-1">
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>
              {totalCompleted} / {totalLessons} 완료
            </span>
            <span>{progressPercent}%</span>
          </div>
          <Progress value={progressPercent} className="h-2" />
        </div>
      </div>

      {/* Lesson cards */}
      <div className="space-y-3">
        {lessons.map((lesson) => {
          const isCurrent = firstIncomplete?.id === lesson.id;

          return (
            <Link
              key={lesson.id}
              href={`/learn/${moduleId}/${lesson.id}`}
            >
              <Card
                className={`transition-all hover:shadow-md ${
                  isCurrent ? "ring-2 ring-primary" : ""
                }`}
              >
                <CardHeader className="py-4">
                  <div className="flex items-center gap-4">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold ${
                        lesson.isCompleted
                          ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300"
                          : isCurrent
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {lesson.isCompleted ? (
                        <CheckCircle2 className="h-5 w-5" />
                      ) : (
                        lesson.sortOrder
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-semibold">{lesson.title}</h3>
                        {lesson.hasMockup && (
                          <Badge
                            variant="secondary"
                            className="text-xs gap-1"
                          >
                            <Zap className="h-3 w-3" />
                            인터랙티브
                          </Badge>
                        )}
                      </div>
                      {lesson.subtitle && (
                        <p className="text-sm text-muted-foreground">
                          {lesson.subtitle}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground shrink-0">
                      <Clock className="h-3 w-3" />
                      {lesson.estimatedMinutes}분
                    </div>
                    {isCurrent && (
                      <Button size="sm" className="shrink-0">
                        이어서 학습
                      </Button>
                    )}
                  </div>
                </CardHeader>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
