import React from 'react';

interface ResortHeatmapProps {
  isMini?: boolean;
}

export function ResortHeatmap({ isMini = false }: ResortHeatmapProps) {
  return (
    <div className={`w-full overflow-hidden rounded-xl border border-stone-200 bg-stone-50 ${isMini ? 'h-[400px]' : 'h-[calc(100vh-80px)]'}`}>
      <iframe 
        src={`/kuriftu-tactical-map.html${isMini ? '?mini=true' : ''}`}
        className="w-full h-full border-none"
        title="Kuriftu Tactical Map"
      />
    </div>
  );
}
