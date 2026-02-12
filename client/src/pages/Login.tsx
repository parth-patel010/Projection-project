import React, { useMemo, useState } from "react";
import { Link } from "wouter";
import { ArrowLeft, KeyRound, Loader2, Shield } from "lucide-react";
import { TacticalShell } from "@/components/TacticalShell";
import { Seo } from "@/components/Seo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { useHealth } from "@/hooks/use-health";

export default function Login() {
  const { toast } = useToast();
  const { data: health, isLoading: healthLoading, error: healthError, refetch } = useHealth();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isPending, setIsPending] = useState(false);

  const canSubmit = useMemo(() => username.trim().length > 0 && password.length > 0, [username, password]);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsPending(true);

    // No local auth: simulate handoff to provider.
    window.setTimeout(() => {
      setIsPending(false);
      toast({
        title: "Command access is provider-managed",
        description:
          "This MVP does not implement local login. Wire this button to your auth provider (e.g., Replit Auth).",
      });
    }, 700);
  }

  return (
    <TacticalShell variant="page">
      <Seo
        title="Command Access — Operation Sindoor"
        description="Secure command access to Operation Sindoor mission control."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="max-w-xl">
          <Link
            href="/"
            className={cn(
              "inline-flex items-center gap-2 text-sm",
              "text-muted-foreground hover:text-foreground",
              "transition-colors",
            )}
            data-testid="login-back"
          >
            <ArrowLeft className="h-4 w-4" />
            Return to Brief
          </Link>

          <div className="mt-6">
            <div className="flex items-center gap-3">
              <div className="h-11 w-11 rounded-2xl grid place-items-center bg-gradient-to-br from-accent/25 to-transparent border border-accent/20 shadow-lg shadow-black/10">
                <Shield className="h-5 w-5 text-accent" />
              </div>
              <div>
                <h1 className="font-display text-3xl sm:text-4xl leading-tight" data-testid="login-title">
                  Command Access
                </h1>
                <p className="mt-1 text-sm text-muted-foreground" data-testid="login-subtitle">
                  Authenticate to open mission control. Tactical UI only — no local password storage.
                </p>
              </div>
            </div>

            <div className="mt-8 glass-panel rounded-3xl p-5 sm:p-6 md:p-7" data-testid="login-card">
              <div className="flex items-center justify-between gap-3">
                <div className="text-xs tracking-[0.32em] uppercase text-muted-foreground">
                  System handshake
                </div>
                <div className="flex items-center gap-2">
                  {healthLoading ? (
                    <span className="inline-flex items-center gap-2 text-xs text-muted-foreground" data-testid="health-loading">
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Checking…
                    </span>
                  ) : healthError ? (
                    <button
                      type="button"
                      onClick={() => refetch()}
                      className="text-xs text-destructive hover:underline"
                      data-testid="health-retry"
                    >
                      Health check failed — retry
                    </button>
                  ) : (
                    <span className="inline-flex items-center gap-2 text-xs text-muted-foreground" data-testid="health-ok">
                      <span className="h-2 w-2 rounded-full bg-[rgb(34_197_94)]" />
                      {health?.ok ? "Online" : "Unknown"}
                    </span>
                  )}
                </div>
              </div>

              <form onSubmit={onSubmit} className="mt-6 space-y-4" data-testid="login-form">
                <div className="space-y-2">
                  <Label htmlFor="username" data-testid="login-username-label">
                    Callsign
                  </Label>
                  <Input
                    id="username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="e.g., FALCON-7"
                    className="h-12 rounded-2xl bg-background/40"
                    data-testid="login-username"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password" data-testid="login-password-label">
                    Access Code
                  </Label>
                  <Input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="h-12 rounded-2xl bg-background/40"
                    data-testid="login-password"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={!canSubmit || isPending}
                  className={cn(
                    "w-full h-12 rounded-2xl font-semibold",
                    "bg-gradient-to-r from-accent to-accent/85 text-accent-foreground",
                    "shadow-lg shadow-black/20",
                    "hover:shadow-xl hover:-translate-y-0.5",
                    "active:translate-y-0",
                    "transition-all duration-300",
                  )}
                  data-testid="login-submit"
                  onClick={() => {}}
                >
                  <span className="inline-flex items-center gap-2">
                    {isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <KeyRound className="h-4 w-4" />}
                    {isPending ? "Verifying…" : "Enter Command Center"}
                  </span>
                </Button>

                <div className="pt-2 text-sm text-muted-foreground" data-testid="login-footer">
                  Need clearance?{" "}
                  <Link href="/signup" className="text-accent hover:underline" data-testid="login-to-signup">
                    Join Mission
                  </Link>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </TacticalShell>
  );
}
