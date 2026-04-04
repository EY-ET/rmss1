'use client';

import React, { useState } from 'react';
import { useResort } from '@/components/resort-context';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  UserPlus, 
  Key, 
  CheckCircle2, 
  ChevronRight,
  User,
  Zap,
  ArrowRight
} from 'lucide-react';

export function BookingTerminal() {
  const { activeBranch, bookings, addBooking, assignRoom } = useResort();
  const [newGuest, setNewGuest] = useState({ name: '', email: '', checkIn: 'Apr 4', checkOut: 'Apr 6' });
  const [selectedGuestId, setSelectedGuestId] = useState<string | null>(null);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (newGuest.name && newGuest.email) {
      addBooking({ ...newGuest, status: 'Pending' });
      setNewGuest({ name: '', email: '', checkIn: 'Apr 4', checkOut: 'Apr 6' });
    }
  };

  const pendingBookings = bookings.filter(b => b.status === 'Pending');
  const activeBookings = bookings.filter(b => b.status === 'Checked-In');

  return (
    <div className="w-full space-y-4 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        
        {/* Left Column: Guest Management */}
        <div className="lg:col-span-5 space-y-4">
          
          {/* New Registration */}
          <div className="bg-white rounded-xl border border-stone-200 p-5">
            <div className="flex flex-col gap-1 mb-5">
              <h2 className="text-[15px] font-semibold text-stone-900 flex items-center gap-2.5">
                <UserPlus className="size-4 text-stone-500" />
                Register New Guest
              </h2>
              <span className="text-[12px] text-stone-400">Create guest profile and reservation details</span>
            </div>
            
            <form onSubmit={handleRegister} className="space-y-6">
                 <div className="space-y-3">
                    <Label className="text-[12px] text-stone-500">Full Name</Label>
                    <Input 
                      placeholder="e.g. Dawit Tesfaye" 
                      className="h-9 border-stone-200 bg-white"
                      value={newGuest.name}
                      onChange={e => setNewGuest({...newGuest, name: e.target.value})}
                    />
                 </div>
                 <div className="space-y-3">
                    <Label className="text-[12px] text-stone-500">Email Address</Label>
                    <Input 
                      type="email"
                      placeholder="dawit@kuriftu.com" 
                      className="h-9 border-stone-200 bg-white"
                      value={newGuest.email}
                      onChange={e => setNewGuest({...newGuest, email: e.target.value})}
                    />
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-3">
                        <Label className="text-[12px] text-stone-500">Check In</Label>
                        <Input 
                          placeholder="Apr 4" 
                          className="h-9 border-stone-200 bg-white"
                          value={newGuest.checkIn}
                          onChange={e => setNewGuest({...newGuest, checkIn: e.target.value})}
                        />
                    </div>
                    <div className="space-y-3">
                        <Label className="text-[12px] text-stone-500">Check Out</Label>
                        <Input 
                          placeholder="Apr 6" 
                          className="h-9 border-stone-200 bg-white"
                          value={newGuest.checkOut}
                          onChange={e => setNewGuest({...newGuest, checkOut: e.target.value})}
                        />
                    </div>
                 </div>
                 <Button type="submit" className="w-full h-9 rounded-lg bg-stone-900 text-white text-[12px] font-medium">
                    Register
                    <ArrowRight className="size-3.5 ml-1.5" />
                 </Button>
              </form>
          </div>

          {/* Pending Allocation Ledger */}
          <div className="bg-white rounded-xl border border-stone-200 p-5">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-[15px] font-semibold text-stone-900">Pending assignments</h2>
              <Badge variant="outline" className="h-6 px-2.5 text-[10px] border-stone-200 bg-white text-stone-500">
                {pendingBookings.length}
              </Badge>
            </div>
            
            <div className="space-y-2.5">
              {pendingBookings.length === 0 && (
                <div className="text-[12px] text-stone-400">No pending guests.</div>
              )}
              {pendingBookings.map((guest) => (
                <div
                  key={guest.id}
                  onClick={() => setSelectedGuestId(guest.id)}
                  className={`p-3 rounded-lg border transition-colors cursor-pointer group flex items-center justify-between ${
                    selectedGuestId === guest.id ? 'bg-stone-900 border-stone-900 text-white' : 'bg-white border-stone-200 text-stone-900 hover:border-stone-300'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className={`size-8 rounded-md flex items-center justify-center ${selectedGuestId === guest.id ? 'bg-white/10' : 'bg-stone-50'}`}>
                      <User className={`size-4 ${selectedGuestId === guest.id ? 'text-emerald-400' : 'text-stone-400'}`} />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[13px] font-medium block truncate">{guest.name}</span>
                      <span className={`text-[11px] ${selectedGuestId === guest.id ? 'text-white/70' : 'text-stone-400'}`}>
                        {guest.checkIn} — {guest.checkOut}
                      </span>
                    </div>
                  </div>
                  {selectedGuestId === guest.id ? <Zap className="size-3.5 text-emerald-400" /> : <ChevronRight className="size-3.5 text-stone-300 group-hover:translate-x-0.5 transition-transform" />}
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column: Room Matrix */}
        <div className="lg:col-span-7 space-y-4">
          
          <div className="bg-white rounded-xl border border-stone-200 p-5">
            <div className="flex justify-between items-center mb-5">
              <div className="flex flex-col gap-1">
                <h2 className="text-[15px] font-semibold text-stone-900 flex items-center gap-2.5">
                  <Key className="size-4 text-stone-500" />
                  Asset Matrix
                </h2>
                <span className="text-[12px] text-stone-400">Assign selected guests to available rooms</span>
              </div>
              <div className="flex items-center gap-2">
                 {['Available', 'Occupied', 'Ready', 'Maintenance'].map(status => (
                        <div key={status} className="flex items-center gap-2">
                            <div className={`size-2.5 rounded-full ${
                                status === 'Available' ? 'bg-stone-100' :
                                status === 'Occupied' ? 'bg-stone-900' :
                                status === 'Ready' ? 'bg-emerald-500' : 'bg-amber-500'
                            }`} />
                             <span className="text-[11px] text-stone-500">{status}</span>
                        </div>
                     ))}
                  </div>
               </div>
               
               <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-2.5">
                  {activeBranch.rooms.map((room) => {
                    const isSelectable = room.status === 'Available' || room.status === 'Ready';
                    return (
                        <button
                          key={room.id}
                          disabled={!selectedGuestId || !isSelectable}
                          onClick={() => selectedGuestId && assignRoom(selectedGuestId, room.number)}
                            className={`flex flex-col items-start justify-center p-3 rounded-lg border transition-colors duration-200 relative group min-h-[86px] ${
                              room.status === 'Occupied' ? 'bg-stone-900 border-stone-900 text-white' :
                              room.status === 'Ready' ? 'bg-emerald-50 border-emerald-200 text-emerald-700' :
                             room.status === 'Maintenance' ? 'bg-amber-50 border-amber-200 text-amber-700' :
                              'bg-white border-stone-200 text-stone-700 hover:border-stone-300 cursor-pointer'
                          } ${(!selectedGuestId && isSelectable) ? 'opacity-80' : ''}`}
                        >
                             <span className="text-[10px] text-stone-400 mb-1">{room.type}</span>
                             <span className="text-[16px] font-semibold tracking-[-0.01em] mb-2">{room.number}</span>
                            <div className={`size-1.5 rounded-full ${
                                room.status === 'Occupied' ? 'bg-emerald-400' : 
                                room.status === 'Ready' ? 'bg-emerald-500 animate-pulse' : 
                                room.status === 'Maintenance' ? 'bg-amber-500' : 'bg-stone-300'
                            }`} />
                            
                            {selectedGuestId && isSelectable && (
                              <div className="absolute inset-0 bg-stone-900 text-white rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                <span className="text-[10px] font-medium">Assign</span>
                                </div>
                            )}
                        </button>
                    );
                  })}
               </div>
          </div>

          {/* Active Ledger */}
          <div className="bg-white rounded-xl border border-stone-200 p-5">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-[15px] font-semibold text-stone-900">Active occupants</h2>
              <Badge variant="outline" className="h-6 px-2.5 text-[10px] border-stone-200 bg-white text-stone-500">
                {activeBookings.length}
              </Badge>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {activeBookings.length === 0 && (
                <div className="text-[12px] text-stone-400">No checked-in guests yet.</div>
              )}
                {activeBookings.map((guest) => (
                  <div key={guest.id} className="p-3 bg-stone-50/50 border border-stone-100 rounded-lg flex items-start gap-3">
                    <div className="size-7 rounded-md bg-white border border-stone-200 flex items-center justify-center text-emerald-500">
                      <CheckCircle2 className="size-4" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-[13px] font-medium text-stone-900 truncate">{guest.name}</h4>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge className="bg-stone-900 text-white text-[10px] px-2 h-5">Room {guest.roomNumber}</Badge>
                        <span className="text-[11px] text-stone-400 truncate">{guest.email}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
          </div>

        </div>

      </div>

    </div>
  );
}
