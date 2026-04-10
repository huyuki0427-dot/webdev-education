import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { LessonContent } from "./lesson-content";

export const dynamic = "force-dynamic";

interface PageProps {
  params: { moduleId: string; lessonId: string };
}

export default async function LessonPage({ params }: PageProps) {
  const moduleId = parseInt(params.moduleId, 10);
  if (isNaN(moduleId)) notFound();

  const lesson = await prisma.lesson.findUnique({
    where: { id: params.lessonId },
    include: {
      hotspots: { orderBy: { sortOrder: "asc" } },
      module: { select: { title: true, color: true } },
    },
  });

  if (!lesson || lesson.moduleId !== moduleId) notFound();

  const content = lesson.content as {
    sections?: Array<{ title: string; body: string }>;
  };

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-8">
      <LessonContent
        lessonId={lesson.id}
        moduleId={moduleId}
        moduleTitle={lesson.module.title}
        moduleColor={lesson.module.color}
        title={lesson.title}
        subtitle={lesson.subtitle}
        description={lesson.description}
        hasMockup={lesson.hasMockup}
        mockupType={lesson.mockupType}
        sections={content.sections || []}
        hotspots={lesson.hotspots.map((h) => ({
          id: h.id,
          elementId: h.elementId,
          term: h.term,
          termEn: h.termEn,
          description: h.description,
          codeExample: h.codeExample,
          analogy: h.analogy as Record<string, string> | null,
        }))}
      />
    </div>
  );
}
