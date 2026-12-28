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
import { Skeleton } from "@/components/ui/skeleton";

export function OverviewView() {
  const [data, setData] = useState<AnalyticsOverview | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    apiRequest<AnalyticsOverview>("/analytics/overview")
      .then(setData)
      .catch((err) => setError(err instanceof Error ? err.message : "Failed to load analytics"))
      .finally(() => setLoading(false));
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
        <div className="flex flex-wrap gap-2">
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
        {loading ? (
          Array.from({ length: 4 }).map((_, i) => (
            <Card key={i} className="h-full">
              <CardContent className="space-y-3 p-5">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-8 w-32" />
                <Skeleton className="h-3 w-28" />
              </CardContent>
            </Card>
          ))
        ) : (
          <>
            <Card className="flex h-full flex-col justify-between transition-colors hover:border-slate-300">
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

            <Card className="flex h-full flex-col justify-between transition-colors hover:border-slate-300">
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

            <Card className="flex h-full flex-col justify-between transition-colors hover:border-slate-300">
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

            <Card className="flex h-full flex-col justify-between transition-colors hover:border-slate-300">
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
          </>
        )}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="flex h-full flex-col lg:col-span-2">
          <CardHeader>
            <CardTitle>Monthly Collections (BDT)</CardTitle>
          </CardHeader>
          <CardContent className="h-72 flex-1">
            {loading ? (
              <Skeleton className="h-full w-full" />
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="month" fontSize={12} />
                  <YAxis fontSize={12} />
                  <Tooltip formatter={(val) => formatBdt(Number(val))} />
                  <Bar dataKey="collected" fill="#172b3e" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        <Card className="flex h-full flex-col">
          <CardHeader>
            <CardTitle>Lead Source Attribution</CardTitle>
          </CardHeader>
          <CardContent className="flex-1 space-y-3">
            {loading ? (
              <div className="space-y-2.5">
                <Skeleton className="h-5 w-full" />
                <Skeleton className="h-5 w-full" />
                <Skeleton className="h-5 w-4/5" />
              </div>
            ) : (data?.lead_sources ?? []).length === 0 ? (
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
