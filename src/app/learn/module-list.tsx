"use client";

import Link from "next/link";
import {
  Globe,
  Layout,
  Database,
  Search,
  Server,
  Sparkles,
  Clock,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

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
}

export function ModuleList({ modules }: ModuleListProps) {
  return (
    <div className="space-y-4">
      {modules.map((mod) => {
        const Icon = iconMap[mod.icon] || Globe;
        const estimatedMinutes = mod.totalLessons * 12;

        return (
          <Link key={mod.id} href={`/learn/${mod.id}`}>
            <Card className="transition-all hover:shadow-md cursor-pointer">
              <CardHeader>
                <div className="flex items-start gap-4">
                  <div className="flex flex-col items-center gap-2">
                    <div
                      className="flex h-12 w-12 items-center justify-center rounded-full text-white font-bold text-lg"
                      style={{ backgroundColor: mod.color }}
                    >
                      {mod.sortOrder}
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
                  </div>
                </div>
              </CardHeader>
            </Card>
          </Link>
        );
      })}
    </div>
  );
}
