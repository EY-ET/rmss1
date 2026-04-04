'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';

type Branch = {
  id: string;
  name: string;
  logo: string;
  plan: string;
};

const branches: Branch[] = [
  { id: 'lakeside', name: 'Kuriftu Lakeside', logo: 'L', plan: 'Enterprise' },
  { id: 'entoto', name: 'Kuriftu Entoto', logo: 'E', plan: 'Premium' },
  { id: 'bishoftu', name: 'Kuriftu Bishoftu', logo: 'B', plan: 'Enterprise' },
];

interface ResortContextType {
  activeBranch: Branch;
  setActiveBranch: (branch: Branch) => void;
  branches: Branch[];
}

const ResortContext = createContext<ResortContextType | undefined>(undefined);

export function ResortProvider({ children }: { children: ReactNode }) {
  const [activeBranch, setActiveBranch] = useState<Branch>(branches[0]);

  return (
    <ResortContext.Provider value={{ activeBranch, setActiveBranch, branches }}>
      {children}
    </ResortContext.Provider>
  );
}

export function useResort() {
  const context = useContext(ResortContext);
  if (context === undefined) {
    throw new Error('useResort must be used within a ResortProvider');
  }
  return context;
}
