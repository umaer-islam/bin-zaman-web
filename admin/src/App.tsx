import { useEffect, useState } from "react";
import { AnimateUIProvider } from "@animate-ui/react/provider";
import {
  BarChart3,
  Building2,
  CreditCard,
  LogOut,
  ShieldAlert,
  Users,
} from "lucide-react";
import { apiRequest, isDemoMode, setCsrfToken } from "@/lib/api";
import { AdminUser } from "@/types";
import { Button } from "@/components/ui/button";
import { LoginView } from "@/components/LoginView";
import { OverviewView } from "@/components/OverviewView";
import { ClientsView } from "@/components/ClientsView";
import { ProjectsView } from "@/components/ProjectsView";
import { PaymentsView } from "@/components/PaymentsView";
import { AuditView } from "@/components/AuditView";

type TabId = "overview" | "clients" | "projects" | "payments" | "audit";

const NAV_ITEMS: { id: TabId; label: string; icon: typeof BarChart3 }[] = [
  { id: "overview", label: "Analytics", icon: BarChart3 },
  { id: "clients", label: "Clients & CRM", icon: Users },
  { id: "projects", label: "Projects & Shares", icon: Building2 },
  { id: "payments", label: "Payments", icon: CreditCard },
  { id: "audit", label: "Audit Logs", icon: ShieldAlert },
];

export function App() {
  const [user, setUser] = useState<AdminUser | null>(null);
  const [checking, setChecking] = useState(true);
  const [tab, setTab] = useState<TabId>("overview");

  useEffect(() => {
    apiRequest<{ user: AdminUser; csrf_token: string }>("/auth/me")
      .then((res) => {
        setUser(res.user);
        setCsrfToken(res.csrf_token);
      })
      .catch(() => setUser(null))
      .finally(() => setChecking(false));
  }, []);

  async function handleLogout() {
    await apiRequest("/auth/logout", { method: "POST" }).catch(() => undefined);
    setCsrfToken("");
    setUser(null);
  }

  return (
    <AnimateUIProvider>
      {checking ? (
        <div className="flex min-h-screen items-center justify-center text-sm text-slate-500">
          Verifying session...
        </div>
      ) : !user ? (
        <LoginView onSuccess={setUser} />
      ) : (
        <div className="flex min-h-screen flex-col md:flex-row">
          <aside className="flex w-full flex-col justify-between border-b border-slate-200 bg-white p-4 md:w-64 md:border-r md:border-b-0">
            <div>
              <div className="mb-6 px-2">
                <div className="text-sm font-bold tracking-tight text-[#172b3e]">
                  BIN ZAMAN GROUP
                </div>
                <div className="text-[11px] text-slate-500">
                  Operations &amp; CRM Portal
                </div>
              </div>
              <nav className="flex flex-wrap gap-1 md:flex-col">
                {NAV_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const active = tab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setTab(item.id)}
                      className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors cursor-pointer ${
                        active
                          ? "bg-[#172b3e] text-white"
                          : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      {item.label}
                    </button>
                  );
                })}
              </nav>
            </div>
            <div className="mt-6 border-t border-slate-200 pt-4">
              <div className="mb-2 px-2">
                <div className="truncate text-xs font-semibold text-slate-900">
                  {user.full_name}
                </div>
                <div className="truncate text-[11px] text-slate-500">
                  {user.role_name}
                </div>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="w-full justify-start"
                onClick={handleLogout}
              >
                <LogOut className="h-3.5 w-3.5" /> Sign Out
              </Button>
            </div>
          </aside>

          <main className="flex-1 p-5 md:p-8">
            {isDemoMode() && (
              <div className="mb-5 rounded-lg border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs text-amber-900">
                <strong>Vercel Preview Mode:</strong> Running with interactive sample data. Production on{" "}
                <code>admin.binzamangroup.com</code> connects to your cPanel PHP 8.1 + MySQL API.
              </div>
            )}
            {tab === "overview" && <OverviewView />}
            {tab === "clients" && <ClientsView />}
            {tab === "projects" && <ProjectsView />}
            {tab === "payments" && <PaymentsView />}
            {tab === "audit" && <AuditView />}
          </main>
        </div>
      )}
    </AnimateUIProvider>
  );
}

export default App;
