import { useQuery, useMutation } from "@tanstack/react-query";
import { Profile, insertProfileSchema } from "@shared/schema";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SidebarProvider, SidebarTrigger, Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton } from "@/components/ui/sidebar";
import { LayoutDashboard, User, MessageSquare, ShieldCheck, Target, LogOut, Radar, ShieldAlert, Crosshair, Edit3, Save, X, Globe, Instagram, Facebook, Twitter, Link as LinkIcon, Upload } from "lucide-react";
import { useLocation } from "wouter";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl,FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  
  const { data: profile, isLoading } = useQuery<Profile>({
    queryKey: ["/api/profile"],
  });

  const mutation = useMutation({
    mutationFn: async (values: Partial<Profile>) => {
      const res = await apiRequest("PATCH", "/api/profile", values);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/profile"] });
      setIsEditing(false);
      toast({
        title: "PROFILE UPDATED",
        description: "OPERATIVE DATA SYNCHRONIZED SUCCESSFULLY.",
      });
    },
  });

  const form = useForm({
    resolver: zodResolver(insertProfileSchema.partial()),
    defaultValues: {
      name: profile?.name || "",
      bio: profile?.bio || "",
      imageUrl: profile?.imageUrl || "",
      socialLinks: {
        linkedin: profile?.socialLinks?.linkedin || "",
        instagram: profile?.socialLinks?.instagram || "",
        facebook: profile?.socialLinks?.facebook || "",
        x: profile?.socialLinks?.x || "",
      }
    },
  });

  // Re-sync form when profile data loads
  useState(() => {
    if (profile) {
      form.reset({
        name: profile.name,
        bio: profile.bio,
        imageUrl: profile.imageUrl || "",
        socialLinks: profile.socialLinks,
      });
    }
  });

  if (isLoading) return <div className="flex items-center justify-center h-screen bg-black text-primary font-mono animate-pulse">ESTABLISHING SECURE CONNECTION...</div>;

  const style = {
    "--sidebar-width": "18rem",
  };

  const handleSocialClick = (url?: string) => {
    if (url) window.open(url.startsWith('http') ? url : `https://${url}`, '_blank');
  };

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full bg-zinc-950 font-mono uppercase tracking-wider text-zinc-300">
        <Sidebar collapsible="icon">
          <SidebarContent className="bg-zinc-900 border-r border-zinc-800">
            <SidebarGroup>
              <div className="p-4 mb-4 border-b border-zinc-800 flex items-center gap-3">
                <div className="w-8 h-8 bg-primary/20 border border-primary flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5 text-primary" />
                </div>
                <h1 className="text-sm font-bold text-primary tracking-[0.2em] group-data-[collapsible=icon]:hidden">STRATCOM HQ</h1>
              </div>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton data-testid="link-dashboard" className="text-zinc-400 hover:text-primary hover:bg-primary/10 transition-colors">
                      <LayoutDashboard className="w-5 h-5 mr-2" />
                      <span>SITUATION ROOM</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton data-testid="link-profile" className="text-zinc-400 hover:text-primary hover:bg-primary/10 transition-colors">
                      <User className="w-5 h-5 mr-2" />
                      <span>OPERATIVE FILE</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton data-testid="button-comm" className="text-zinc-400 hover:text-primary hover:bg-primary/10 transition-colors">
                      <MessageSquare className="w-5 h-5 mr-2" />
                      <span>COMMS HUB</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>

        <div className="flex-1 flex flex-col overflow-hidden">
          <header className="h-16 border-b border-zinc-800 flex items-center justify-between px-6 bg-zinc-950/80 backdrop-blur-md sticky top-0 z-50">
            <div className="flex items-center gap-6">
              <SidebarTrigger data-testid="button-sidebar-toggle" />
              <div className="hidden md:flex items-center gap-3 border-l border-zinc-800 pl-6">
                <Radar className="w-4 h-4 text-primary animate-spin" />
                <span className="text-[10px] font-bold tracking-[0.3em] text-zinc-500">GRID SECTOR: 7-DELTA-NINER</span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="hidden sm:flex items-center gap-2 px-3 py-1 border border-zinc-800 bg-zinc-900/50 rounded-none">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-[10px] font-bold">UPLINK ACTIVE</span>
              </div>
              <Button 
                variant="ghost" 
                size="sm" 
                className="text-zinc-400 hover:text-destructive hover:bg-destructive/10 rounded-none border border-transparent hover:border-destructive/20"
                onClick={() => setLocation("/")}
              >
                <LogOut className="w-4 h-4 mr-2" />
                DISCONNECT
              </Button>
            </div>
          </header>

          <main className="flex-1 overflow-y-auto p-8 space-y-8 custom-scrollbar">
            <div className="relative p-6 border-l-4 border-primary bg-zinc-900/30 overflow-hidden">
              <div className="absolute top-0 right-0 p-2 opacity-5">
                <ShieldCheck className="w-32 h-32" />
              </div>
              <h2 className="text-2xl font-black text-white tracking-tighter mb-1">WELCOME BACK, {profile?.name || "OPERATIVE"}</h2>
              <p className="text-xs text-zinc-500 tracking-[0.2em]">CURRENT SECURITY CLEARANCE: LEVEL 4 (OPERATIONAL)</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <Card className="lg:col-span-1 bg-zinc-900/40 border-zinc-800 rounded-none shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-full h-1 bg-primary/30" />
                <CardHeader className="text-center pt-8">
                  <div className="relative inline-block mx-auto group">
                    <Avatar className="w-32 h-32 mx-auto border-2 border-primary/50 p-1 bg-zinc-950 transition-transform group-hover:scale-105">
                      <AvatarImage src={profile?.imageUrl || ""} className="object-cover" />
                      <AvatarFallback className="bg-zinc-800 text-primary text-3xl font-black">
                        {profile?.name?.[0] || "O"}
                      </AvatarFallback>
                    </Avatar>
                    <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-zinc-950 border border-zinc-800 flex items-center justify-center rounded-none">
                      <ShieldCheck className="w-4 h-4 text-primary" />
                    </div>
                  </div>
                  <CardTitle className="mt-6 text-xl text-white tracking-widest">{profile?.name || "OPERATIVE_01"}</CardTitle>
                  <p className="text-[10px] font-bold text-primary tracking-[0.4em] mt-1">{profile?.role || "OPERATIVE"}</p>
                </CardHeader>
                <CardContent className="space-y-6 px-8 pb-10">
                  <div className="space-y-2">
                    <span className="text-[9px] font-bold text-zinc-600 tracking-widest uppercase">BIOGRAPHICAL DATA</span>
                    <p className="text-xs text-zinc-400 bg-black/40 p-4 border border-zinc-800 leading-relaxed italic border-l-2 border-l-primary/50">
                      "{profile?.bio || "CLASSIFIED"}"
                    </p>
                  </div>

                  <div className="space-y-2">
                    <span className="text-[9px] font-bold text-zinc-600 tracking-widest uppercase">SOCIAL UPLINKS</span>
                    <div className="flex gap-2">
                      <Button 
                        variant="outline" size="icon" className="h-8 w-8 border-zinc-800 bg-zinc-900/50 hover:text-primary"
                        onClick={() => handleSocialClick(profile?.socialLinks?.x)}
                        disabled={!profile?.socialLinks?.x}
                      >
                        <Twitter className="w-3 h-3" />
                      </Button>
                      <Button 
                        variant="outline" size="icon" className="h-8 w-8 border-zinc-800 bg-zinc-900/50 hover:text-primary"
                        onClick={() => handleSocialClick(profile?.socialLinks?.instagram)}
                        disabled={!profile?.socialLinks?.instagram}
                      >
                        <Instagram className="w-3 h-3" />
                      </Button>
                      <Button 
                        variant="outline" size="icon" className="h-8 w-8 border-zinc-800 bg-zinc-900/50 hover:text-primary"
                        onClick={() => handleSocialClick(profile?.socialLinks?.facebook)}
                        disabled={!profile?.socialLinks?.facebook}
                      >
                        <Facebook className="w-3 h-3" />
                      </Button>
                      <Button 
                        variant="outline" size="icon" className="h-8 w-8 border-zinc-800 bg-zinc-900/50 hover:text-primary"
                        onClick={() => handleSocialClick(profile?.socialLinks?.linkedin)}
                        disabled={!profile?.socialLinks?.linkedin}
                      >
                        <Globe className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>

                  <div className="pt-4">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="w-full border-zinc-800 bg-zinc-900/50 hover:bg-primary/10 text-[10px] rounded-none gap-2"
                      onClick={() => {
                        form.reset({
                          name: profile?.name || "",
                          bio: profile?.bio || "",
                          imageUrl: profile?.imageUrl || "",
                          socialLinks: profile?.socialLinks || {}
                        });
                        setIsEditing(true);
                      }}
                    >
                      <Edit3 className="w-3 h-3" />
                      MODIFY OPERATIVE FILE
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="lg:col-span-2 bg-zinc-900/40 border-zinc-800 rounded-none shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-primary/30" />
                <CardHeader className="flex flex-row items-center justify-between border-b border-zinc-800 pb-4">
                  <CardTitle className="text-sm font-bold text-primary tracking-[0.3em] flex items-center gap-3">
                    {isEditing ? <ShieldAlert className="w-4 h-4 animate-pulse text-destructive" /> : <Target className="w-4 h-4" />}
                    {isEditing ? "SECURE OVERRIDE IN PROGRESS" : "ACTIVE MISSION OBJECTIVES"}
                  </CardTitle>
                </CardHeader>
                <CardContent className={isEditing ? "p-8" : "p-0"}>
                  {isEditing ? (
                    <Form {...form}>
                      <form onSubmit={form.handleSubmit((v) => mutation.mutate(v))} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className="text-[10px] font-bold text-zinc-500 tracking-widest">CODENAME</FormLabel>
                                <FormControl>
                                  <Input {...field} className="bg-zinc-950 border-zinc-800 rounded-none focus:border-primary text-xs" />
                                </FormControl>
                                <FormMessage className="text-[8px]" />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name="imageUrl"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className="text-[10px] font-bold text-zinc-500 tracking-widest">PHOTO UPLINK URL</FormLabel>
                                <FormControl>
                                  <Input {...field} value={field.value || ""} className="bg-zinc-950 border-zinc-800 rounded-none focus:border-primary text-xs" />
                                </FormControl>
                                <FormMessage className="text-[8px]" />
                              </FormItem>
                            )}
                          />
                        </div>

                        <FormField
                          control={form.control}
                          name="bio"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-[10px] font-bold text-zinc-500 tracking-widest">OPERATIONAL PROFILE</FormLabel>
                              <FormControl>
                                <Textarea {...field} className="bg-zinc-950 border-zinc-800 rounded-none focus:border-primary text-xs min-h-[100px] resize-none" />
                              </FormControl>
                              <FormMessage className="text-[8px]" />
                            </FormItem>
                          )}
                        />

                        <div className="space-y-4">
                          <span className="text-[10px] font-bold text-zinc-500 tracking-widest">COMMUNICATION CHANNELS</span>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <FormField
                              control={form.control}
                              name="socialLinks.x"
                              render={({ field }) => (
                                <FormItem>
                                  <div className="flex items-center gap-2 mb-1">
                                    <Twitter className="w-3 h-3 text-zinc-500" />
                                    <FormLabel className="text-[9px] font-bold text-zinc-600 m-0">X / TWITTER</FormLabel>
                                  </div>
                                  <FormControl>
                                    <Input {...field} className="bg-zinc-950 border-zinc-800 rounded-none focus:border-primary text-[10px] h-8" />
                                  </FormControl>
                                </FormItem>
                              )}
                            />
                            <FormField
                              control={form.control}
                              name="socialLinks.instagram"
                              render={({ field }) => (
                                <FormItem>
                                  <div className="flex items-center gap-2 mb-1">
                                    <Instagram className="w-3 h-3 text-zinc-500" />
                                    <FormLabel className="text-[9px] font-bold text-zinc-600 m-0">INSTAGRAM</FormLabel>
                                  </div>
                                  <FormControl>
                                    <Input {...field} className="bg-zinc-950 border-zinc-800 rounded-none focus:border-primary text-[10px] h-8" />
                                  </FormControl>
                                </FormItem>
                              )}
                            />
                            <FormField
                              control={form.control}
                              name="socialLinks.facebook"
                              render={({ field }) => (
                                <FormItem>
                                  <div className="flex items-center gap-2 mb-1">
                                    <Facebook className="w-3 h-3 text-zinc-500" />
                                    <FormLabel className="text-[9px] font-bold text-zinc-600 m-0">FACEBOOK</FormLabel>
                                  </div>
                                  <FormControl>
                                    <Input {...field} className="bg-zinc-950 border-zinc-800 rounded-none focus:border-primary text-[10px] h-8" />
                                  </FormControl>
                                </FormItem>
                              )}
                            />
                            <FormField
                              control={form.control}
                              name="socialLinks.linkedin"
                              render={({ field }) => (
                                <FormItem>
                                  <div className="flex items-center gap-2 mb-1">
                                    <Globe className="w-3 h-3 text-zinc-500" />
                                    <FormLabel className="text-[9px] font-bold text-zinc-600 m-0">LINKEDIN</FormLabel>
                                  </div>
                                  <FormControl>
                                    <Input {...field} className="bg-zinc-950 border-zinc-800 rounded-none focus:border-primary text-[10px] h-8" />
                                  </FormControl>
                                </FormItem>
                              )}
                            />
                          </div>
                        </div>

                        <div className="flex gap-4 pt-4 border-t border-zinc-800">
                          <Button 
                            type="submit" 
                            disabled={mutation.isPending}
                            className="flex-1 bg-primary text-black hover:bg-primary/90 font-black tracking-widest rounded-none h-10 gap-2"
                          >
                            <Save className="w-4 h-4" />
                            COMMIT CHANGES
                          </Button>
                          <Button 
                            type="button" 
                            variant="outline" 
                            onClick={() => setIsEditing(false)}
                            className="border-zinc-800 bg-zinc-900/50 hover:bg-destructive/10 hover:text-destructive hover:border-destructive/20 font-bold tracking-widest rounded-none h-10 gap-2"
                          >
                            <X className="w-4 h-4" />
                            ABORT
                          </Button>
                        </div>
                      </form>
                    </Form>
                  ) : (
                    <div className="divide-y divide-zinc-800">
                      {[
                        { id: "01", text: "ESTABLISH SECURE TACTICAL PERIMETER", status: "COMPLETED", priority: "HIGH" },
                        { id: "02", text: "ENCRYPT ALL QUANTUM COMM LINKS", status: "IN_PROGRESS", priority: "CRITICAL" },
                        { id: "03", text: "DEPLOY MULTI-VECTOR SENSOR GRID", status: "PENDING", priority: "MEDIUM" },
                        { id: "04", text: "NEUTRALIZE DEEP-COVER SIGNAL JAMMERS", status: "PENDING", priority: "HIGH" }
                      ].map((obj) => (
                        <div key={obj.id} className="group flex items-center justify-between p-5 hover:bg-primary/5 transition-colors">
                          <div className="flex items-center gap-6">
                            <span className="text-[10px] font-bold text-zinc-600 group-hover:text-primary transition-colors">{obj.id}</span>
                            <div className="space-y-1">
                              <span className="text-xs font-bold text-zinc-300 tracking-wide">{obj.text}</span>
                              <div className="flex items-center gap-2">
                                <span className="text-[8px] font-bold text-zinc-600">PRIORITY:</span>
                                <span className={`text-[8px] font-bold ${
                                  obj.priority === 'CRITICAL' ? 'text-destructive' : 
                                  obj.priority === 'HIGH' ? 'text-amber-500' : 'text-zinc-500'
                                }`}>{obj.priority}</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <span className={`text-[9px] font-bold px-3 py-1 border ${
                              obj.status === 'COMPLETED' ? 'bg-green-500/10 border-green-500/20 text-green-500' :
                              obj.status === 'IN_PROGRESS' ? 'bg-amber-500/10 border-amber-500/20 text-amber-500 animate-pulse' :
                              'bg-zinc-800/50 border-zinc-700 text-zinc-500'
                            }`}>
                              {obj.status}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { label: "RADAR SIGNAL", value: "98.2%", icon: Radar, color: "text-primary" },
                { label: "SHIELD STATUS", value: "ACTIVE", icon: ShieldAlert, color: "text-green-500" },
                { label: "TARGET LOCK", value: "IDLE", icon: Crosshair, color: "text-zinc-500" },
                { label: "ENCRYPTION", value: "RSA-4096", icon: ShieldCheck, color: "text-primary" }
              ].map((stat, i) => (
                <div key={i} className="bg-zinc-900/40 border border-zinc-800 p-4 flex items-center justify-between">
                  <div className="space-y-1">
                    <span className="text-[8px] font-bold text-zinc-600 tracking-widest">{stat.label}</span>
                    <p className={`text-xs font-bold ${stat.color}`}>{stat.value}</p>
                  </div>
                  <stat.icon className={`w-5 h-5 opacity-20 ${stat.color}`} />
                </div>
              ))}
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
