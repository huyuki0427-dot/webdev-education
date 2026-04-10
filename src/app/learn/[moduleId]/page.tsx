import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { LessonList } from "./lesson-list";

export const dynamic = "force-dynamic";

interface PageProps {
  params: { moduleId: string };
}

export default async function ModulePage({ params }: PageProps) {
  const moduleId = parseInt(params.moduleId, 10);
  if (isNaN(moduleId)) notFound();

  const mod = await prisma.module.findUnique({
    where: { id: moduleId },
    include: {
      lessons: {
        orderBy: { sortOrder: "asc" },
      },
    },
  });

  if (!mod) notFound();

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-8">
      <LessonList
        moduleTitle={mod.title}
        moduleDescription={mod.description}
        moduleIcon={mod.icon}
        moduleColor={mod.color}
        totalLessons={mod.lessons.length}
        lessons={mod.lessons.map((l) => ({
          id: l.id,
          title: l.title,
          subtitle: l.subtitle,
          description: l.description,
          sortOrder: l.sortOrder,
          hasMockup: l.hasMockup,
          estimatedMinutes: l.estimatedMinutes,
        }))}
        moduleId={moduleId}
      />
    </div>
  );
}
