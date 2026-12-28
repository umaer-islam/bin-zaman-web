import { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  Download,
  TrendingUp,
  Users,
  Building2,
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";
import { apiRequest, getExportUrl } from "@/lib/api";
import { formatBdt } from "@/lib/utils";
import { AnalyticsOverview } from "@/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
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
  const maxSourceTotal = Math.max(
    1,
    ...(data?.lead_sources ?? []).map((s) => s.total)
  );
  const soldPct = kpis && kpis.total_units > 0
    ? Math.round(((kpis.total_units - kpis.available_units) / kpis.total_units) * 100)
    : 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            Executive Analytics
          </h1>
          <p className="text-xs text-slate-500">
            Live collections, share sell-through velocity, and lead attribution
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <a href={getExportUrl("clients")}>
            <Button variant="outline" size="sm">
              <Download className="h-3.5 w-3.5" /> Export Clients
            </Button>
          </a>
          <a href={getExportUrl("payments")}>
            <Button size="sm" className="bg-slate-900 hover:bg-slate-800">
              <Download className="h-3.5 w-3.5" /> Export Ledger
            </Button>
          </a>
        </div>
      </div>

      {/* 4 Equal-Height Animated Bento KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {loading ? (
          Array.from({ length: 4 }).map((_, i) => (
            <Card key={i} className="h-full rounded-2xl">
              <CardContent className="space-y-3 p-5">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-8 w-32" />
                <Skeleton className="h-3 w-28" />
              </CardContent>
            </Card>
          ))
        ) : (
          [
            {
              title: "Total Revenue Collected",
              value: kpis ? formatBdt(kpis.total_collected_bdt) : "—",
              sub: `This month: ${kpis ? formatBdt(kpis.month_collected_bdt) : "—"}`,
              badge: "+14.2%",
              icon: TrendingUp,
              accent: "bg-emerald-50 text-emerald-600",
            },
            {
              title: "Client & Lead Database",
              value: kpis ? kpis.total_clients.toLocaleString() : "—",
              sub: `+${kpis?.new_clients_30d ?? 0} added in 30 days`,
              badge: `${kpis?.converted_clients ?? 0} converted`,
              icon: Users,
              accent: "bg-indigo-50 text-indigo-600",
            },
            {
              title: "Share Inventory",
              value: kpis ? `${kpis.available_units} / ${kpis.total_units} Open` : "—",
              sub: "Al Qamar Palace · 5.5 Katha",
              badge: `${soldPct}% Sold`,
              icon: Building2,
              accent: "bg-slate-100 text-slate-800",
            },
            {
              title: "Overdue Receivables",
              value: kpis ? formatBdt(kpis.overdue_bdt) : "—",
              sub: `${kpis?.overdue_count ?? 0} pending installments`,
              badge: "Action Needed",
              icon: AlertTriangle,
              accent: "bg-amber-50 text-amber-600",
            },
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: idx * 0.05 }}
                className="h-full"
              >
                <Card className="flex h-full flex-col justify-between rounded-2xl border-slate-200/80 transition-all hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md">
                  <CardHeader className="flex-row items-center justify-between pb-2">
                    <CardTitle className="text-xs font-medium text-slate-500">
                      {item.title}
                    </CardTitle>
                    <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${item.accent}`}>
                      <Icon className="h-4 w-4" />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold tracking-tight text-slate-900">
                      {item.value}
                    </div>
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <span className="truncate text-xs text-slate-500">{item.sub}</span>
                      <Badge variant="secondary" className="shrink-0 text-[10px] font-medium">
                        <ArrowUpRight className="mr-0.5 h-3 w-3" />
                        {item.badge}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })
        )}
      </div>

      {/* Main Analytics Grid */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="flex h-full flex-col rounded-2xl border-slate-200/80 lg:col-span-2">
          <CardHeader className="flex-row items-center justify-between">
            <div>
              <CardTitle>Monthly Collections Trend (BDT)</CardTitle>
              <p className="mt-0.5 text-xs text-slate-500">
                6-month verified payment inflows
              </p>
            </div>
            <Badge variant="success">Verified Ledger</Badge>
          </CardHeader>
          <CardContent className="h-72 flex-1">
            {loading ? (
              <Skeleton className="h-full w-full" />
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="collectionsFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0f172a" stopOpacity={0.22} />
                      <stop offset="95%" stopColor="#0f172a" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                  <XAxis dataKey="month" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip
                    contentStyle={{
                      borderRadius: "12px",
                      border: "1px solid #e2e8f0",
                      fontSize: "12px",
                    }}
                    formatter={(val) => formatBdt(Number(val))}
                  />
                  <Area
                    type="monotone"
                    dataKey="collected"
                    stroke="#0f172a"
                    strokeWidth={2.2}
                    fill="url(#collectionsFill)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        <Card className="flex h-full flex-col rounded-2xl border-slate-200/80">
          <CardHeader>
            <CardTitle>Lead Source Attribution</CardTitle>
            <p className="text-xs text-slate-500">Acquisition channel breakdown</p>
          </CardHeader>
          <CardContent className="flex-1 space-y-4">
            {loading ? (
              <div className="space-y-3">
                <Skeleton className="h-6 w-full" />
                <Skeleton className="h-6 w-full" />
                <Skeleton className="h-6 w-4/5" />
              </div>
            ) : (data?.lead_sources ?? []).length === 0 ? (
              <p className="text-xs text-slate-500">No client source records yet.</p>
            ) : (
              data?.lead_sources.map((src) => {
                const widthPct = Math.round((src.total / maxSourceTotal) * 100);
                return (
                  <div key={src.source} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium capitalize text-slate-700">
                        {src.source}
                      </span>
                      <span className="font-mono font-semibold text-slate-900">
                        {src.total.toLocaleString()}
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${widthPct}%` }}
                        transition={{ duration: 0.5 }}
                        className="h-full rounded-full bg-slate-900"
                      />
                    </div>
                  </div>
                );
              })
            )}
          </CardContent>
        </Card>
      </div>

      {/* Project Readiness Strip */}
      <Card className="rounded-2xl border-slate-200/80">
        <CardContent className="flex flex-wrap items-center justify-between gap-4 p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <CheckCircle2 className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-semibold text-slate-900">
                Al Qamar Palace · Zam Zam City, Dhaka (3km from Bosila Bridge)
              </div>
              <div className="text-xs text-slate-500">
                5.5 Katha · 10-Storey (3 Flats/Floor, 1,200 sq ft) · Saf Kabla Ready
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="text-xs text-slate-500">Sell-Through Progress</div>
              <div className="text-sm font-bold text-slate-900">{soldPct}% Allocated</div>
            </div>
            <div className="h-2.5 w-32 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-emerald-600 transition-all"
                style={{ width: `${soldPct}%` }}
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
