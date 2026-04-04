'use client';

import React, { useMemo } from 'react';
import { GoogleMap, useJsApiLoader, Marker, Circle } from '@react-google-maps/api';
import { useResort } from '@/components/resort-context';
import { Skeleton } from '@/components/ui/skeleton';

const mapContainerStyle = {
  width: '100%',
  height: '100%',
  borderRadius: '3rem',
};

const mapOptions = {
  disableDefaultUI: true,
  zoomControl: true,
  styles: [
    { elementType: 'geometry', stylers: [{ color: '#242f3e' }] },
    { elementType: 'labels.text.stroke', stylers: [{ color: '#242f3e' }] },
    { elementType: 'labels.text.fill', stylers: [{ color: '#746855' }] },
    {
      featureType: 'administrative.locality',
      elementType: 'labels.text.fill',
      stylers: [{ color: '#d59563' }],
    },
    {
      featureType: 'poi',
      elementType: 'labels.text.fill',
      stylers: [{ color: '#d59563' }],
    },
    {
      featureType: 'poi.park',
      elementType: 'geometry',
      stylers: [{ color: '#263c3f' }],
    },
    {
      featureType: 'poi.park',
      elementType: 'labels.text.fill',
      stylers: [{ color: '#6b9a76' }],
    },
    {
      featureType: 'road',
      elementType: 'geometry',
      stylers: [{ color: '#38414e' }],
    },
    {
      featureType: 'road',
      elementType: 'geometry.stroke',
      stylers: [{ color: '#212a37' }],
    },
    {
      featureType: 'road',
      elementType: 'labels.text.fill',
      stylers: [{ color: '#9ca5b3' }],
    },
    {
      featureType: 'road.highway',
      elementType: 'geometry',
      stylers: [{ color: '#746855' }],
    },
    {
      featureType: 'road.highway',
      elementType: 'geometry.stroke',
      stylers: [{ color: '#1f2835' }],
    },
    {
      featureType: 'road.highway',
      elementType: 'labels.text.fill',
      stylers: [{ color: '#f3d19c' }],
    },
    {
      featureType: 'transit',
      elementType: 'geometry',
      stylers: [{ color: '#2f3948' }],
    },
    {
      featureType: 'transit.station',
      elementType: 'labels.text.fill',
      stylers: [{ color: '#d59563' }],
    },
    {
      featureType: 'water',
      elementType: 'geometry',
      stylers: [{ color: '#17263c' }],
    },
    {
      featureType: 'water',
      elementType: 'labels.text.fill',
      stylers: [{ color: '#515c6d' }],
    },
    {
      featureType: 'water',
      elementType: 'labels.text.stroke',
      stylers: [{ color: '#17263c' }],
    },
  ],
};

export function GoogleResortMap() {
  const { activeBranch } = useResort();

  // In a real app, you'd provide an API key here. 
  // For the demo, we'll suggest the user adds one to their .env
  const { isLoaded, loadError } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "", // Add your key here
  });

  const markers = useMemo(() => activeBranch.zones.map(zone => ({
    id: zone.id,
    label: zone.label,
    position: zone.coords,
    intensity: zone.count / zone.capacity
  })), [activeBranch]);

  if (loadError) {
    return (
      <div className="w-full h-full bg-stone-900 rounded-[3rem] flex items-center justify-center p-12 text-center border-2 border-stone-800">
        <div className="space-y-6">
            <span className="text-[12px] font-black text-amber-500 uppercase tracking-[0.4em] block">Interface Blocked</span>
            <p className="text-stone-400 text-sm font-bold uppercase tracking-widest leading-relaxed">
                Google Maps API Key required for real-world satellite synchronization. 
                <br/> Please configure <code className="text-emerald-400 font-mono mt-2 bg-black/30 p-2 block rounded-lg">NEXT_PUBLIC_GOOGLE_MAPS_API_KEY</code>
            </p>
        </div>
      </div>
    );
  }

  if (!isLoaded) return <Skeleton className="w-full h-full rounded-[3rem] bg-stone-900" />;

  return (
    <GoogleMap
      mapContainerStyle={mapContainerStyle}
      center={activeBranch.center}
      zoom={18}
      options={mapOptions as google.maps.MapOptions}
      mapTypeId="satellite"
    >
      {markers.map((marker) => (
        <React.Fragment key={marker.id}>
          <Marker 
            position={marker.position}
            label={{
                text: marker.label,
                color: "white",
                className: "text-[10px] font-black mt-10 uppercase tracking-widest"
            }}
          />
          <Circle 
            center={marker.position}
            radius={20 * marker.intensity}
            options={{
                fillColor: marker.intensity > 0.7 ? "#f59e0b" : "#10b981",
                fillOpacity: 0.3 * marker.intensity,
                strokeWeight: 0,
            }}
          />
        </React.Fragment>
      ))}
    </GoogleMap>
  );
}
