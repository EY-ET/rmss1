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
              className="data-[state=open]:bg-stone-50 h-12 rounded-lg hover:bg-stone-50 transition-colors px-2.5"
            >
              <div className="flex size-8 items-center justify-center rounded-lg bg-stone-900 text-white">
                <Building2 className="size-4" />
              </div>
              <div className="grid flex-1 text-left leading-tight ml-1.5">
                <span className="truncate text-[13px] font-semibold text-stone-900 group-data-[collapsible=icon]:hidden">
                  {activeBranch.name.replace('Kuriftu ', '')}
                </span>
                <span className="truncate text-[10px] text-stone-400 group-data-[collapsible=icon]:hidden">
                  {activeBranch.plan}
                </span>
              </div>
              <ChevronsUpDown className="ml-auto size-3.5 text-stone-300 group-data-[collapsible=icon]:hidden" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-[--radix-dropdown-menu-trigger-width] min-w-64 rounded-xl p-1.5 border-stone-200"
            align="start"
            side="bottom"
            sideOffset={8}
          >
            <DropdownMenuLabel className="text-[10px] text-stone-400 px-2 py-1.5">
              Resort Branches
            </DropdownMenuLabel>
            <DropdownMenuSeparator className="bg-stone-100" />
            {branches.map((branch) => (
              <DropdownMenuItem
                key={branch.id}
                onClick={() => setActiveBranch(branch)}
                className="flex items-center gap-2.5 p-2 rounded-lg cursor-pointer"
              >
                <div className="flex size-7 items-center justify-center rounded-md border border-stone-200 bg-stone-50 text-[10px] font-semibold">
                  {branch.logo}
                </div>
                <div className="flex flex-col">
                  <span className="text-[13px] font-medium text-stone-900">{branch.name}</span>
                  <span className="text-[10px] text-stone-400">{branch.plan}</span>
                </div>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
