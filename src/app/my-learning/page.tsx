import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";

export const dynamic = "force-dynamic";
import {
  Globe,
  Layout,
  Database,
  Search,
  Server,
  Sparkles,
  BookOpen,
  Trophy,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const iconMap: Record<string, React.ElementType> = {
  globe: Globe,
  layout: Layout,
  database: Database,
  search: Search,
  server: Server,
  sparkles: Sparkles,
};

export default async function MyLearningPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/login");

  const modules = await prisma.module.findMany({
    orderBy: { sortOrder: "asc" },
    include: { lessons: { select: { id: true } } },
  });

  const progress = await prisma.userProgress.findMany({
    where: { userId: session.user.id, isCompleted: true },
    include: { lesson: { select: { moduleId: true } } },
  });

  const totalLessons = modules.reduce((sum, m) => sum + m.lessons.length, 0);
  const totalCompleted = progress.length;
  const overallPercent =
    totalLessons > 0 ? Math.round((totalCompleted / totalLessons) * 100) : 0;

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">내 학습</h1>
        <p className="text-muted-foreground mt-2">
          {session.user.name}님의 학습 현황
        </p>
      </div>

      {/* Overview */}
      <div className="grid sm:grid-cols-3 gap-4 mb-8">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">전체 진행률</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{overallPercent}%</div>
            <Progress value={overallPercent} className="h-2 mt-2" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">완료한 레슨</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <BookOpen className="h-6 w-6 text-primary" />
              <span className="text-3xl font-bold">{totalCompleted}</span>
              <span className="text-muted-foreground">/ {totalLessons}</span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">업종</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <Trophy className="h-6 w-6 text-amber-500" />
              <Badge variant="secondary" className="text-base">
                {session.user.industry || "미설정"}
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Module progress */}
      <h2 className="text-xl font-bold mb-4">모듈별 진행</h2>
      <div className="space-y-3">
        {modules.map((mod) => {
          const Icon = iconMap[mod.icon] || Globe;
          const modCompleted = progress.filter(
            (p) => p.lesson.moduleId === mod.id
          ).length;
          const modTotal = mod.lessons.length;
          const percent =
            modTotal > 0 ? Math.round((modCompleted / modTotal) * 100) : 0;

          return (
            <Link key={mod.id} href={`/learn/${mod.id}`}>
              <Card className="hover:shadow-md transition-shadow">
                <CardHeader className="py-4">
                  <div className="flex items-center gap-4">
                    <div
                      className="flex h-10 w-10 items-center justify-center rounded-lg shrink-0"
                      style={{ backgroundColor: `${mod.color}15` }}
                    >
                      <Icon
                        className="h-5 w-5"
                        style={{ color: mod.color }}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold">{mod.title}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <Progress value={percent} className="h-2 flex-1" />
                        <span className="text-xs text-muted-foreground shrink-0">
                          {modCompleted}/{modTotal}
                        </span>
                      </div>
                    </div>
                    {percent === 100 && (
                      <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300 shrink-0">
                        완료
                      </Badge>
                    )}
                  </div>
                </CardHeader>
              </Card>
            </Link>
          );
        })}
      </div>

      {totalCompleted === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground mb-4">
            아직 완료한 레슨이 없습니다. 지금 시작해보세요!
          </p>
          <Link href="/learn">
            <Button>학습 시작하기</Button>
          </Link>
        </div>
      )}
    </div>
  );
}
