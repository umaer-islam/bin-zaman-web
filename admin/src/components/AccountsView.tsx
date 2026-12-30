import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { FileText, Plus, Printer, X } from "lucide-react";
import { apiRequest } from "@/lib/api";
import { formatBdt } from "@/lib/utils";
import { ClientRow, PaymentRow, ProjectSummary } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

export function AccountsView() {
  const [items, setItems] = useState<PaymentRow[]>([]);
  const [clients, setClients] = useState<ClientRow[]>([]);
  const [projects, setProjects] = useState<ProjectSummary[]>([]);
  const [showCreate, setShowCreate] = useState(false);
  const [selectedMemo, setSelectedMemo] = useState<PaymentRow | null>(null);

  // Create Sell/Memo state
  const [clientId, setClientId] = useState("");
  const [projectId, setProjectId] = useState("");
  const [shareCount, setShareCount] = useState("1");
  const [paidAmount, setPaidAmount] = useState("250000");
  const [method, setMethod] = useState<"bank_transfer" | "cheque" | "bkash_nagad" | "cash">("bank_transfer");
  const [referenceNo, setReferenceNo] = useState("");
  const [formError, setFormError] = useState("");

  const loadPayments = useCallback(async () => {
    const res = await apiRequest<{ items: PaymentRow[] }>("/payments?limit=50");
    setItems(res.items);
  }, []);

  useEffect(() => {
    loadPayments().catch(() => setItems([]));
    apiRequest<{ items: ClientRow[] }>("/clients?limit=100").then((res) => {
      setClients(res.items);
      if (res.items.length > 0) setClientId(String(res.items[0].id));
    });
    apiRequest<{ items: ProjectSummary[] }>("/projects").then((res) => {
      setProjects(res.items);
      if (res.items.length > 0) setProjectId(String(res.items[0].id));
    });
  }, [loadPayments]);

  const activeClient = clients.find((c) => c.id === Number(clientId));
  const activeProject = projects.find((p) => p.id === Number(projectId));
  const sharePrice = Number(activeProject?.share_price_bdt || 470000);
  const qty = Math.max(1, Number(shareCount || 1));
  const shareTotal = sharePrice * qty;
  const currentPaid = Math.max(0, Number(paidAmount || 0));
  const priorPaid = items
    .filter((p) => p.client_id === Number(clientId))
    .reduce((sum, p) => sum + Number(p.amount_bdt), 0);
  const previewTotalPaid = priorPaid + currentPaid;
  const previewTotalDue = Math.max(0, shareTotal - previewTotalPaid);

  async function handleCreateMemo(e: React.FormEvent) {
    e.preventDefault();
    setFormError("");
    try {
      await apiRequest("/payments", {
        method: "POST",
        body: JSON.stringify({
          client_id: Number(clientId),
          unit_id: 27,
          project_name: activeProject?.name || "Al Qamar Palace",
          share_count: qty,
          share_total_bdt: shareTotal,
          amount_bdt: currentPaid,
          method,
          reference_no: referenceNo || null,
        }),
      });
      setReferenceNo("");
      setShowCreate(false);
      await loadPayments();
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Failed to create sell memo");
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            Accounts &amp; Sales Memos
          </h1>
          <p className="text-xs text-slate-500">
            Create share sell memos with total paid/due tracking (Referred By stays in internal records only)
          </p>
        </div>
        <Button
          size="sm"
          className="bg-slate-900 hover:bg-slate-800"
          onClick={() => setShowCreate((v) => !v)}
        >
          {showCreate ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          {showCreate ? "Close Form" : "Create Sell / Memo"}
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
                <CardTitle>Generate Share Sell / Payment Memo</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <form onSubmit={handleCreateMemo} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-slate-600">Select Client</label>
                    <select
                      className="h-9 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm"
                      value={clientId}
                      onChange={(e) => setClientId(e.target.value)}
                    >
                      {clients.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.full_name} ({c.phone})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-slate-600">Project</label>
                    <select
                      className="h-9 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm"
                      value={projectId}
                      onChange={(e) => setProjectId(e.target.value)}
                    >
                      {projects.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name} ({formatBdt(Number(p.share_price_bdt))})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-slate-600">Share Quantity</label>
                    <Input
                      required
                      type="number"
                      min={1}
                      max={30}
                      value={shareCount}
                      onChange={(e) => setShareCount(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-slate-600">Paid Amount (BDT)</label>
                    <Input
                      required
                      type="number"
                      min={100}
                      value={paidAmount}
                      onChange={(e) => setPaidAmount(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-slate-600">Payment Method</label>
                    <select
                      className="h-9 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm"
                      value={method}
                      onChange={(e) => setMethod(e.target.value as typeof method)}
                    >
                      <option value="bank_transfer">Bank Transfer</option>
                      <option value="cheque">Cheque</option>
                      <option value="bkash_nagad">bKash / Nagad</option>
                      <option value="cash">Cash</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-slate-600">Reference / Cheque No</label>
                    <Input
                      placeholder="Txn ID / Cheque No"
                      value={referenceNo}
                      onChange={(e) => setReferenceNo(e.target.value)}
                    />
                  </div>

                  {/* Live Snapshot Strip */}
                  <div className="grid grid-cols-2 gap-3 rounded-xl bg-slate-50 p-3 text-xs sm:col-span-2 lg:col-span-3 lg:grid-cols-4">
                    <div>
                      <span className="text-slate-500">Share Value ({qty}x):</span>
                      <div className="font-semibold text-slate-900">{formatBdt(shareTotal)}</div>
                    </div>
                    <div>
                      <span className="text-slate-500">This Payment:</span>
                      <div className="font-semibold text-emerald-700">{formatBdt(currentPaid)}</div>
                    </div>
                    <div>
                      <span className="text-slate-500">Total Paid (Cumulative):</span>
                      <div className="font-semibold text-slate-900">{formatBdt(previewTotalPaid)}</div>
                    </div>
                    <div>
                      <span className="text-slate-500">Total Due:</span>
                      <div className="font-semibold text-amber-700">{formatBdt(previewTotalDue)}</div>
                    </div>
                  </div>

                  {activeClient?.referred_by && (
                    <div className="text-xs text-slate-500 sm:col-span-2 lg:col-span-3">
                      Internal Record Referrer: <strong>{activeClient.referred_by}</strong> (excluded from printable memo)
                    </div>
                  )}

                  <div className="sm:col-span-2 lg:col-span-3">
                    <Button type="submit" className="bg-slate-900 hover:bg-slate-800">
                      Issue Sell Memo &amp; Record Payment
                    </Button>
                  </div>
                </form>
                {formError && <p className="text-xs text-red-600">{formError}</p>}
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      <Card className="overflow-hidden rounded-2xl border-slate-200/80">
        <CardHeader>
          <CardTitle>Accounts Ledger &amp; Issued Sell Memos</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto p-0">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="border-y border-slate-200 bg-slate-50/70 text-[11px] uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-4 py-3 font-medium">Memo No</th>
                <th className="px-4 py-3 font-medium">Client &amp; NID</th>
                <th className="px-4 py-3 font-medium">Project &amp; Shares</th>
                <th className="px-4 py-3 font-medium">Paid</th>
                <th className="px-4 py-3 font-medium">Total Paid / Due</th>
                <th className="px-4 py-3 font-medium">Referred By (Record)</th>
                <th className="px-4 py-3 font-medium">Memo</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {items.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-10 text-center text-xs text-slate-500">
                    No sell memos recorded yet.
                  </td>
                </tr>
              ) : (
                items.map((p) => (
                  <tr key={p.id} className="transition-colors hover:bg-slate-50">
                    <td className="px-4 py-3 font-mono text-xs">{p.receipt_no}</td>
                    <td className="px-4 py-3">
                      <div className="font-medium text-slate-900">{p.client_name}</div>
                      <div className="text-[11px] text-slate-500">
                        {p.client_phone || "—"} · NID: {p.client_nid || "—"}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="text-xs font-medium text-slate-800">
                        {p.project_name || "Al Qamar Palace"}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {p.share_count} Share(s) · {formatBdt(Number(p.share_total_bdt))}
                      </div>
                    </td>
                    <td className="px-4 py-3 font-semibold text-emerald-700">
                      {formatBdt(Number(p.amount_bdt))}
                    </td>
                    <td className="px-4 py-3 text-xs">
                      <div className="font-semibold text-slate-900">
                        Paid: {formatBdt(Number(p.total_paid_snapshot_bdt))}
                      </div>
                      <div className="text-amber-700">
                        Due: {formatBdt(Number(p.total_due_snapshot_bdt))}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-600">
                      {p.referred_by || "Direct"}
                    </td>
                    <td className="px-4 py-3">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setSelectedMemo(p)}
                      >
                        <FileText className="h-3.5 w-3.5" /> Memo
                      </Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </CardContent>
      </Card>

      {/* Printable Sell Memo Modal — Referred By is intentionally EXCLUDED */}
      <Dialog open={selectedMemo !== null} onOpenChange={(o) => !o && setSelectedMemo(null)}>
        <DialogContent className="max-w-lg">
          {selectedMemo && (
            <div className="space-y-4">
              <div className="flex items-start justify-between border-b border-slate-200 pb-3">
                <div>
                  <div className="text-base font-bold text-slate-900">BIN ZAMAN GROUP</div>
                  <div className="text-[11px] text-slate-500">
                    House 10, Road 04, Shuchona Model Town, Mohammadpur, Dhaka-1207
                  </div>
                </div>
                <Badge variant="default">OFFICIAL SELL MEMO</Badge>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="text-slate-500">Memo No:</span>{" "}
                  <strong className="font-mono">{selectedMemo.receipt_no}</strong>
                </div>
                <div className="text-right">
                  <span className="text-slate-500">Date:</span>{" "}
                  <strong>{selectedMemo.paid_at}</strong>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs space-y-1.5">
                <div><span className="text-slate-500">Client Name:</span> <strong>{selectedMemo.client_name}</strong></div>
                <div><span className="text-slate-500">Phone:</span> <strong>{selectedMemo.client_phone || "—"}</strong></div>
                <div><span className="text-slate-500">Address:</span> <strong>{selectedMemo.client_address || "—"}</strong></div>
                <div><span className="text-slate-500">NID / National Reg No:</span> <strong className="font-mono">{selectedMemo.client_nid || "—"}</strong></div>
              </div>

              <div className="rounded-xl border border-slate-200 p-3.5 text-xs space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-500">Project Name</span>
                  <strong>{selectedMemo.project_name || "Al Qamar Palace"}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Share Amount ({selectedMemo.share_count} Share)</span>
                  <strong>{formatBdt(Number(selectedMemo.share_total_bdt))}</strong>
                </div>
                <div className="flex justify-between border-t border-slate-100 pt-2">
                  <span className="text-slate-500">Paid Amount (This Memo)</span>
                  <strong className="text-emerald-700">{formatBdt(Number(selectedMemo.amount_bdt))}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Total Paid</span>
                  <strong>{formatBdt(Number(selectedMemo.total_paid_snapshot_bdt))}</strong>
                </div>
                <div className="flex justify-between border-t border-slate-100 pt-2 text-sm">
                  <span className="font-medium text-slate-700">Total Due</span>
                  <strong className="text-amber-700">{formatBdt(Number(selectedMemo.total_due_snapshot_bdt))}</strong>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <Button variant="outline" size="sm" onClick={() => window.print()}>
                  <Printer className="h-3.5 w-3.5" /> Print Memo
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
