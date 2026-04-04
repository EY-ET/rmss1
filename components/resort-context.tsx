'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';

type BranchNode = {
  id: string;
  label: string;
  count: number;
  capacity: number;
  coords: { lat: number; lng: number };
};

type Room = {
  id: string;
  number: string;
  type: 'Standard' | 'Deluxe' | 'Executive' | 'Camp';
  status: 'Available' | 'Occupied' | 'Maintenance' | 'Ready';
};

type Guest = {
  id: string;
  name: string;
  email: string;
  roomNumber?: string;
  checkIn: string;
  checkOut: string;
  status: 'Checked-In' | 'Pending' | 'Checked-Out';
};

type Branch = {
  id: string;
  name: string;
  logo: string;
  plan: string;
  zones: BranchNode[];
  rooms: Room[];
  center: { lat: number; lng: number };
};

const defaultRooms: Room[] = [
  { id: 'r101', number: '101', type: 'Standard', status: 'Occupied' },
  { id: 'r102', number: '102', type: 'Standard', status: 'Available' },
  { id: 'r103', number: '103', type: 'Standard', status: 'Maintenance' },
  { id: 'r201', number: '201', type: 'Executive', status: 'Ready' },
  { id: 'r202', number: '202', type: 'Executive', status: 'Available' },
];

const defaultBookings: Guest[] = [
  { id: 'g001', name: 'Abebe Kebede', email: 'abe@ex.com', roomNumber: '101', checkIn: 'Apr 3', checkOut: 'Apr 5', status: 'Checked-In' },
  { id: 'g002', name: 'Saba T.', email: 'saba@ex.com', roomNumber: undefined, checkIn: 'Apr 4', checkOut: 'Apr 6', status: 'Pending' },
];

const defaultBranches: Branch[] = [
  { 
    id: 'lakeside', 
    name: 'Kuriftu Lakeside', 
    logo: 'L', 
    plan: 'Enterprise',
    center: { lat: 8.7803, lng: 39.0028 },
    zones: [
      { id: 'water-park', label: 'Water Park', count: 42, capacity: 60, coords: { lat: 8.7820, lng: 39.0010 } },
      { id: 'bungalows', label: 'Bungalows', count: 28, capacity: 40, coords: { lat: 8.7800, lng: 39.0040 } },
      { id: 'dining', label: 'Main Dining', count: 15, capacity: 30, coords: { lat: 8.7810, lng: 39.0030 } },
      { id: 'reception', label: 'Reception', count: 8, capacity: 12, coords: { lat: 8.7805, lng: 39.0025 } },
    ],
    rooms: defaultRooms
  },
  { 
    id: 'entoto', 
    name: 'Kuriftu Entoto', 
    logo: 'E', 
    plan: 'Premium',
    center: { lat: 9.1093, lng: 38.7700 },
    zones: [
      { id: 'zipline', label: 'Zipline Arena', count: 12, capacity: 20, coords: { lat: 9.1110, lng: 38.7720 } },
      { id: 'forest', label: 'Forest Trails', count: 8, capacity: 15, coords: { lat: 9.1080, lng: 38.7680 } },
      { id: 'camp', label: 'Campground', count: 18, capacity: 25, coords: { lat: 9.1070, lng: 38.7710 } },
      { id: 'office', label: 'Office Node', count: 5, capacity: 10, coords: { lat: 9.1090, lng: 38.7705 } },
    ],
    rooms: [
      { id: 'c1', number: 'Camp 1', type: 'Camp', status: 'Occupied' },
      { id: 'c2', number: 'Camp 2', type: 'Camp', status: 'Available' },
    ]
  },
  { 
    id: 'bishoftu', 
    name: 'Kuriftu Bishoftu', 
    logo: 'B', 
    plan: 'Enterprise',
    center: { lat: 8.7803, lng: 39.0028 },
    zones: [
      { id: 'lake-view', label: 'Lake View', count: 14, capacity: 20, coords: { lat: 8.7815, lng: 39.0020 } },
      { id: 'garden', label: 'Zen Garden', count: 10, capacity: 15, coords: { lat: 8.7795, lng: 39.0035 } },
      { id: 'spa', label: 'Thermal Spa', count: 22, capacity: 30, coords: { lat: 8.7800, lng: 39.0015 } },
      { id: 'lobby', label: 'Grand Lobby', count: 12, capacity: 15, coords: { lat: 8.7805, lng: 39.0028 } },
    ],
    rooms: [
      { id: 'b501', number: '501', type: 'Deluxe', status: 'Ready' },
      { id: 'b502', number: '502', type: 'Deluxe', status: 'Available' },
    ]
  },
];

interface ResortContextType {
  activeBranch: Branch;
  setActiveBranch: (branch: Branch) => void;
  branches: Branch[];
  allocateEmployees: (fromZoneId: string, toZoneId: string, amount: number) => void;
  getTotalWorkers: () => number;
  bookings: Guest[];
  addBooking: (guest: Omit<Guest, 'id'>) => void;
  updateRoomStatus: (roomId: string, status: Room['status']) => void;
  assignRoom: (guestId: string, roomNumber: string) => void;
}

const ResortContext = createContext<ResortContextType | undefined>(undefined);

export function ResortProvider({ children }: { children: ReactNode }) {
  const [branches, setBranches] = useState<Branch[]>(defaultBranches);
  const [activeBranchId, setActiveBranchId] = useState<string>(defaultBranches[0].id);
  const [bookings, setBookings] = useState<Guest[]>(defaultBookings);

  const activeBranch = branches.find(b => b.id === activeBranchId) || branches[0];

  const setActiveBranch = (branch: Branch) => {
    setActiveBranchId(branch.id);
  };

  const allocateEmployees = (fromZoneId: string, toZoneId: string, amount: number) => {
    setBranches(prev => prev.map(branch => {
      if (branch.id !== activeBranchId) return branch;
      const newZones = branch.zones.map(zone => {
        if (zone.id === fromZoneId) return { ...zone, count: Math.max(0, zone.count - amount) };
        if (zone.id === toZoneId) return { ...zone, count: Math.min(zone.capacity, zone.count + amount) };
        return zone;
      });
      return { ...branch, zones: newZones };
    }));
  };

  const addBooking = (guest: Omit<Guest, 'id'>) => {
    const newGuest: Guest = { ...guest, id: `g${Date.now()}` };
    setBookings(prev => [...prev, newGuest]);
  };

  const updateRoomStatus = (roomId: string, status: Room['status']) => {
    setBranches(prev => prev.map(branch => {
      if (branch.id !== activeBranchId) return branch;
      const newRooms = branch.rooms.map(room => room.id === roomId ? { ...room, status } : room);
      return { ...branch, rooms: newRooms };
    }));
  };

  const assignRoom = (guestId: string, roomNumber: string) => {
    setBookings(prev => prev.map(g => g.id === guestId ? { ...g, roomNumber, status: 'Checked-In' } : g));
    // Also update room status in the branch
    setBranches(prev => prev.map(branch => {
      if (branch.id !== activeBranchId) return branch;
      const newRooms = branch.rooms.map(r => r.number === roomNumber ? { ...r, status: 'Occupied' as const } : r);
      return { ...branch, rooms: newRooms };
    }));
  };

  const getTotalWorkers = () => {
    return activeBranch.zones.reduce((acc, zone) => acc + zone.count, 0);
  };

  return (
    <ResortContext.Provider value={{ 
      activeBranch, 
      setActiveBranch, 
      branches,
      allocateEmployees,
      getTotalWorkers,
      bookings,
      addBooking,
      updateRoomStatus,
      assignRoom
    }}>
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
