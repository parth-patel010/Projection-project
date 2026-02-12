import React, { useMemo, useState } from "react";
import { Link } from "wouter";
import { ArrowLeft, BadgeCheck, Loader2, UserPlus2 } from "lucide-react";
import { TacticalShell } from "@/components/TacticalShell";
import { Seo } from "@/components/Seo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

export default function Signup() {
  const { toast } = useToast();

  const [name, setName] = useState("");
  const [unit, setUnit] = useState("");
  const [email, setEmail] = useState("");
  const [isPending, setIsPending] = useState(false);

  const canSubmit = useMemo(() => {
    return name.trim().length > 1 && unit.trim().length > 1 && email.includes("@");
  }, [name, unit, email]);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsPending(true);

    window.setTimeout(() => {
      setIsPending(false);
      toast({
        title: "Access request captured",
        description:
          "This is a UI-only MVP. Wire this form to your onboarding/auth flow (e.g., provider signup) when backend is ready.",
      });
    }, 800);
  }

  return (
    <TacticalShell variant="page">
      <Seo
        title="Join Mission — Operation Sindoor"
        description="Request access to Operation Sindoor mission control."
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
            data-testid="signup-back"
          >
            <ArrowLeft className="h-4 w-4" />
            Return to Brief
          </Link>

          <div className="mt-6">
            <h1 className="font-display text-3xl sm:text-4xl leading-tight" data-testid="signup-title">
              Join Mission
            </h1>
            <p className="mt-2 text-sm text-muted-foreground" data-testid="signup-subtitle">
              Submit a clearance request. You’ll receive instructions once verified.
            </p>

            <div className="mt-8 glass-panel rounded-3xl p-5 sm:p-6 md:p-7" data-testid="signup-card">
              <form onSubmit={onSubmit} className="space-y-4" data-testid="signup-form">
                <div className="space-y-2">
                  <Label htmlFor="name" data-testid="signup-name-label">
                    Full Name
                  </Label>
                  <Input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., A. Sharma"
                    className="h-12 rounded-2xl bg-background/40"
                    data-testid="signup-name"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="unit" data-testid="signup-unit-label">
                    Unit / Team
                  </Label>
                  <Input
                    id="unit"
                    value={unit}
                    onChange={(e) => setUnit(e.target.value)}
                    placeholder="e.g., Recon & Signals"
                    className="h-12 rounded-2xl bg-background/40"
                    data-testid="signup-unit"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" data-testid="signup-email-label">
                    Contact Email
                  </Label>
                  <Input
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@domain.com"
                    className="h-12 rounded-2xl bg-background/40"
                    data-testid="signup-email"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={!canSubmit || isPending}
                  className={cn(
                    "w-full h-12 rounded-2xl font-semibold",
                    "bg-gradient-to-r from-destructive to-destructive/85 text-destructive-foreground",
                    "shadow-lg shadow-black/20",
                    "hover:shadow-xl hover:-translate-y-0.5",
                    "active:translate-y-0",
                    "transition-all duration-300",
                  )}
                  data-testid="signup-submit"
                  onClick={() => {}}
                >
                  <span className="inline-flex items-center gap-2">
                    {isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <UserPlus2 className="h-4 w-4" />}
                    {isPending ? "Submitting…" : "Request Clearance"}
                  </span>
                </Button>

                <div className="pt-2 flex items-start gap-2 text-xs text-muted-foreground" data-testid="signup-note">
                  <BadgeCheck className="h-4 w-4 text-accent mt-0.5" />
                  <p>
                    By submitting, you acknowledge that access is controlled and subject to verification. This app does
                    not store local credentials.
                  </p>
                </div>

                <div className="pt-1 text-sm text-muted-foreground" data-testid="signup-footer">
                  Already have access?{" "}
                  <Link href="/login" className="text-accent hover:underline" data-testid="signup-to-login">
                    Command Access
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
