import { prisma } from "@/lib/prisma";
import { ModuleList } from "./module-list";

export const dynamic = "force-dynamic";

export default async function LearnPage() {
  const modules = await prisma.module.findMany({
    orderBy: { sortOrder: "asc" },
    include: {
      lessons: {
        orderBy: { sortOrder: "asc" },
        select: { id: true },
      },
    },
  });

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">학습하기</h1>
        <p className="text-muted-foreground mt-2">
          단계별로 웹 개발의 전체 그림을 배워보세요
        </p>
      </div>
      <ModuleList
        modules={modules.map((m) => ({
          id: m.id,
          title: m.title,
          description: m.description,
          icon: m.icon,
          color: m.color,
          sortOrder: m.sortOrder,
          totalLessons: m.totalLessons,
        }))}
      />
    </div>
  );
}
