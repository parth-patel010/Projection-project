import React from "react";
import { Link, useLocation } from "wouter";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useThemeMode } from "@/components/ThemeProvider";
import logoImg from "@assets/operation-logo_1770871814589.png";

export function TacticalShell(props: {
  children: React.ReactNode;
  variant?: "hero" | "page";
}) {
  const { theme, toggle } = useThemeMode();
  const [location] = useLocation();

  return (
    <div
      className={cn(
        "min-h-screen bg-background text-foreground",
        props.variant === "page" && "tactical-grid",
      )}
      data-testid="app-shell"
    >
      <header
        className={cn(
          "absolute top-0 left-0 right-0 z-50 w-full",
          "bg-transparent py-4",
        )}
        data-testid="top-nav"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between w-full">
              <Link
                href="/"
                className="flex items-center gap-3 group"
                data-testid="nav-logo"
              >
                <img 
                  src={logoImg} 
                  alt="Operation Sindoor Logo" 
                  className="h-20 w-auto object-contain brightness-0 invert" 
                />
              </Link>

              <div className="flex items-center gap-8">
                <nav className="hidden md:flex items-center gap-6">
                  <Link href="/" className="text-sm font-medium text-white hover:text-[#D4AF37] uppercase transition-colors font-display">Home</Link>
                  <a href="#about-operation" className="text-sm font-medium text-white hover:text-[#D4AF37] uppercase transition-colors font-display">About</a>
                  <a href="#operations" className="text-sm font-medium text-white hover:text-[#D4AF37] uppercase transition-colors font-display">Operations</a>
                  <a href="#logistics" className="text-sm font-medium text-white hover:text-[#D4AF37] uppercase transition-colors font-display">Logistics</a>
                  <a href="#contact" className="text-sm font-medium text-white hover:text-[#D4AF37] uppercase transition-colors font-display">Contact</a>
                </nav>

                <div className="flex items-center gap-4">
                  <Link href="/login" className="text-sm font-medium text-white hover:text-[#D4AF37] uppercase transition-colors font-display">
                    Sign In
                  </Link>
                </div>
              </div>
            </div>
        </div>
      </header>

      <main>{props.children}</main>

      <footer className="border-t border-border/60 bg-background/30" data-testid="footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            <div className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} Operation Sindoor — Mission Control Interface
            </div>
            <div className="text-xs text-muted-foreground/80">
              Built for rapid coordination • Secure by design
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
