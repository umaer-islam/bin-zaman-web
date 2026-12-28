import { useEffect, useState } from "react";
import { apiRequest } from "@/lib/api";
import { formatBdt } from "@/lib/utils";
import { PaymentRow } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function PaymentsView() {
  const [items, setItems] = useState<PaymentRow[]>([]);

  useEffect(() => {
    apiRequest<{ items: PaymentRow[] }>("/payments?limit=50")
      .then((res) => setItems(res.items))
      .catch(() => setItems([]));
  }, []);

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-semibold text-slate-900">
          Payments &amp; Money Receipts
        </h1>
        <p className="text-xs text-slate-500">
          Transaction-safe financial ledger with auto-numbered receipts
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Recent Transactions</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto p-0">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="border-y border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">Receipt No</th>
                <th className="px-4 py-3">Client</th>
                <th className="px-4 py-3">Unit</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3">Method</th>
                <th className="px-4 py-3">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {items.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-xs text-slate-500">
                    No recorded payments yet.
                  </td>
                </tr>
              ) : (
                items.map((p) => (
                  <tr key={p.id}>
                    <td className="px-4 py-3 font-mono text-xs">{p.receipt_no}</td>
                    <td className="px-4 py-3">{p.client_name}</td>
                    <td className="px-4 py-3">{p.unit_code}</td>
                    <td className="px-4 py-3 font-semibold">
                      {formatBdt(Number(p.amount_bdt))}
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant="secondary">{p.method.replace("_", " ")}</Badge>
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-500">{p.paid_at}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
