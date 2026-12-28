import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
  type ColumnDef,
} from "@tanstack/react-table";
import { Plus, Search, Users, X } from "lucide-react";
import { apiRequest } from "@/lib/api";
import { ClientRow } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";

const STAGES = [
  { value: "", label: "All" },
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "visit_scheduled", label: "Visit Scheduled" },
  { value: "booked", label: "Booked" },
  { value: "converted", label: "Converted" },
];

export function ClientsView() {
  const [items, setItems] = useState<ClientRow[]>([]);
  const [nextCursor, setNextCursor] = useState<number | null>(null);
  const [hasMore, setHasMore] = useState(false);
  const [search, setSearch] = useState("");
  const [stage, setStage] = useState("");
  const [loading, setLoading] = useState(false);
  const [showCreate, setShowCreate] = useState(false);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [area, setArea] = useState("");
  const [formMsg, setFormMsg] = useState("");

  const fetchClients = useCallback(
    async (cursorParam?: number | null, append = false) => {
      setLoading(true);
      try {
        const qs = new URLSearchParams({ limit: "25" });
        if (search.trim()) qs.set("search", search.trim());
        if (stage) qs.set("stage", stage);
        if (cursorParam) qs.set("cursor", String(cursorParam));

        const res = await apiRequest<{
          items: ClientRow[];
          next_cursor: number | null;
          has_more: boolean;
        }>(`/clients?${qs.toString()}`);

        setItems((prev) => (append ? [...prev, ...res.items] : res.items));
        setNextCursor(res.next_cursor);
        setHasMore(res.has_more);
      } finally {
        setLoading(false);
      }
    },
    [search, stage]
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchClients(null, false);
    }, 220);
    return () => clearTimeout(timer);
  }, [fetchClients]);

  async function handleCreateClient(e: React.FormEvent) {
    e.preventDefault();
    setFormMsg("");
    try {
      await apiRequest("/clients", {
        method: "POST",
        body: JSON.stringify({ full_name: fullName, phone, area }),
      });
      setFullName("");
      setPhone("");
      setArea("");
      setShowCreate(false);
      fetchClients(null, false);
    } catch (err) {
      setFormMsg(err instanceof Error ? err.message : "Failed to create client");
    }
  }

  const columns = useMemo<ColumnDef<ClientRow>[]>(
    () => [
      {
        accessorKey: "client_code",
        header: "Code",
        cell: ({ row }) => (
          <span className="font-mono text-xs font-medium text-slate-600">
            {row.original.client_code}
          </span>
        ),
      },
      {
        accessorKey: "full_name",
        header: "Client",
        cell: ({ row }) => (
          <div className="flex items-center gap-2.5">
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[11px] font-semibold text-slate-700">
              {row.original.full_name.slice(0, 2).toUpperCase()}
            </div>
            <span className="font-medium text-slate-900">{row.original.full_name}</span>
          </div>
        ),
      },
      { accessorKey: "phone", header: "Phone" },
      { accessorKey: "area", header: "Area" },
      {
        accessorKey: "pipeline_stage",
        header: "Stage",
        cell: ({ row }) => (
          <Badge variant="secondary" className="capitalize">
            {row.original.pipeline_stage.replace("_", " ")}
          </Badge>
        ),
      },
      {
        accessorKey: "lead_source",
        header: "Source",
        cell: ({ row }) => (
          <span className="capitalize text-slate-600">{row.original.lead_source}</span>
        ),
      },
    ],
    []
  );

  const table = useReactTable({
    data: items,
    columns,
    getCoreRowModel: getCoreRowModel(),
    manualPagination: true,
  });

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            Client Database &amp; CRM
          </h1>
          <p className="text-xs text-slate-500">
            Indexed MySQL search &amp; keyset pagination engineered for 100,000+ client records
          </p>
        </div>
        <Button
          size="sm"
          className="bg-slate-900 hover:bg-slate-800"
          onClick={() => setShowCreate((v) => !v)}
        >
          {showCreate ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          {showCreate ? "Close Form" : "Add Client / Lead"}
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
                <CardTitle>Create New Client / Lead</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleCreateClient} className="grid gap-3 sm:grid-cols-4">
                  <Input
                    required
                    placeholder="Full Name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                  />
                  <Input
                    required
                    placeholder="+880 1XXX-XXXXXX"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                  <Input
                    placeholder="Area (e.g. Mohammadpur)"
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                  />
                  <Button type="submit" className="bg-slate-900 hover:bg-slate-800">
                    Save Client
                  </Button>
                </form>
                {formMsg && <p className="mt-2 text-xs text-red-600">{formMsg}</p>}
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      <Card className="overflow-hidden rounded-2xl border-slate-200/80">
        <CardHeader className="flex-col gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full max-w-sm">
            <Search className="absolute top-2.5 left-3 h-4 w-4 text-slate-400" />
            <Input
              className="pl-9"
              placeholder="Search name, phone, NID, or code..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {STAGES.map((s) => (
              <button
                key={s.value || "all"}
                type="button"
                onClick={() => setStage(s.value)}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  stage === s.value
                    ? "bg-slate-900 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </CardHeader>
        <CardContent className="overflow-x-auto p-0">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50/70 text-[11px] uppercase tracking-wider text-slate-500">
              {table.getHeaderGroups().map((hg) => (
                <tr key={hg.id}>
                  {hg.headers.map((h) => (
                    <th key={h.id} className="px-4 py-3 font-medium">
                      {flexRender(h.column.columnDef.header, h.getContext())}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading && items.length === 0 ? (
                Array.from({ length: 4 }).map((_, i) => (
                  <tr key={i}>
                    <td colSpan={6} className="px-4 py-3">
                      <Skeleton className="h-6 w-full" />
                    </td>
                  </tr>
                ))
              ) : table.getRowModel().rows.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-12 text-center">
                    <Users className="mx-auto mb-2 h-7 w-7 text-slate-300" />
                    <div className="text-sm font-medium text-slate-700">
                      No matching clients found
                    </div>
                    <p className="mt-1 text-xs text-slate-500">
                      Try clearing your search or switching the pipeline stage filter.
                    </p>
                  </td>
                </tr>
              ) : (
                table.getRowModel().rows.map((row) => (
                  <tr key={row.id} className="transition-colors hover:bg-slate-50">
                    {row.getVisibleCells().map((cell) => (
                      <td key={cell.id} className="px-4 py-3">
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </td>
                    ))}
                  </tr>
                ))
              )}
            </tbody>
          </table>
          {hasMore && (
            <div className="border-t border-slate-200 p-4 text-center">
              <Button
                variant="outline"
                size="sm"
                disabled={loading}
                onClick={() => fetchClients(nextCursor, true)}
              >
                {loading ? "Loading..." : "Load Next 25 Clients"}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
