'use client';

import { Search, Folder, Plus } from 'lucide-react';

export default function DataLibraryPage() {
  const folders = [
    { name: 'Standard Operating Procedures', count: 24, lastUpdate: '2h ago', status: 'Indexed' },
    { name: 'Staff Rosters (Q2)', count: 12, lastUpdate: '1d ago', status: 'Synced' },
    { name: 'Maintenance Manuals', count: 8, lastUpdate: '3d ago', status: 'Archive' },
    { name: 'Financial Reports', count: 15, lastUpdate: '4h ago', status: 'Verified' },
  ];

  return (
    <div className="w-full pb-20 animate-in fade-in duration-500">
      <div className="flex items-center justify-between mb-6 pb-5 border-b border-stone-200">
        <div>
          <h2 className="text-[20px] font-semibold text-stone-900 tracking-[-0.01em]">Data Library</h2>
          <p className="text-[13px] text-stone-400 mt-1">Documents, SOPs, and reports</p>
        </div>
        <button className="flex items-center gap-2 text-[12px] text-white bg-stone-900 rounded-lg px-3 py-1.5 hover:bg-stone-800 transition-colors">
          <Plus className="size-3.5" />
          Upload
        </button>
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-stone-300" />
        <input
          placeholder="Search documents..."
          className="w-full h-10 pl-10 pr-4 rounded-lg border border-stone-200 text-[13px] placeholder:text-stone-300 focus:outline-none focus:border-stone-400 transition-colors bg-white"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {folders.map((folder, i) => (
          <div key={i} className="bg-white rounded-xl border border-stone-200 p-5 hover:border-stone-300 transition-colors cursor-pointer group">
            <div className="size-10 bg-stone-50 rounded-lg flex items-center justify-center text-stone-300 mb-4 group-hover:bg-stone-900 group-hover:text-white transition-all">
              <Folder className="size-5" />
            </div>
            <h3 className="text-[14px] font-semibold text-stone-900 mb-1 leading-snug">{folder.name}</h3>
            <p className="text-[12px] text-stone-400 mb-4">{folder.count} documents</p>
            <div className="flex justify-between items-center pt-3 border-t border-stone-100 text-[11px] text-stone-400">
              <span>{folder.lastUpdate}</span>
              <span className={`px-2 py-0.5 rounded ${
                folder.status === 'Indexed' || folder.status === 'Verified' ? 'bg-emerald-50 text-emerald-600' :
                folder.status === 'Synced' ? 'bg-blue-50 text-blue-600' :
                'bg-stone-50 text-stone-400'
              }`}>{folder.status}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
