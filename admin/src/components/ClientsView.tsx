import { useCallback, useEffect, useMemo, useState } from "react";
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
  type ColumnDef,
} from "@tanstack/react-table";
import { Plus, Search } from "lucide-react";
import { apiRequest } from "@/lib/api";
import { ClientRow } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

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
    }, 250);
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
      { accessorKey: "client_code", header: "Code" },
      { accessorKey: "full_name", header: "Client Name" },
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
      { accessorKey: "lead_source", header: "Source" },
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
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold text-slate-900">Client Database &amp; CRM</h1>
          <p className="text-xs text-slate-500">
            Indexed MySQL search &amp; keyset pagination built for 100,000+ client records
          </p>
        </div>
        <Button size="sm" onClick={() => setShowCreate((v) => !v)}>
          <Plus className="h-4 w-4" /> Add Client / Lead
        </Button>
      </div>

      {showCreate && (
        <Card>
          <CardHeader>
            <CardTitle>New Client / Lead</CardTitle>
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
              <Button type="submit">Save Client</Button>
            </form>
            {formMsg && <p className="mt-2 text-xs text-red-600">{formMsg}</p>}
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader className="flex-row flex-wrap items-center justify-between gap-3 pb-4">
          <div className="relative w-full max-w-sm">
            <Search className="absolute top-2.5 left-3 h-4 w-4 text-slate-400" />
            <Input
              className="pl-9"
              placeholder="Search name, phone, NID, or code..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select
            className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-sm"
            value={stage}
            onChange={(e) => setStage(e.target.value)}
          >
            <option value="">All Pipeline Stages</option>
            <option value="new">New</option>
            <option value="contacted">Contacted</option>
            <option value="visit_scheduled">Visit Scheduled</option>
            <option value="visited">Visited</option>
            <option value="booked">Booked</option>
            <option value="converted">Converted</option>
          </select>
        </CardHeader>
        <CardContent className="overflow-x-auto p-0">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="border-y border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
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
              {table.getRowModel().rows.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-xs text-slate-500">
                    {loading ? "Searching client database..." : "No matching clients found."}
                  </td>
                </tr>
              ) : (
                table.getRowModel().rows.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50/80">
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
