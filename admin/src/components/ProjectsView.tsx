import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, Clock, MapPin, Plus, X } from "lucide-react";
import { apiRequest } from "@/lib/api";
import { formatBdt } from "@/lib/utils";
import { LegalChecklistItem, ProjectSummary, ProjectUnit } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ConfirmDialog } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";

export function ProjectsView() {
  const [projects, setProjects] = useState<ProjectSummary[]>([]);
  const [units, setUnits] = useState<ProjectUnit[]>([]);
  const [legal, setLegal] = useState<LegalChecklistItem[]>([]);
  const [selectedProjectId, setSelectedProjectId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [pendingUnit, setPendingUnit] = useState<ProjectUnit | null>(null);
  const [actionLoading, setActionLoading] = useState(false);

  // Create Project Form State
  const [showCreate, setShowCreate] = useState(false);
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [productLabel, setProductLabel] = useState("Land Shares");
  const [totalShares, setTotalShares] = useState("30");
  const [unitPrice, setUnitPrice] = useState("470000");
  const [createError, setCreateError] = useState("");

  const loadProjects = useCallback(async (selectId?: number) => {
    const res = await apiRequest<{ items: ProjectSummary[] }>("/projects");
    setProjects(res.items);
    if (selectId) {
      setSelectedProjectId(selectId);
    } else if (res.items.length > 0 && !selectedProjectId) {
      setSelectedProjectId(res.items[0].id);
    } else if (res.items.length === 0) {
      setLoading(false);
    }
  }, [selectedProjectId]);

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
    loadProjects();
  }, [loadProjects]);

  useEffect(() => {
    if (selectedProjectId) {
      loadMatrix(selectedProjectId);
    }
  }, [selectedProjectId, loadMatrix]);

  async function handleCreateProject(e: React.FormEvent) {
    e.preventDefault();
    setCreateError("");
    try {
      const created = await apiRequest<{ id: number }>("/projects", {
        method: "POST",
        body: JSON.stringify({
          name,
          location,
          description,
          product_label: productLabel,
          total_shares: Number(totalShares),
          share_price_bdt: Number(unitPrice),
        }),
      });
      setName("");
      setLocation("");
      setDescription("");
      setProductLabel("Land Shares");
      setTotalShares("30");
      setUnitPrice("470000");
      setShowCreate(false);
      await loadProjects(created.id);
    } catch (err) {
      setCreateError(err instanceof Error ? err.message : "Failed to create project");
    }
  }

  async function handleConfirmUnitAction() {
    if (!pendingUnit || !selectedProjectId) return;
    setActionLoading(true);
    try {
      const targetStatus = pendingUnit.status === "booked" ? "available" : "booked";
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
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            Projects &amp; Inventory Matrix
          </h1>
          <p className="text-xs text-slate-500">
            Create real estate projects, define share/flat quantities, and manage unit allocations
          </p>
        </div>
        <Button
          size="sm"
          className="bg-slate-900 hover:bg-slate-800"
          onClick={() => setShowCreate((v) => !v)}
        >
          {showCreate ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          {showCreate ? "Close Form" : "Create Project"}
        </Button>
      </div>

      <AnimatePresence>
        {showCreate && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <Card className="rounded-2xl border-slate-200">
              <CardHeader>
                <CardTitle>Create New Project</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleCreateProject} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-slate-600">Project Name</label>
                    <Input
                      required
                      placeholder="e.g. Al Qamar Palace"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-slate-600">Location</label>
                    <Input
                      required
                      placeholder="e.g. Zam Zam City, Dhaka"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-slate-600">Product Type</label>
                    <Input
                      required
                      placeholder="e.g. Land Shares or Ready Flats"
                      value={productLabel}
                      onChange={(e) => setProductLabel(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-slate-600">Quantity</label>
                    <Input
                      required
                      type="number"
                      min={1}
                      max={500}
                      value={totalShares}
                      onChange={(e) => setTotalShares(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-slate-600">Per Product Price (BDT)</label>
                    <Input
                      required
                      type="number"
                      min={1000}
                      value={unitPrice}
                      onChange={(e) => setUnitPrice(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1 sm:col-span-2 lg:col-span-1">
                    <label className="text-xs font-medium text-slate-600">Description</label>
                    <Input
                      placeholder="Plot size, building floors, road access..."
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                    />
                  </div>
                  <div className="flex items-end sm:col-span-2 lg:col-span-3">
                    <Button type="submit" className="bg-slate-900 hover:bg-slate-800">
                      Save Project &amp; Generate {totalShares || 0} {productLabel}
                    </Button>
                  </div>
                </form>
                {createError && <p className="mt-2 text-xs text-red-600">{createError}</p>}
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Project Selector Pills */}
      {projects.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {projects.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setSelectedProjectId(p.id)}
              className={`rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                p.id === selectedProjectId
                  ? "border-slate-900 bg-slate-900 text-white"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
              }`}
            >
              {p.name} ({p.total_shares} {p.product_label || "Shares"})
            </button>
          ))}
        </div>
      )}

      {loading ? (
        <Card className="rounded-2xl">
          <CardContent className="grid grid-cols-3 gap-3 p-5 sm:grid-cols-6">
            {Array.from({ length: 12 }).map((_, i) => (
              <Skeleton key={i} className="h-24 w-full" />
            ))}
          </CardContent>
        </Card>
      ) : (
        active && (
          <Card className="rounded-2xl border-slate-200/80">
            <CardHeader className="flex-row flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
              <div className="max-w-2xl space-y-1">
                <CardTitle className="text-base">{active.name}</CardTitle>
                <div className="flex items-center gap-1.5 text-xs text-slate-500">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>{active.location}</span>
                  <span>·</span>
                  <span>
                    {active.total_shares} {active.product_label || "Land Shares"} @{" "}
                    {formatBdt(Number(active.share_price_bdt))} each
                  </span>
                </div>
                {active.description && (
                  <p className="pt-1 text-xs leading-relaxed text-slate-600">
                    {active.description}
                  </p>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                <Badge variant="success">{availableCount} Available</Badge>
                <Badge variant="warning">{bookedCount} Booked</Badge>
                <Badge variant="default">{soldCount} Sold (Saf Kabla)</Badge>
              </div>
            </CardHeader>
            <CardContent className="pt-5">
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

      <Card className="rounded-2xl border-slate-200/80">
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
