import { useState } from "react";
import { ShieldCheck, Lock } from "lucide-react";
import { apiRequest, isDemoMode, setCsrfToken } from "@/lib/api";
import { AdminUser } from "@/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
    <div className="flex min-h-screen items-center justify-center bg-slate-100 p-4">
      <Card className="w-full max-w-md border-slate-200 shadow-lg">
        <CardHeader className="space-y-2 pb-4 text-center">
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-[#172b3e] text-white">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <CardTitle className="text-lg">Bin Zaman Group — Admin Portal</CardTitle>
          <p className="text-xs text-slate-500">
            Secure Operations, CRM &amp; Analytics (`admin.binzamangroup.com`)
          </p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-700">Email</label>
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
            <Button type="submit" className="w-full" disabled={loading}>
              <Lock className="h-4 w-4" />
              {loading ? "Authenticating..." : requiresTotp ? "Verify 2FA & Enter" : "Sign In"}
            </Button>
            {isDemoMode() && (
              <Button
                type="button"
                variant="outline"
                className="w-full"
                disabled={loading}
                onClick={handleDemoEnter}
              >
                Enter Interactive Demo Preview
              </Button>
            )}
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
