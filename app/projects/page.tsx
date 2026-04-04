'use client';

import { Wrench, Building, Rocket } from 'lucide-react';

export default function ProjectsPage() {
  const projects = [
    { title: 'Villa Cluster A Refurbishment', status: 'Active', progress: 65, type: 'Maintenance', due: 'May 22', icon: Wrench },
    { title: 'Pool Filtration Upgrade', status: 'Planning', progress: 12, type: 'Infrastructure', due: 'Jul 10', icon: Building },
    { title: 'New Cultural Village Hub', status: 'Active', progress: 42, type: 'Development', due: 'Aug 15', icon: Rocket },
    { title: 'Solar Array Integration', status: 'Review', progress: 98, type: 'Sustainability', due: 'Apr 30', icon: Building },
  ];

  return (
    <div className="w-full pb-20 animate-in fade-in duration-500">
      <div className="flex items-center justify-between mb-6 pb-5 border-b border-stone-200">
        <div>
          <h2 className="text-[20px] font-semibold text-stone-900 tracking-[-0.01em]">Projects</h2>
          <p className="text-[13px] text-stone-400 mt-1">Capital projects and maintenance tracking</p>
        </div>
        <span className="text-[12px] text-stone-400">{projects.length} projects</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projects.map((project, i) => (
          <div key={i} className="bg-white rounded-xl border border-stone-200 p-5 hover:border-stone-300 transition-colors cursor-pointer group">
            <div className="flex justify-between items-start mb-3">
              <div className="flex items-center gap-3">
                <div className="size-9 bg-stone-50 rounded-lg flex items-center justify-center text-stone-400 group-hover:bg-stone-900 group-hover:text-white transition-all">
                  <project.icon className="size-4" />
                </div>
                <span className="text-[11px] text-stone-400">{project.type}</span>
              </div>
              <span className={`text-[11px] px-2 py-0.5 rounded ${
                project.status === 'Active' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' :
                project.status === 'Review' ? 'bg-amber-50 text-amber-600 border border-amber-100' :
                'bg-stone-50 text-stone-400 border border-stone-100'
              }`}>{project.status}</span>
            </div>

            <h3 className="text-[15px] font-semibold text-stone-900 mb-4">{project.title}</h3>

            <div className="space-y-2">
              <div className="flex justify-between text-[11px] text-stone-400">
                <span>Progress</span>
                <span className="font-medium text-stone-900">{project.progress}%</span>
              </div>
              <div className="w-full h-1.5 bg-stone-100 rounded-full overflow-hidden">
                <div className="bg-stone-900 h-full transition-all rounded-full" style={{ width: `${project.progress}%` }} />
              </div>
            </div>

            <div className="flex justify-between items-center mt-4 pt-3 border-t border-stone-100 text-[11px] text-stone-400">
              <span>Due {project.due}</span>
              <span>Priority: High</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
