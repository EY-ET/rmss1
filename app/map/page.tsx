'use client';

export default function MapPage() {
  return (
    <div className="w-full h-[calc(100vh-104px)] overflow-hidden rounded-xl border border-stone-200">
      <iframe 
        src="/kuriftu-tactical-map.html" 
        className="w-full h-full border-none"
        title="Kuriftu Tactical Map"
      />
    </div>
  );
}
