import { useEffect, useState } from "react";
import { apiRequest } from "@/lib/api";
import { AuditLogRow } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function AuditView() {
  const [logs, setLogs] = useState<AuditLogRow[]>([]);

  useEffect(() => {
    apiRequest<{ items: AuditLogRow[] }>("/audit-logs")
      .then((res) => setLogs(res.items))
      .catch(() => setLogs([]));
  }, []);

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-semibold text-slate-900">Immutable Audit Log</h1>
        <p className="text-xs text-slate-500">
          Every login, export, booking, payment, and vault download is logged
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Latest 100 Security Events</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto p-0">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="border-y border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">Action</th>
                <th className="px-4 py-3">Actor</th>
                <th className="px-4 py-3">Entity</th>
                <th className="px-4 py-3">IP Address</th>
                <th className="px-4 py-3">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {logs.map((log) => (
                <tr key={log.id}>
                  <td className="px-4 py-3">
                    <Badge variant="secondary">{log.action}</Badge>
                  </td>
                  <td className="px-4 py-3">{log.actor_name ?? "System"}</td>
                  <td className="px-4 py-3 font-mono text-xs">
                    {log.entity_type} {log.entity_id ? `#${log.entity_id}` : ""}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs">{log.ip_address}</td>
                  <td className="px-4 py-3 text-xs text-slate-500">{log.created_at}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
