import { prisma } from "@/lib/prisma";
import { GlossaryClient } from "./glossary-client";

export const dynamic = "force-dynamic";

export default async function GlossaryPage() {
  const terms = await prisma.glossaryTerm.findMany({
    orderBy: { term: "asc" },
  });

  const categories = [...new Set(terms.map((t) => t.category))].sort();

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">용어 사전</h1>
        <p className="text-muted-foreground mt-2">
          웹 개발에서 자주 사용되는 용어를 쉬운 말과 업종별 비유로 설명합니다
        </p>
      </div>
      <GlossaryClient
        terms={terms.map((t) => ({
          id: t.id,
          term: t.term,
          termEn: t.termEn,
          category: t.category,
          description: t.description,
          codeExample: t.codeExample,
          analogy: t.analogy as Record<string, string> | null,
          relatedTerms: t.relatedTerms,
        }))}
        categories={categories}
      />
    </div>
  );
}
