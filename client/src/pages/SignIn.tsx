import React, { useState } from "react";
import { Link, useLocation } from "wouter";
import { TacticalShell } from "@/components/TacticalShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldAlert, LockKeyhole } from "lucide-react";

export default function SignIn() {
  const [, setLocation] = useLocation();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username && password) {
      setLocation("/dashboard");
    }
  };

  return (
    <TacticalShell variant="page">
      <div className="min-h-[80vh] flex items-center justify-center px-4 py-24">
        <Card className="w-full max-w-md bg-black/40 border-white/10 backdrop-blur-md rounded-none">
          <CardHeader className="space-y-1 text-center border-b border-white/5 pb-8">
            <div className="flex justify-center mb-4">
              <div className="p-3 bg-[#D4AF37]/10 border border-[#D4AF37]/20 rounded-full">
                <LockKeyhole className="w-8 h-8 text-[#D4AF37]" />
              </div>
            </div>
            <CardTitle className="text-2xl font-black text-white uppercase tracking-widest">Command Access</CardTitle>
            <CardDescription className="text-white/40 uppercase text-[10px] tracking-[0.3em] font-bold">
              Secure Terminal Authentication
            </CardDescription>
          </CardHeader>
          <form onSubmit={handleLogin}>
            <CardContent className="space-y-6 pt-8">
              <div className="space-y-2">
                <Label htmlFor="id" className="text-[#D4AF37] uppercase text-[10px] font-black tracking-widest">Service ID</Label>
                <Input 
                  id="id" 
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="OPS-XXXX-XXXX" 
                  className="bg-white/5 border-white/10 text-white rounded-none focus:border-[#D4AF37] transition-colors"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="pass" className="text-[#D4AF37] uppercase text-[10px] font-black tracking-widest">Access Code</Label>
                <Input 
                  id="pass" 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••" 
                  className="bg-white/5 border-white/10 text-white rounded-none focus:border-[#D4AF37] transition-colors"
                />
              </div>
              <div className="flex items-center gap-2 p-3 bg-red-950/20 border border-red-900/30 text-red-500 text-[10px] uppercase font-bold tracking-wider">
                <ShieldAlert className="w-4 h-4" />
                Unauthorized access is strictly monitored
              </div>
            </CardContent>
            <CardFooter className="flex flex-col gap-4 pb-8">
              <Button type="submit" className="w-full bg-[#D4AF37] hover:bg-[#B8860B] text-black font-bold h-12 rounded-none uppercase tracking-widest">
                Establish Link
              </Button>
              <div className="text-center">
                <Link href="/" className="text-white/40 hover:text-white text-[10px] uppercase tracking-widest transition-colors">
                  Return to Surface
                </Link>
              </div>
            </CardFooter>
          </form>
        </Card>
      </div>
    </TacticalShell>
  );
}
