import { useEffect, useState } from "react";
import { CheckCircle2, Clock } from "lucide-react";
import { apiRequest } from "@/lib/api";
import { formatBdt } from "@/lib/utils";
import { LegalChecklistItem, ProjectSummary, ProjectUnit } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function ProjectsView() {
  const [projects, setProjects] = useState<ProjectSummary[]>([]);
  const [units, setUnits] = useState<ProjectUnit[]>([]);
  const [legal, setLegal] = useState<LegalChecklistItem[]>([]);
  const [selectedProjectId, setSelectedProjectId] = useState<number | null>(null);

  useEffect(() => {
    apiRequest<{ items: ProjectSummary[] }>("/projects").then((res) => {
      setProjects(res.items);
      if (res.items.length > 0) {
        setSelectedProjectId(res.items[0].id);
      }
    });
  }, []);

  useEffect(() => {
    if (!selectedProjectId) return;
    apiRequest<{
      units: ProjectUnit[];
      legal_checklist: LegalChecklistItem[];
    }>(`/projects/${selectedProjectId}/matrix`).then((res) => {
      setUnits(res.units);
      setLegal(res.legal_checklist);
    });
  }, [selectedProjectId]);

  const active = projects.find((p) => p.id === selectedProjectId);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-slate-900">
          Projects, Share Matrix &amp; Legal Checklist
        </h1>
        <p className="text-xs text-slate-500">
          Track undivided land shares, Saf Kabla registrations, and flat conversions
        </p>
      </div>

      {active && (
        <Card>
          <CardHeader className="flex-row flex-wrap items-center justify-between gap-2">
            <div>
              <CardTitle className="text-base">{active.name}</CardTitle>
              <p className="text-xs text-slate-500">
                {active.location} · {active.landmark} · {active.plot_area} ·{" "}
                {active.building_plan}
              </p>
            </div>
            <div className="flex gap-2">
              <Badge variant="success">{active.available_count} Available</Badge>
              <Badge variant="warning">{active.booked_count} Booked</Badge>
              <Badge variant="default">{active.sold_count} Sold (Saf Kabla)</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-5 md:grid-cols-6">
              {units.map((u) => (
                <div
                  key={u.id}
                  className={`rounded-lg border p-2.5 text-xs ${
                    u.status === "available"
                      ? "border-emerald-200 bg-emerald-50/70 text-emerald-900"
                      : u.status === "booked"
                        ? "border-amber-200 bg-amber-50/70 text-amber-900"
                        : "border-slate-200 bg-slate-100 text-slate-700"
                  }`}
                >
                  <div className="font-semibold">{u.unit_code}</div>
                  <div className="mt-0.5 text-[11px] opacity-80">
                    {formatBdt(Number(u.price_bdt))}
                  </div>
                  <div className="mt-1 truncate text-[10px] font-medium uppercase">
                    {u.status.replaceAll("_", " ")}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Land Document Verification Checklist</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2.5">
          {legal.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm"
            >
              <div className="flex items-center gap-2.5">
                {item.status === "verified" ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                ) : (
                  <Clock className="h-4 w-4 text-amber-600" />
                )}
                <span>{item.doc_name}</span>
              </div>
              <Badge variant={item.status === "verified" ? "success" : "warning"}>
                {item.status}
              </Badge>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
