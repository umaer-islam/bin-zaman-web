import { useEffect, useState } from "react";
import { AnimateUIProvider } from "@animate-ui/react/provider";
import {
  BarChart3,
  Building2,
  CreditCard,
  LogOut,
  Menu,
  ShieldAlert,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";
import { apiRequest, isDemoMode, setCsrfToken } from "@/lib/api";
import { AdminUser } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/dialog";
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
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [confirmLogoutOpen, setConfirmLogoutOpen] = useState(false);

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
    setConfirmLogoutOpen(false);
  }

  const initials = (user?.full_name || "BZ")
    .split(" ")
    .slice(0, 2)
    .map((p) => p[0])
    .join("")
    .toUpperCase();

  const SidebarContent = () => (
    <>
      <div>
        <div className="mb-6 flex items-center gap-2.5 px-2">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#172b3e] text-xs font-bold text-white">
            BZ
          </div>
          <div className="min-w-0">
            <div className="truncate text-sm font-bold tracking-tight text-[#172b3e]">
              BIN ZAMAN GROUP
            </div>
            <div className="truncate text-[11px] text-slate-500">
              Operations &amp; CRM Portal
            </div>
          </div>
        </div>
        <nav className="flex flex-col gap-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setTab(item.id);
                  setMobileNavOpen(false);
                }}
                className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? "bg-[#172b3e] text-white shadow-xs"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50/70 p-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#172b3e]/10 text-xs font-semibold text-[#172b3e]">
            {initials}
          </div>
          <div className="min-w-0 flex-1">
            <div className="truncate text-xs font-semibold text-slate-900">
              {user?.full_name}
            </div>
            <div className="truncate text-[11px] text-slate-500">
              {user?.role_name}
            </div>
          </div>
        </div>
        <div className="mt-2.5 flex items-center justify-between gap-2">
          <Badge variant={user?.totp_enabled ? "success" : "secondary"} className="text-[10px]">
            <ShieldCheck className="mr-1 h-3 w-3" />
            {user?.totp_enabled ? "2FA Active" : "Standard Auth"}
          </Badge>
          <Button
            variant="ghost"
            size="sm"
            className="h-7 px-2 text-xs text-slate-600 hover:text-red-600"
            onClick={() => setConfirmLogoutOpen(true)}
          >
            <LogOut className="h-3.5 w-3.5" /> Sign Out
          </Button>
        </div>
      </div>
    </>
  );

  return (
    <AnimateUIProvider>
      {checking ? (
        <div className="flex min-h-screen items-center justify-center text-sm text-slate-500">
          Verifying session...
        </div>
      ) : !user ? (
        <LoginView onSuccess={setUser} />
      ) : (
        <div className="flex min-h-screen w-full flex-col bg-slate-50 md:flex-row">
          {/* Mobile Header */}
          <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 md:hidden">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#172b3e] text-xs font-bold text-white">
                BZ
              </div>
              <span className="text-sm font-bold text-[#172b3e]">BIN ZAMAN ADMIN</span>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setMobileNavOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {mobileNavOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </Button>
          </header>

          {/* Mobile Drawer */}
          {mobileNavOpen && (
            <div className="fixed inset-0 z-40 flex md:hidden">
              <div
                className="fixed inset-0 bg-slate-950/40"
                onClick={() => setMobileNavOpen(false)}
              />
              <aside className="relative z-50 flex w-72 max-w-[85vw] flex-col justify-between bg-white p-4 shadow-xl">
                <SidebarContent />
              </aside>
            </div>
          )}

          {/* Desktop Sidebar */}
          <aside className="hidden w-64 shrink-0 flex-col justify-between border-r border-slate-200 bg-white p-4 md:flex">
            <SidebarContent />
          </aside>

          <main className="min-w-0 flex-1 p-5 md:p-8">
            {isDemoMode() && (
              <div className="mb-5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs text-amber-900">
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

          <ConfirmDialog
            open={confirmLogoutOpen}
            onOpenChange={setConfirmLogoutOpen}
            title="Sign out of Admin Portal?"
            description="Your current session will be closed and any unsaved form edits will be lost."
            confirmLabel="Sign Out"
            variant="destructive"
            onConfirm={handleLogout}
          />
        </div>
      )}
    </AnimateUIProvider>
  );
}

export default App;
