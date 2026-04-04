'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  BarChart3,
  FolderOpen,
  Users,
  Database,
  FileText,
  FileCode,
  MoreHorizontal,
  Settings,
  HelpCircle,
  Search,
  Plus,
  Mail,
  Zap,
  History,
  ShieldCheck,
  LayoutGrid,
  Map as MapIcon,
  Key
} from 'lucide-react';
import { ResortHeatmap } from '@/components/dashboard/resort-heatmap';

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { BranchSwitcher } from './branch-switcher';

export function AppSidebar() {
  const pathname = usePathname();

  const mainNav = [
    { icon: LayoutGrid, label: 'Dashboard', href: '/' },
    { icon: Zap, label: 'Operations', href: '/operations' },
    { icon: BarChart3, label: 'Analytics', href: '/analytics' },
    { icon: History, label: 'Audit Trail', href: '/audit-trail' },
    { icon: FolderOpen, label: 'Projects', href: '/projects' },
    { icon: Users, label: 'Team', href: '/team' },
    { icon: MapIcon, label: 'Live Map', href: '/map' },
    { icon: Key, label: 'Front Desk', href: '/front-desk' },
  ];

  const intelligenceNav = [
    { icon: Database, label: 'Data Library', href: '/data-library' },
    { icon: FileText, label: 'Action Briefs', href: '/briefs' },
    { icon: FileCode, label: 'Word Assistant', href: '/word-assistant' },
    { icon: MoreHorizontal, label: 'More', href: '/more' },
  ];

  return (
    <Sidebar variant="sidebar" collapsible="icon" className="border-r border-stone-100 bg-white shadow-premium z-40">
      <SidebarHeader className="p-8 pb-4">
        <BranchSwitcher />
      </SidebarHeader>

      <SidebarContent className="px-6 pt-10">
        <SidebarGroup className="mb-12">
          <SidebarMenu className="gap-3">
            {mainNav.map((item) => (
              <SidebarMenuItem key={item.label}>
                <Link href={item.href} passHref legacyBehavior>
                  <SidebarMenuButton 
                    asChild
                    tooltip={item.label}
                    isActive={pathname === item.href}
                    className={`h-13 px-6 rounded-2xl transition-all duration-300 font-bold uppercase tracking-[0.1em] text-[13px] ${
                      pathname === item.href 
                        ? 'bg-stone-900 text-white shadow-premium scale-[1.02] border-none' 
                        : 'text-stone-500 hover:text-stone-900 hover:bg-stone-50 border-none'
                    }`}
                  >
                    <a className="flex items-center gap-5">
                      <item.icon className={`size-5 ${pathname === item.href ? 'text-emerald-400' : 'text-stone-400 group-hover:text-stone-900'}`} />
                      <span>{item.label}</span>
                      {pathname === item.href && <div className="absolute right-4 size-1.5 bg-emerald-500 rounded-full animate-pulse" />}
                    </a>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel className="px-6 text-[12px] font-bold text-stone-900 uppercase tracking-[0.2em] mb-6">Operational Intelligence</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="gap-3">
              {intelligenceNav.map((item) => (
                <SidebarMenuItem key={item.label}>
                  <Link href={item.href} passHref legacyBehavior>
                    <SidebarMenuButton 
                      asChild
                      tooltip={item.label}
                      isActive={pathname === item.href}
                      className={`h-13 px-6 rounded-2xl transition-all duration-300 font-bold uppercase tracking-[0.1em] text-[13px] ${
                        pathname === item.href 
                          ? 'bg-stone-900 text-white shadow-premium scale-[1.02] border-none' 
                          : 'text-stone-500 hover:text-stone-900 hover:bg-stone-50 border-none'
                      }`}
                    >
                      <a className="flex items-center gap-5">
                        <item.icon className={`size-5 ${pathname === item.href ? 'text-emerald-400' : 'text-stone-400 group-hover:text-stone-900'}`} />
                        <span>{item.label}</span>
                      </a>
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-8 space-y-8">
        <SidebarMenu className="gap-3">
          {[
            { icon: Settings, label: 'Settings', href: '/settings' },
            { icon: HelpCircle, label: 'Support', href: '/help' },
            { icon: Search, label: 'Search', href: '/search' },
          ].map((item) => (
            <SidebarMenuItem key={item.label}>
              <Link href={item.href} passHref legacyBehavior>
                <SidebarMenuButton 
                  asChild
                  tooltip={item.label}
                  isActive={pathname === item.href}
                  className={`h-13 px-6 rounded-2xl transition-all font-bold uppercase tracking-[0.1em] text-[13px] ${
                    pathname === item.href 
                      ? 'bg-stone-900 text-white shadow-premium scale-[1.02] border-none' 
                      : 'text-stone-500 hover:text-stone-900 hover:bg-stone-50 border-none'
                  }`}
                >
                  <a className="flex items-center gap-5">
                    <item.icon className="size-5" />
                    <span>{item.label}</span>
                  </a>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
          
          <SidebarMenuItem className="mt-10 border-t border-stone-50 pt-10">
            <div className="flex items-center gap-5 p-2 group-data-[collapsible=icon]:p-0">
              <Avatar className="size-11 border-2 border-white shadow-premium ring-4 ring-stone-50 transition-all hover:scale-110 cursor-pointer">
                <AvatarImage src="" />
                <AvatarFallback className="bg-stone-900 text-stone-100 text-[11px] font-black">DT</AvatarFallback>
              </Avatar>
              <div className="flex flex-col gap-1.5 leading-none group-data-[collapsible=icon]:hidden overflow-hidden">
                <span className="text-sm font-bold text-stone-900 tracking-tighter truncate">Dawit T.</span>
                <span className="text-[12px] text-stone-500 font-bold uppercase tracking-[0.1em] truncate">gm@kuriftu.com</span>
              </div>
            </div>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
