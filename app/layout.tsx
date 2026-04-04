'use client';

import { Geist_Mono, Inter as FontSans } from "next/font/google"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils";
import { SidebarProvider, SidebarTrigger, SidebarInset } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/dashboard/app-sidebar"
import { Separator } from "@/components/ui/separator";
import { TooltipProvider } from "@/components/ui/tooltip";
import { RightRail } from "@/components/dashboard/right-rail";
import { Badge } from "@/components/ui/badge";
import { ResortProvider, useResort } from "@/components/resort-context";
import { AgentChat } from "@/components/dashboard/agent-chat";

const fontSans = FontSans({
  subsets: ["latin"],
  variable: "--font-sans",
})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

function DashboardShell({ children }: { children: React.ReactNode }) {
  const { activeBranch } = useResort();

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="bg-stone-50/10 min-h-screen flex flex-col">
        <header className="flex h-20 shrink-0 items-center gap-2 border-b px-8 bg-white/80 backdrop-blur-md sticky top-0 z-30">
          <div className="flex flex-1 items-center justify-between">
            <div className="flex items-center gap-6">
              <SidebarTrigger className="-ml-1" />
              <Separator orientation="vertical" className="h-6" />
              <div>
                <div className="flex items-center gap-3">
                  <h1 className="text-base font-bold text-stone-900 uppercase tracking-widest leading-none">
                     {activeBranch.name} Resort
                  </h1>
                  <Badge variant="outline" className="text-[12px] font-bold uppercase tracking-widest text-stone-900 border-stone-200 shadow-none px-3 py-1 bg-stone-50">Decision Pending</Badge>
                </div>
                <div className="flex items-center gap-4 text-[12px] text-stone-500 font-bold uppercase tracking-wider mt-1.5 ">
                  <span className="tracking-tight">Tomorrow, Saturday</span>
                  <span className="text-stone-300">/</span>
                  <span className="tracking-tight">Synced 2 min ago</span>
                  <span className="text-stone-200">/</span>
                  <span className="tracking-tight">GM: Dawit T.</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-8 text-[13px] font-bold uppercase tracking-widest text-stone-900">
              <span className="cursor-pointer hover:text-stone-900 transition-colors tracking-tight">GitHub</span>
              <span className="cursor-pointer hover:text-stone-900 transition-colors tracking-tight">Support</span>
              <div className="size-9 rounded-full bg-stone-100 border border-stone-200 flex items-center justify-center text-stone-900 font-bold shadow-sm">DT</div>
            </div>
          </div>
        </header>
        <main className="flex flex-1 flex-row overflow-hidden relative">
          <div className="flex-1 p-8 lg:p-12 overflow-y-auto w-full max-w-full">
            {children}
          </div>
          <aside className="hidden xl:block w-[380px] border-l border-stone-100/50 bg-white sticky top-20 h-[calc(100vh-80px)] overflow-y-auto">
            <RightRail />
          </aside>
        </main>
        <AgentChat />
      </SidebarInset>
    </SidebarProvider>
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("antialiased", fontMono.variable, fontSans.variable)}
    >
      <body className="font-sans">
        <ThemeProvider>
          <TooltipProvider>
            <ResortProvider>
              <DashboardShell>
                {children}
              </DashboardShell>
            </ResortProvider>
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
