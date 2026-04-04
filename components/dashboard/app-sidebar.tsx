'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutGrid, BarChart3, FolderOpen, Users,
  Database, FileText, FileCode, MoreHorizontal,
  Settings, HelpCircle, Search, Zap, History,
  Map as MapIcon, Key
} from 'lucide-react';

import {
  Sidebar, SidebarContent, SidebarFooter, SidebarHeader,
  SidebarMenu, SidebarMenuButton, SidebarMenuItem,
  SidebarGroup, SidebarGroupLabel, SidebarGroupContent,
} from '@/components/ui/sidebar';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { BranchSwitcher } from './branch-switcher';

export function AppSidebar() {
  const pathname = usePathname();

  const mainNav = [
    { icon: LayoutGrid, label: 'Overview', href: '/' },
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
    { icon: FileText, label: 'Briefs', href: '/briefs' },
    { icon: FileCode, label: 'Assistant', href: '/word-assistant' },
    { icon: MoreHorizontal, label: 'More', href: '/more' },
  ];

  return (
    <Sidebar variant="sidebar" collapsible="icon" className="border-r border-stone-200 bg-white z-40">
      <SidebarHeader className="p-4 pb-2">
        <BranchSwitcher />
      </SidebarHeader>

      <SidebarContent className="px-3 pt-4">
        <SidebarGroup className="mb-6">
          <SidebarMenu className="gap-0.5">
            {mainNav.map((item) => (
              <SidebarMenuItem key={item.label}>
                <Link href={item.href} passHref legacyBehavior>
                  <SidebarMenuButton
                    asChild
                    tooltip={item.label}
                    isActive={pathname === item.href}
                    className={`h-9 px-3 rounded-lg transition-all text-[13px] font-medium ${
                      pathname === item.href
                        ? 'bg-stone-900 text-white'
                        : 'text-stone-500 hover:text-stone-900 hover:bg-stone-50'
                    }`}
                  >
                    <a className="flex items-center gap-3">
                      <item.icon className={`size-4 ${pathname === item.href ? 'text-white' : 'text-stone-400'}`} />
                      <span>{item.label}</span>
                    </a>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel className="px-3 text-[11px] font-medium text-stone-400 mb-2">Intelligence</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="gap-0.5">
              {intelligenceNav.map((item) => (
                <SidebarMenuItem key={item.label}>
                  <Link href={item.href} passHref legacyBehavior>
                    <SidebarMenuButton
                      asChild
                      tooltip={item.label}
                      isActive={pathname === item.href}
                      className={`h-9 px-3 rounded-lg transition-all text-[13px] font-medium ${
                        pathname === item.href
                          ? 'bg-stone-900 text-white'
                          : 'text-stone-500 hover:text-stone-900 hover:bg-stone-50'
                      }`}
                    >
                      <a className="flex items-center gap-3">
                        <item.icon className={`size-4 ${pathname === item.href ? 'text-white' : 'text-stone-400'}`} />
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

      <SidebarFooter className="p-4 space-y-4">
        <SidebarMenu className="gap-0.5">
          {[
            { icon: Settings, label: 'Settings', href: '/settings' },
            { icon: HelpCircle, label: 'Help', href: '/help' },
            { icon: Search, label: 'Search', href: '/search' },
          ].map((item) => (
            <SidebarMenuItem key={item.label}>
              <Link href={item.href} passHref legacyBehavior>
                <SidebarMenuButton
                  asChild
                  tooltip={item.label}
                  isActive={pathname === item.href}
                  className={`h-9 px-3 rounded-lg transition-all text-[13px] font-medium ${
                    pathname === item.href
                      ? 'bg-stone-900 text-white'
                      : 'text-stone-500 hover:text-stone-900 hover:bg-stone-50'
                  }`}
                >
                  <a className="flex items-center gap-3">
                    <item.icon className="size-4" />
                    <span>{item.label}</span>
                  </a>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}

          <SidebarMenuItem className="mt-4 border-t border-stone-100 pt-4">
            <div className="flex items-center gap-3 p-1 group-data-[collapsible=icon]:p-0">
              <Avatar className="size-8 border border-stone-200">
                <AvatarFallback className="bg-gradient-to-br from-amber-400 to-orange-500 text-white text-[10px] font-semibold">DT</AvatarFallback>
              </Avatar>
              <div className="flex flex-col gap-0.5 leading-none group-data-[collapsible=icon]:hidden overflow-hidden">
                <span className="text-[13px] font-medium text-stone-900 truncate">Dawit T.</span>
                <span className="text-[11px] text-stone-400 truncate">gm@kuriftu.com</span>
              </div>
            </div>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
