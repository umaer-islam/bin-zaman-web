import { useState } from "react";
import { motion } from "motion/react";
import { ShieldCheck, Lock, ArrowRight, Building2, Database, BarChart3 } from "lucide-react";
import { apiRequest, isDemoMode, setCsrfToken } from "@/lib/api";
import { AdminUser } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface LoginViewProps {
  onSuccess: (user: AdminUser) => void;
}

export function LoginView({ onSuccess }: LoginViewProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [totpCode, setTotpCode] = useState("");
  const [requiresTotp, setRequiresTotp] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await apiRequest<{
        requires_totp?: boolean;
        user?: AdminUser;
        csrf_token?: string;
      }>("/auth/login", {
        method: "POST",
        body: JSON.stringify({
          email,
          password,
          ...(requiresTotp ? { totp_code: totpCode } : {}),
        }),
      });

      if (res.requires_totp) {
        setRequiresTotp(true);
      } else if (res.user && res.csrf_token) {
        setCsrfToken(res.csrf_token);
        onSuccess(res.user);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign in failed");
    } finally {
      setLoading(false);
    }
  }

  async function handleDemoEnter() {
    setError("");
    setLoading(true);
    try {
      const res = await apiRequest<{ user: AdminUser; csrf_token: string }>("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email: "admin@binzamangroup.com", password: "demo" }),
      });
      setCsrfToken(res.csrf_token);
      onSuccess(res.user);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Left Enterprise Showcase Panel */}
      <div className="relative hidden flex-col justify-between overflow-hidden bg-[#0b1120] p-12 text-white lg:flex">
        <div className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl" />
        <div className="pointer-events-none absolute right-0 bottom-0 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl" />

        <div className="relative flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 font-bold tracking-tight ring-1 ring-white/15">
            BZ
          </div>
          <div>
            <div className="text-sm font-semibold tracking-wide">BIN ZAMAN GROUP</div>
            <div className="text-xs text-slate-400">Enterprise Operations &amp; CRM</div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="relative max-w-md space-y-6"
        >
          <h1 className="text-3xl font-semibold tracking-tight text-white">
            Command center for land shares, client ledgers, and analytics.
          </h1>
          <p className="text-sm leading-relaxed text-slate-400">
            Built for 100,000+ client records, transaction-safe Saf Kabla share allocations,
            private legal document vaults, and real-time revenue reporting.
          </p>
          <div className="grid grid-cols-3 gap-3 pt-2">
            <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
              <Database className="mb-2 h-4 w-4 text-emerald-400" />
              <div className="text-xs font-medium text-white">100k+ Ready</div>
              <div className="text-[11px] text-slate-400">Indexed MySQL</div>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
              <Building2 className="mb-2 h-4 w-4 text-indigo-400" />
              <div className="text-xs font-medium text-white">Share Matrix</div>
              <div className="text-[11px] text-slate-400">Row-Locked</div>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
              <BarChart3 className="mb-2 h-4 w-4 text-amber-400" />
              <div className="text-xs font-medium text-white">Live KPIs</div>
              <div className="text-[11px] text-slate-400">Audit &amp; Export</div>
            </div>
          </div>
        </motion.div>

        <div className="relative text-xs text-slate-500">
          admin.binzamangroup.com · Protected by RBAC, CSRF &amp; Immutable Audit Logging
        </div>
      </div>

      {/* Right Sign-In Panel */}
      <div className="flex items-center justify-center bg-slate-50 p-6 sm:p-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm"
        >
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-slate-900">Sign in to Admin</h2>
              <p className="text-xs text-slate-500">
                Enter your authorized staff credentials
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-700">Work Email</label>
              <Input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@binzamangroup.com"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-700">Password</label>
              <Input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
              />
            </div>
            {requiresTotp && (
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-700">
                  2FA Authenticator Code
                </label>
                <Input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  required
                  value={totpCode}
                  onChange={(e) => setTotpCode(e.target.value)}
                  placeholder="6-digit TOTP code"
                />
              </div>
            )}
            {error && (
              <p className="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700">
                {error}
              </p>
            )}
            <Button type="submit" className="h-10 w-full bg-slate-900 hover:bg-slate-800" disabled={loading}>
              <Lock className="h-4 w-4" />
              {loading ? "Authenticating..." : requiresTotp ? "Verify 2FA & Enter" : "Sign In"}
            </Button>
            {isDemoMode() && (
              <Button
                type="button"
                variant="outline"
                className="h-10 w-full"
                disabled={loading}
                onClick={handleDemoEnter}
              >
                Enter Interactive Demo Preview
                <ArrowRight className="h-4 w-4" />
              </Button>
            )}
          </form>
        </motion.div>
      </div>
    </div>
  );
}
