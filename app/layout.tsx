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

import { ResortProvider, useResort } from "@/components/resort-context";
import { AgentChat } from "@/components/dashboard/agent-chat";
import { Analytics } from "@vercel/analytics/next";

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
        <header className="flex h-14 shrink-0 items-center gap-2 border-b border-stone-200 px-6 bg-white sticky top-0 z-30">
          <div className="flex flex-1 items-center justify-between">
            <div className="flex items-center gap-4">
              <SidebarTrigger className="-ml-1" />
              <Separator orientation="vertical" className="h-5" />
              <div>
                <h1 className="text-[14px] font-semibold text-stone-900 leading-none">
                  {activeBranch.name}
                </h1>
                <div className="flex items-center gap-3 text-[11px] text-stone-400 mt-1">
                  <span>Saturday, Apr 5</span>
                  <span className="text-stone-200">·</span>
                  <span>Synced 2m ago</span>
                  <span className="text-stone-200">·</span>
                  <span>GM: Dawit T.</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-5 text-[13px] text-stone-500">
              <div className="size-8 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-white text-[11px] font-semibold">DT</div>
            </div>
          </div>
        </header>
        <main className="flex flex-1 flex-row overflow-hidden relative">
          <div className="flex-1 p-6 overflow-y-auto w-full max-w-full">
            {children}
          </div>
          <aside className="hidden xl:block w-[340px] border-l border-stone-200 bg-white sticky top-14 h-[calc(100vh-56px)] overflow-y-auto">
            <RightRail />
          </aside>
        </main>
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
      <body className="font-sans" suppressHydrationWarning>
        <ThemeProvider>
          <TooltipProvider>
            <ResortProvider>
              <AgentChat />
              <DashboardShell>
                {children}
              </DashboardShell>
            </ResortProvider>
            <Analytics />
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
