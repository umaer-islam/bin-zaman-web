import { useEffect, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Download, TrendingUp, Users, Building2, AlertTriangle } from "lucide-react";
import { apiRequest, getExportUrl } from "@/lib/api";
import { formatBdt } from "@/lib/utils";
import { AnalyticsOverview } from "@/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function OverviewView() {
  const [data, setData] = useState<AnalyticsOverview | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    apiRequest<AnalyticsOverview>("/analytics/overview")
      .then(setData)
      .catch((err) => setError(err instanceof Error ? err.message : "Failed to load analytics"));
  }, []);

  if (error) {
    return (
      <Card>
        <CardContent className="p-6 text-sm text-red-600">{error}</CardContent>
      </Card>
    );
  }

  const kpis = data?.kpis;
  const chartData = (data?.monthly_collections ?? []).map((row) => ({
    month: row.month,
    collected: Number(row.collected_bdt),
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold text-slate-900">Executive Overview</h1>
          <p className="text-xs text-slate-500">
            Real-time collections, share inventory, and CRM funnel performance
          </p>
        </div>
        <div className="flex gap-2">
          <a href={getExportUrl("clients")}>
            <Button variant="outline" size="sm">
              <Download className="h-3.5 w-3.5" /> Export Clients CSV
            </Button>
          </a>
          <a href={getExportUrl("payments")}>
            <Button variant="outline" size="sm">
              <Download className="h-3.5 w-3.5" /> Export Payments CSV
            </Button>
          </a>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-medium text-slate-500">
              Total Collected
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-emerald-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {kpis ? formatBdt(kpis.total_collected_bdt) : "—"}
            </div>
            <p className="mt-1 text-xs text-slate-500">
              This month: {kpis ? formatBdt(kpis.month_collected_bdt) : "—"}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-medium text-slate-500">
              Total Clients / Leads
            </CardTitle>
            <Users className="h-4 w-4 text-slate-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {kpis ? kpis.total_clients.toLocaleString() : "—"}
            </div>
            <p className="mt-1 text-xs text-slate-500">
              +{kpis?.new_clients_30d ?? 0} new in last 30 days
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-medium text-slate-500">
              Remaining Shares / Units
            </CardTitle>
            <Building2 className="h-4 w-4 text-[#233c55]" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {kpis ? `${kpis.available_units} / ${kpis.total_units}` : "—"}
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Al Qamar Palace &amp; active inventory
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-medium text-slate-500">
              Overdue Receivables
            </CardTitle>
            <AlertTriangle className="h-4 w-4 text-amber-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-amber-700">
              {kpis ? formatBdt(kpis.overdue_bdt) : "—"}
            </div>
            <p className="mt-1 text-xs text-slate-500">
              {kpis?.overdue_count ?? 0} overdue installments
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Monthly Collections (BDT)</CardTitle>
          </CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" fontSize={12} />
                <YAxis fontSize={12} />
                <Tooltip formatter={(val) => formatBdt(Number(val))} />
                <Bar dataKey="collected" fill="#172b3e" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Lead Source Attribution</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {(data?.lead_sources ?? []).length === 0 ? (
              <p className="text-xs text-slate-500">No client source records yet.</p>
            ) : (
              data?.lead_sources.map((src) => (
                <div key={src.source} className="flex items-center justify-between text-sm">
                  <span className="capitalize text-slate-700">{src.source}</span>
                  <span className="font-semibold text-slate-900">{src.total}</span>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
