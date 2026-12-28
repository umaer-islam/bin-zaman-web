import { useCallback, useEffect, useState } from "react";
import { CheckCircle2, Clock } from "lucide-react";
import { apiRequest } from "@/lib/api";
import { formatBdt } from "@/lib/utils";
import { LegalChecklistItem, ProjectSummary, ProjectUnit } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ConfirmDialog } from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";

export function ProjectsView() {
  const [projects, setProjects] = useState<ProjectSummary[]>([]);
  const [units, setUnits] = useState<ProjectUnit[]>([]);
  const [legal, setLegal] = useState<LegalChecklistItem[]>([]);
  const [selectedProjectId, setSelectedProjectId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [pendingUnit, setPendingUnit] = useState<ProjectUnit | null>(null);
  const [actionLoading, setActionLoading] = useState(false);

  const loadMatrix = useCallback(async (projectId: number) => {
    setLoading(true);
    try {
      const res = await apiRequest<{
        project: ProjectSummary;
        units: ProjectUnit[];
        legal_checklist: LegalChecklistItem[];
      }>(`/projects/${projectId}/matrix`);
      setUnits(res.units);
      setLegal(res.legal_checklist);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    apiRequest<{ items: ProjectSummary[] }>("/projects").then((res) => {
      setProjects(res.items);
      if (res.items.length > 0) {
        setSelectedProjectId(res.items[0].id);
      } else {
        setLoading(false);
      }
    });
  }, []);

  useEffect(() => {
    if (selectedProjectId) {
      loadMatrix(selectedProjectId);
    }
  }, [selectedProjectId, loadMatrix]);

  async function handleConfirmUnitAction() {
    if (!pendingUnit || !selectedProjectId) return;
    setActionLoading(true);
    try {
      const targetStatus =
        pendingUnit.status === "booked" ? "available" : "booked";
      await apiRequest(`/units/${pendingUnit.id}/book`, {
        method: "POST",
        body: JSON.stringify({
          client_id: 104,
          status: targetStatus,
        }),
      });
      await loadMatrix(selectedProjectId);
      setPendingUnit(null);
    } finally {
      setActionLoading(false);
    }
  }

  const active = projects.find((p) => p.id === selectedProjectId);
  const availableCount = units.filter((u) => u.status === "available").length;
  const bookedCount = units.filter((u) => u.status === "booked").length;
  const soldCount = units.filter((u) => u.status === "sold_saf_kabla").length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-slate-900">
          Projects, Share Matrix &amp; Legal Checklist
        </h1>
        <p className="text-xs text-slate-500">
          Click any available or booked share to reserve or release with confirmation
        </p>
      </div>

      {loading ? (
        <Card>
          <CardContent className="grid grid-cols-3 gap-3 p-5 sm:grid-cols-6">
            {Array.from({ length: 12 }).map((_, i) => (
              <Skeleton key={i} className="h-20 w-full" />
            ))}
          </CardContent>
        </Card>
      ) : (
        active && (
          <Card>
            <CardHeader className="flex-row flex-wrap items-center justify-between gap-2">
              <div>
                <CardTitle className="text-base">{active.name}</CardTitle>
                <p className="text-xs text-slate-500">
                  {active.location} · {active.landmark} · {active.plot_area} ·{" "}
                  {active.building_plan}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Badge variant="success">{availableCount} Available</Badge>
                <Badge variant="warning">{bookedCount} Booked</Badge>
                <Badge variant="default">{soldCount} Sold (Saf Kabla)</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6">
                {units.map((u) => {
                  const clickable = u.status === "available" || u.status === "booked";
                  return (
                    <button
                      key={u.id}
                      type="button"
                      disabled={!clickable}
                      onClick={() => clickable && setPendingUnit(u)}
                      className={`flex h-24 flex-col justify-between rounded-xl border p-3 text-left text-xs transition-all ${
                        u.status === "available"
                          ? "border-emerald-200 bg-emerald-50/70 text-emerald-900 hover:border-emerald-400 cursor-pointer"
                          : u.status === "booked"
                            ? "border-amber-200 bg-amber-50/70 text-amber-900 hover:border-amber-400 cursor-pointer"
                            : "border-slate-200 bg-slate-100 text-slate-700 opacity-85"
                      }`}
                    >
                      <div className="font-semibold">{u.unit_code}</div>
                      <div className="text-[11px] opacity-80">
                        {formatBdt(Number(u.price_bdt))}
                      </div>
                      <div className="truncate text-[10px] font-medium uppercase">
                        {u.status.replaceAll("_", " ")}
                      </div>
                    </button>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        )
      )}

      <Card>
        <CardHeader>
          <CardTitle>Land Document Verification Checklist</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-2.5 sm:grid-cols-2">
          {legal.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
            >
              <div className="flex items-center gap-2.5">
                {item.status === "verified" ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                ) : (
                  <Clock className="h-4 w-4 shrink-0 text-amber-600" />
                )}
                <span className="text-xs sm:text-sm">{item.doc_name}</span>
              </div>
              <Badge variant={item.status === "verified" ? "success" : "warning"}>
                {item.status}
              </Badge>
            </div>
          ))}
        </CardContent>
      </Card>

      <ConfirmDialog
        open={pendingUnit !== null}
        onOpenChange={(open) => !open && setPendingUnit(null)}
        title={
          pendingUnit?.status === "booked"
            ? `Cancel booking for ${pendingUnit.unit_code}?`
            : `Book share ${pendingUnit?.unit_code}?`
        }
        description={
          pendingUnit?.status === "booked"
            ? "This will release the booked share back to Available inventory and record an audit log entry."
            : "This will reserve the share as Booked and record an audit log entry."
        }
        confirmLabel={pendingUnit?.status === "booked" ? "Release Booking" : "Confirm Booking"}
        variant={pendingUnit?.status === "booked" ? "destructive" : "default"}
        loading={actionLoading}
        onConfirm={handleConfirmUnitAction}
      />
    </div>
  );
}
