'use client';

import * as React from 'react';
import { ChevronsUpDown, Building2 } from 'lucide-react';
import { useResort } from '@/components/resort-context';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar';

export function BranchSwitcher() {
  const { activeBranch, setActiveBranch, branches } = useResort();

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              className="data-[state=open]:bg-stone-100 data-[state=open]:text-stone-900 h-16 rounded-xl hover:bg-stone-50 transition-colors px-3 py-6"
            >
              <div className="flex aspect-square size-10 items-center justify-center rounded-xl bg-stone-900 text-stone-100 shadow-xl">
                <Building2 className="size-5" />
              </div>
              <div className="grid flex-1 text-left text-sm leading-tight ml-2">
                <span className="truncate font-bold tracking-tight text-stone-900 group-data-[collapsible=icon]:hidden">
                  {activeBranch.name}
                </span>
                <span className="truncate text-[10px] font-bold text-stone-400 uppercase tracking-widest group-data-[collapsible=icon]:hidden">
                  {activeBranch.plan}
                </span>
              </div>
              <ChevronsUpDown className="ml-auto size-4 text-stone-300 group-data-[collapsible=icon]:hidden" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-[--radix-dropdown-menu-trigger-width] min-w-80 rounded-2xl p-2 shadow-2xl border-stone-100"
            align="start"
            side="bottom"
            sideOffset={10}
          >
            <DropdownMenuLabel className="text-[10px] font-bold text-stone-400 uppercase tracking-widest px-3 py-2">
              Resort Branches
            </DropdownMenuLabel>
            <DropdownMenuSeparator className="bg-stone-50" />
            {branches.map((branch) => (
              <DropdownMenuItem
                key={branch.id}
                onClick={() => setActiveBranch(branch)}
                className="flex items-center gap-3 p-3 rounded-xl cursor-pointer hover:bg-stone-50 transition-colors"
              >
                <div className="flex size-8 items-center justify-center rounded-lg border border-stone-200 bg-white text-[10px] font-bold shadow-sm">
                  {branch.logo}
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="text-sm font-bold text-stone-900 tracking-tight">{branch.name}</span>
                  <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">{branch.plan}</span>
                </div>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
