'use client';

import React, { useState } from 'react';
import { useResort } from '@/components/resort-context';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  Building2, 
  UserPlus, 
  Key, 
  Search, 
  Calendar, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  ChevronRight,
  User,
  Activity,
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
    <div className="w-full space-y-12 pb-32 animate-in fade-in duration-1000">
      
      {/* Header */}
      <div className="flex items-center justify-between py-6">
        <div className="space-y-4">
           <div className="flex items-center gap-4">
              <div className="bg-stone-900 p-3 rounded-2xl text-white shadow-premium">
                  <Building2 className="size-6 text-emerald-400" />
              </div>
              <h2 className="text-4xl font-black tracking-tighter text-stone-900 uppercase tracking-[0.3em] leading-none">Front Desk Terminal</h2>
           </div>
           <p className="text-stone-500 text-[12px] font-black uppercase tracking-widest leading-relaxed">
              Guest registration and room inventory sync for {activeBranch.name}
           </p>
        </div>
        <div className="flex items-center gap-4">
           <Badge variant="outline" className="h-12 px-8 rounded-2xl border-stone-100 bg-stone-50 text-stone-900 font-black uppercase tracking-widest text-[11px] shadow-sm border-2">
              <Activity className="size-4 mr-2 text-emerald-500" />
              Terminal Active
           </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left Column: Guest Management */}
        <div className="lg:col-span-5 space-y-12">
          
          {/* New Registration */}
          <Card className="shadow-none border-2 border-stone-100 rounded-[3rem] bg-white overflow-hidden shadow-soft hover:shadow-premium transition-all duration-500">
            <CardHeader className="p-10 pb-6">
              <CardTitle className="text-xl font-black uppercase tracking-tighter flex items-center gap-3">
                <UserPlus className="size-6 text-stone-300" />
                Register New Guest
              </CardTitle>
              <CardDescription className="text-[11px] font-black text-stone-400 uppercase tracking-widest mt-2">Create guest profile & operational node</CardDescription>
            </CardHeader>
            <CardContent className="p-10 pt-0">
              <form onSubmit={handleRegister} className="space-y-6">
                 <div className="space-y-3">
                    <Label className="text-[11px] font-black text-stone-300 uppercase tracking-widest">Full Name</Label>
                    <Input 
                      placeholder="e.g. Dawit Tesfaye" 
                      className="h-14 bg-stone-50 border-stone-100 rounded-2xl text-sm font-bold tracking-tight focus-visible:ring-stone-900 transition-all shadow-inner"
                      value={newGuest.name}
                      onChange={e => setNewGuest({...newGuest, name: e.target.value})}
                    />
                 </div>
                 <div className="space-y-3">
                    <Label className="text-[11px] font-black text-stone-300 uppercase tracking-widest">Email Address</Label>
                    <Input 
                      type="email"
                      placeholder="dawit@kuriftu.com" 
                      className="h-14 bg-stone-50 border-stone-100 rounded-2xl text-sm font-bold tracking-tight focus-visible:ring-stone-900 transition-all shadow-inner"
                      value={newGuest.email}
                      onChange={e => setNewGuest({...newGuest, email: e.target.value})}
                    />
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-3">
                        <Label className="text-[11px] font-black text-stone-300 uppercase tracking-widest">Check In</Label>
                        <Input 
                          placeholder="Apr 4" 
                          className="h-14 bg-stone-50 border-stone-100 rounded-2xl text-sm font-bold tracking-tight focus-visible:ring-stone-900 transition-all shadow-inner"
                          value={newGuest.checkIn}
                          onChange={e => setNewGuest({...newGuest, checkIn: e.target.value})}
                        />
                    </div>
                    <div className="space-y-3">
                        <Label className="text-[11px] font-black text-stone-300 uppercase tracking-widest">Check Out</Label>
                        <Input 
                          placeholder="Apr 6" 
                          className="h-14 bg-stone-50 border-stone-100 rounded-2xl text-sm font-bold tracking-tight focus-visible:ring-stone-900 transition-all shadow-inner"
                          value={newGuest.checkOut}
                          onChange={e => setNewGuest({...newGuest, checkOut: e.target.value})}
                        />
                    </div>
                 </div>
                 <Button type="submit" className="w-full h-16 rounded-[1.5rem] bg-stone-900 text-white font-black uppercase tracking-[0.3em] text-[12px] shadow-premium hover:scale-[1.02] active:scale-95 duration-500">
                    Register Node
                    <ArrowRight className="size-4 ml-2" />
                 </Button>
              </form>
            </CardContent>
          </Card>

          {/* Pending Allocation Ledger */}
          <div className="space-y-6">
             <h3 className="text-sm font-black text-stone-900 uppercase tracking-[0.4em] px-4 flex items-center justify-between">
                <span>Pending Assignment</span>
                <Badge className="bg-stone-50 text-stone-400 font-bold border-none">{pendingBookings.length} Nodes</Badge>
             </h3>
             <div className="space-y-4">
                {pendingBookings.map((guest) => (
                  <div 
                    key={guest.id} 
                    onClick={() => setSelectedGuestId(guest.id)}
                    className={`p-6 rounded-[2rem] border-2 transition-all cursor-pointer group flex items-center justify-between ${
                      selectedGuestId === guest.id ? 'bg-stone-900 border-stone-900 text-white shadow-premium scale-[1.05]' : 'bg-white border-stone-100 text-stone-900 shadow-soft'
                    }`}
                  >
                    <div className="flex items-center gap-6">
                        <div className={`size-12 rounded-xl flex items-center justify-center ${selectedGuestId === guest.id ? 'bg-white/10' : 'bg-stone-50'}`}>
                            <User className={`size-6 ${selectedGuestId === guest.id ? 'text-emerald-400' : 'text-stone-300'}`} />
                        </div>
                        <div className="space-y-1">
                            <span className="text-sm font-black uppercase tracking-tighter block">{guest.name}</span>
                            <span className={`text-[10px] font-black uppercase tracking-widest ${selectedGuestId === guest.id ? 'text-white/40' : 'text-stone-300'}`}>
                                {guest.checkIn} — {guest.checkOut}
                            </span>
                        </div>
                    </div>
                    {selectedGuestId === guest.id ? <Zap className="size-4 text-emerald-400 animate-pulse" /> : <ChevronRight className="size-4 text-stone-200 group-hover:translate-x-1 transition-transform" />}
                  </div>
                ))}
             </div>
          </div>

        </div>

        {/* Right Column: Room Matrix */}
        <div className="lg:col-span-7 space-y-12">
          
          <Card className="shadow-none border-2 border-stone-100 rounded-[4rem] bg-white overflow-hidden shadow-soft">
            <CardHeader className="p-12 pb-8 border-b border-stone-50">
               <div className="flex justify-between items-center">
                  <div className="space-y-2">
                    <CardTitle className="text-3xl font-black uppercase tracking-tighter flex items-center gap-4">
                        <Key className="size-8 text-stone-900" />
                        Asset Matrix
                    </CardTitle>
                    <CardDescription className="text-[12px] font-black text-stone-500 uppercase tracking-widest">Real-time room status and allocation Grid</CardDescription>
                  </div>
                  <div className="flex items-center gap-3">
                     {['Available', 'Occupied', 'Ready', 'Maintenance'].map(status => (
                        <div key={status} className="flex items-center gap-2">
                            <div className={`size-2.5 rounded-full ${
                                status === 'Available' ? 'bg-stone-100' :
                                status === 'Occupied' ? 'bg-stone-900' :
                                status === 'Ready' ? 'bg-emerald-500' : 'bg-amber-500'
                            }`} />
                            <span className="text-[9px] font-black text-stone-400 uppercase tracking-widest">{status}</span>
                        </div>
                     ))}
                  </div>
               </div>
            </CardHeader>
            <CardContent className="p-12">
               <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
                  {activeBranch.rooms.map((room) => {
                    const isSelectable = room.status === 'Available' || room.status === 'Ready';
                    return (
                        <button
                          key={room.id}
                          disabled={!selectedGuestId || !isSelectable}
                          onClick={() => selectedGuestId && assignRoom(selectedGuestId, room.number)}
                          className={`flex flex-col items-center justify-center p-8 rounded-[2.5rem] border-2 transition-all duration-300 relative group ${
                             room.status === 'Occupied' ? 'bg-stone-900 border-stone-900 text-white shadow-premium' :
                             room.status === 'Ready' ? 'bg-white border-emerald-500 text-stone-900 shadow-soft' :
                             room.status === 'Maintenance' ? 'bg-amber-50 border-amber-200 text-amber-700' :
                             'bg-stone-50/50 border-stone-100 text-stone-400 hover:border-stone-900 hover:bg-white hover:text-stone-900 cursor-pointer shadow-none'
                          } ${(!selectedGuestId && isSelectable) ? 'opacity-80' : ''}`}
                        >
                            <span className="text-[10px] font-black uppercase tracking-[0.2em] mb-3 opacity-40">{room.type}</span>
                            <span className="text-3xl font-black tracking-tighter leading-none mb-4">{room.number}</span>
                            <div className={`size-1.5 rounded-full ${
                                room.status === 'Occupied' ? 'bg-emerald-400' : 
                                room.status === 'Ready' ? 'bg-emerald-500 animate-pulse' : 
                                room.status === 'Maintenance' ? 'bg-amber-500' : 'bg-stone-300'
                            }`} />
                            
                            {selectedGuestId && isSelectable && (
                                <div className="absolute inset-0 bg-stone-900 text-white rounded-[2.5rem] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                    <span className="text-[10px] font-black uppercase tracking-[0.3em]">Assign Hub</span>
                                </div>
                            )}
                        </button>
                    );
                  })}
               </div>
            </CardContent>
          </Card>

          {/* Active Ledger */}
          <div className="space-y-6">
             <h3 className="text-sm font-black text-stone-900 uppercase tracking-[0.4em] px-4 flex items-center justify-between">
                <span>Active Occupants</span>
                <Badge className="bg-stone-900 text-white font-bold border-none">{activeBookings.length} Nodes</Badge>
             </h3>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {activeBookings.map((guest) => (
                  <div key={guest.id} className="p-8 bg-white border-2 border-stone-100 rounded-[3rem] shadow-soft hover:shadow-premium transition-all duration-500 flex items-center gap-6">
                     <div className="size-16 bg-stone-50 rounded-2xl flex items-center justify-center text-stone-300">
                        <CheckCircle2 className="size-8 text-emerald-500" />
                     </div>
                     <div className="space-y-2">
                        <h4 className="text-xl font-black text-stone-900 uppercase tracking-tighter leading-none">{guest.name}</h4>
                        <div className="flex items-center gap-3">
                           <Badge className="bg-stone-900 text-white text-[10px] uppercase font-black tracking-widest px-3 h-6">Room {guest.roomNumber}</Badge>
                           <span className="text-[10px] font-black text-stone-300 uppercase tracking-widest">{guest.email}</span>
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
