import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { AnimateUIProvider } from "@animate-ui/react/provider";
import {
  BarChart3,
  Building2,
  CreditCard,
  LogOut,
  Menu,
  Search,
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
import { CommandPalette, type AdminTabId } from "@/components/CommandPalette";
import { LoginView } from "@/components/LoginView";
import { OverviewView } from "@/components/OverviewView";
import { ClientsView } from "@/components/ClientsView";
import { ProjectsView } from "@/components/ProjectsView";
import { PaymentsView } from "@/components/PaymentsView";
import { AuditView } from "@/components/AuditView";

const NAV_ITEMS: { id: AdminTabId; label: string; icon: typeof BarChart3 }[] = [
  { id: "overview", label: "Analytics", icon: BarChart3 },
  { id: "clients", label: "Clients & CRM", icon: Users },
  { id: "projects", label: "Projects & Shares", icon: Building2 },
  { id: "payments", label: "Payments", icon: CreditCard },
  { id: "audit", label: "Audit Logs", icon: ShieldAlert },
];

export function App() {
  const [user, setUser] = useState<AdminUser | null>(null);
  const [checking, setChecking] = useState(true);
  const [tab, setTab] = useState<AdminTabId>("overview");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [confirmLogoutOpen, setConfirmLogoutOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);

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

  const activeNavLabel = NAV_ITEMS.find((n) => n.id === tab)?.label ?? "Dashboard";

  const SidebarContent = () => (
    <>
      <div>
        <div className="mb-7 flex items-center gap-3 px-2">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-xs font-bold text-white ring-1 ring-white/15">
            BZ
          </div>
          <div className="min-w-0">
            <div className="truncate text-sm font-semibold tracking-tight text-white">
              BIN ZAMAN
            </div>
            <div className="truncate text-[11px] text-slate-400">
              Operations Console
            </div>
          </div>
        </div>

        <div className="mb-2 px-2 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
          Workspace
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
                className={`relative flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? "text-white"
                    : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
                }`}
              >
                {active && (
                  <motion.div
                    layoutId="activeNavPill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-white/12 ring-1 ring-white/15"
                  />
                )}
                <Icon className="relative z-10 h-4 w-4 shrink-0" />
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-3.5">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-500/20 text-xs font-semibold text-indigo-200 ring-1 ring-indigo-400/30">
            {initials}
          </div>
          <div className="min-w-0 flex-1">
            <div className="truncate text-xs font-semibold text-white">
              {user?.full_name}
            </div>
            <div className="truncate text-[11px] text-slate-400">
              {user?.role_name}
            </div>
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-medium text-emerald-300">
            <ShieldCheck className="h-3 w-3" />
            {user?.totp_enabled ? "2FA Active" : "Protected"}
          </span>
          <button
            type="button"
            onClick={() => setConfirmLogoutOpen(true)}
            className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs text-slate-400 transition-colors hover:bg-white/10 hover:text-red-300 cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" /> Sign Out
          </button>
        </div>
      </div>
    </>
  );

  return (
    <AnimateUIProvider>
      {checking ? (
        <div className="flex min-h-screen items-center justify-center bg-slate-50 text-sm text-slate-500">
          Verifying session...
        </div>
      ) : !user ? (
        <LoginView onSuccess={setUser} />
      ) : (
        <div className="flex min-h-screen w-full flex-col bg-slate-50 md:flex-row">
          {/* Mobile Drawer */}
          <AnimatePresence>
            {mobileNavOpen && (
              <div className="fixed inset-0 z-40 flex md:hidden">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
                  onClick={() => setMobileNavOpen(false)}
                />
                <motion.aside
                  initial={{ x: "-100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "-100%" }}
                  transition={{ type: "spring", stiffness: 360, damping: 34 }}
                  className="relative z-50 flex w-72 max-w-[85vw] flex-col justify-between bg-[#0b1120] p-4 shadow-2xl"
                >
                  <SidebarContent />
                </motion.aside>
              </div>
            )}
          </AnimatePresence>

          {/* Desktop Obsidian Sidebar */}
          <aside className="hidden w-64 shrink-0 flex-col justify-between bg-[#0b1120] p-4 md:flex">
            <SidebarContent />
          </aside>

          {/* Main Workspace */}
          <div className="flex min-w-0 flex-1 flex-col">
            <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-slate-200/80 bg-white/85 px-5 py-3 backdrop-blur-md md:px-8">
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  className="md:hidden"
                  onClick={() => setMobileNavOpen((v) => !v)}
                  aria-label="Toggle menu"
                >
                  {mobileNavOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
                </Button>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="font-medium text-slate-900">Bin Zaman Admin</span>
                  <span>/</span>
                  <span>{activeNavLabel}</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setCmdOpen(true)}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800 cursor-pointer"
                >
                  <Search className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Quick Command...</span>
                  <kbd className="rounded bg-white px-1.5 py-0.5 font-mono text-[10px] text-slate-400 ring-1 ring-slate-200">
                    ⌘K
                  </kbd>
                </button>
                <Badge variant={isDemoMode() ? "warning" : "success"}>
                  {isDemoMode() ? "Preview Mode" : "Live MySQL"}
                </Badge>
              </div>
            </header>

            <main className="flex-1 p-5 md:p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={tab}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                >
                  {tab === "overview" && <OverviewView />}
                  {tab === "clients" && <ClientsView />}
                  {tab === "projects" && <ProjectsView />}
                  {tab === "payments" && <PaymentsView />}
                  {tab === "audit" && <AuditView />}
                </motion.div>
              </AnimatePresence>
            </main>
          </div>

          <CommandPalette
            open={cmdOpen}
            onOpenChange={setCmdOpen}
            onNavigate={setTab}
          />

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
