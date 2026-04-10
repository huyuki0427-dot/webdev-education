"use client";

import { useState } from "react";
import { Search, Code2, Building2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface GlossaryTermData {
  id: string;
  term: string;
  termEn: string;
  category: string;
  description: string;
  codeExample: string | null;
  analogy: Record<string, string> | null;
  relatedTerms: string[];
}

interface GlossaryClientProps {
  terms: GlossaryTermData[];
  categories: string[];
}

const categoryLabels: Record<string, string> = {
  기본개념: "기본 개념",
  프레임워크: "프레임워크",
  DB: "데이터베이스",
  인프라: "인프라",
  도구: "도구",
  Git: "Git",
};

export function GlossaryClient({ terms, categories }: GlossaryClientProps) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filtered = terms.filter((t) => {
    const matchesQuery =
      !query ||
      t.term.toLowerCase().includes(query.toLowerCase()) ||
      t.termEn.toLowerCase().includes(query.toLowerCase()) ||
      t.description.toLowerCase().includes(query.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || t.category === selectedCategory;
    return matchesQuery && matchesCategory;
  });

  return (
    <div className="space-y-6">
      {/* Search + Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="용어 검색..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            variant={selectedCategory === "all" ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedCategory("all")}
          >
            전체
          </Button>
          {categories.map((cat) => (
            <Button
              key={cat}
              variant={selectedCategory === cat ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(cat)}
            >
              {categoryLabels[cat] || cat}
            </Button>
          ))}
        </div>
      </div>

      {/* Results count */}
      <p className="text-sm text-muted-foreground">
        {filtered.length}개 용어
      </p>

      {/* Term list */}
      <Accordion multiple className="space-y-2">
        {filtered.map((term) => (
          <AccordionItem
            key={term.id}
            value={term.id}
            className="border rounded-lg px-4"
          >
            <AccordionTrigger className="hover:no-underline">
              <div className="flex items-center gap-3 text-left">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">{term.term}</span>
                    <span className="text-sm text-muted-foreground">
                      {term.termEn}
                    </span>
                  </div>
                  <Badge variant="secondary" className="text-xs mt-1">
                    {categoryLabels[term.category] || term.category}
                  </Badge>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <div className="space-y-4 pb-2">
                <p className="text-sm leading-relaxed">{term.description}</p>

                {term.codeExample && (
                  <div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground mb-1">
                      <Code2 className="h-3 w-3" />
                      코드 예시
                    </div>
                    <pre className="rounded-lg bg-muted p-3 text-xs overflow-x-auto">
                      <code>{term.codeExample}</code>
                    </pre>
                  </div>
                )}

                {term.analogy && Object.keys(term.analogy).length > 0 && (
                  <div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground mb-2">
                      <Building2 className="h-3 w-3" />
                      업종별 비유
                    </div>
                    <Tabs defaultValue={Object.keys(term.analogy)[0]}>
                      <TabsList className="h-8">
                        {Object.keys(term.analogy).map((industry) => (
                          <TabsTrigger
                            key={industry}
                            value={industry}
                            className="text-xs px-3 h-7"
                          >
                            {industry}
                          </TabsTrigger>
                        ))}
                      </TabsList>
                      {Object.entries(term.analogy).map(
                        ([industry, desc]) => (
                          <TabsContent
                            key={industry}
                            value={industry}
                            className="mt-2"
                          >
                            <p className="text-sm text-muted-foreground bg-muted/50 rounded-lg p-3">
                              {desc}
                            </p>
                          </TabsContent>
                        )
                      )}
                    </Tabs>
                  </div>
                )}

                {term.relatedTerms.length > 0 && (
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs text-muted-foreground">
                      관련 용어:
                    </span>
                    {term.relatedTerms.map((rt) => (
                      <Badge key={rt} variant="outline" className="text-xs">
                        {rt}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      {filtered.length === 0 && (
        <div className="text-center py-12 text-muted-foreground">
          <Search className="h-10 w-10 mx-auto mb-3 opacity-30" />
          <p>검색 결과가 없습니다</p>
        </div>
      )}
    </div>
  );
}
