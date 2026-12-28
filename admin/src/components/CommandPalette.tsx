import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  BarChart3,
  Building2,
  CreditCard,
  Download,
  Search,
  ShieldAlert,
  Users,
} from "lucide-react";
import { getExportUrl } from "@/lib/api";

export type AdminTabId = "overview" | "clients" | "projects" | "payments" | "audit";

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onNavigate: (tab: AdminTabId) => void;
}

export function CommandPalette({
  open,
  onOpenChange,
  onNavigate,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
      } else if (e.key === "Escape" && open) {
        onOpenChange(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange]);

  const actions = [
    { id: "overview", label: "Go to Executive Analytics", icon: BarChart3, run: () => onNavigate("overview") },
    { id: "clients", label: "Go to Clients & CRM Database", icon: Users, run: () => onNavigate("clients") },
    { id: "projects", label: "Go to Projects & Share Matrix", icon: Building2, run: () => onNavigate("projects") },
    { id: "payments", label: "Go to Payments & Receipts", icon: CreditCard, run: () => onNavigate("payments") },
    { id: "audit", label: "Go to Security Audit Logs", icon: ShieldAlert, run: () => onNavigate("audit") },
    { id: "exp-clients", label: "Export Clients CSV", icon: Download, run: () => window.open(getExportUrl("clients"), "_blank") },
    { id: "exp-payments", label: "Export Payments CSV", icon: Download, run: () => window.open(getExportUrl("payments"), "_blank") },
  ].filter((a) => a.label.toLowerCase().includes(query.toLowerCase()));

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/50 pt-[14vh] backdrop-blur-xs"
          onClick={() => onOpenChange(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="w-[calc(100%-2rem)] max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
          >
            <div className="flex items-center gap-2.5 border-b border-slate-100 px-4 py-3">
              <Search className="h-4 w-4 text-slate-400" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or jump to section..."
                className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
              />
              <kbd className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] text-slate-500">
                ESC
              </kbd>
            </div>
            <div className="max-h-72 overflow-y-auto p-2">
              {actions.length === 0 ? (
                <div className="py-8 text-center text-xs text-slate-500">
                  No matching commands.
                </div>
              ) : (
                actions.map((action) => {
                  const Icon = action.icon;
                  return (
                    <button
                      key={action.id}
                      type="button"
                      onClick={() => {
                        action.run();
                        onOpenChange(false);
                        setQuery("");
                      }}
                      className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-950 cursor-pointer"
                    >
                      <Icon className="h-4 w-4 text-slate-500" />
                      <span>{action.label}</span>
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
