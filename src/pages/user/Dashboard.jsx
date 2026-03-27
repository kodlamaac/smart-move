import React, { useState } from 'react';
import { 
  Bus, 
  MapPin, 
  TrendingUp, 
  Users, 
  Clock, 
  ArrowRight, 
  Search, 
  Filter,
  Ticket,
  Navigation
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Card, Button, Input } from '../../components/ui';
import useAppStore from '../../store/useAppStore';

const StatCard = ({ icon: Icon, label, value, trend, color = 'primary' }) => (
  <Card className="flex flex-col gap-3 group relative overflow-hidden">
    <div className={`absolute top-0 right-0 w-24 h-24 bg-${color}/5 rounded-full blur-3xl -mr-12 -mt-12 group-hover:bg-${color}/20 transition-all duration-700`} />
    <div className={`p-2 rounded-lg bg-${color}/10 text-${color} w-fit`}>
      <Icon size={20} />
    </div>
    <div className="flex flex-col">
      <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest leading-none mb-1">{label}</span>
      <div className="flex items-baseline gap-2">
         <span className="text-2xl font-black">{value}</span>
         {trend && <span className="text-[10px] font-black text-emerald-400 bg-emerald-400/10 px-1.5 py-0.5 rounded-full">+{trend}%</span>}
      </div>
    </div>
  </Card>
);

const UserDashboard = () => {
    const { routes, bookings, user } = useAppStore();
    const [search, setSearch] = useState('');
    
    const activeBookings = bookings.filter(b => b.status === 'active');
    
    const navigate = useNavigate();
    
    return (
        <div className="space-y-10 animate-in fade-in slide-in-from-bottom-5 duration-700">
            {/* Greeting & Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="md:col-span-2 lg:col-span-1 flex flex-col justify-center gap-1.5 px-2">
                   <h1 className="text-3xl font-black tracking-tighter">Fast & Smart</h1>
                   <p className="text-muted-foreground text-sm font-medium">Hello, {user?.name.split(' ')[0]}! Ready for your next trip?</p>
                </div>
                <StatCard icon={Ticket} label="Active Tickets" value={activeBookings.length} color="primary" />
                <StatCard icon={TrendingUp} label="Total Travel" value="230 km" trend="12" color="purple-500" />
                <StatCard icon={Clock} label="Wait Time" value="4.5 min" trend="-2" color="emerald-500" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
               {/* Left: Interactive Routes Search */}
               <div className="lg:col-span-2 space-y-6">
                  <div className="flex items-center justify-between">
                     <h3 className="text-xl font-black flex items-center gap-2">
                        <Navigation size={22} className="text-primary" /> Popular Routes
                     </h3>
                     <Button variant="ghost" size="sm" className="text-xs font-bold text-primary group" onClick={() => navigate('/routes')}>
                        See all <ArrowRight size={14} className="ml-1 group-hover:translate-x-1 transition-transform" />
                     </Button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     {routes.slice(0, 4).map((route) => (
                        <Card key={route.id} hover className="group p-5 border-white/5 bg-white/[0.02]">
                           <div className="flex justify-between items-start mb-6">
                              <div className="space-y-1">
                                 <div className="flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                                    <span className="text-xs font-bold text-muted-foreground uppercase">{route.origin}</span>
                                 </div>
                                 <div className="flex flex-col pl-3 border-l border-white/10 py-1">
                                    <ArrowRight size={12} className="text-muted-foreground -ml-4.5 mb-1" />
                                    <span className="text-sm font-black">{route.destination}</span>
                                 </div>
                              </div>
                              <div className="text-right">
                                 <p className="text-xl font-black tracking-tight text-white">${route.price}</p>
                                 <p className="text-[10px] font-bold text-muted-foreground uppercase">Per Ticket</p>
                              </div>
                           </div>

                           <div className="flex items-center justify-between pt-4 border-t border-white/5">
                              <div className="flex items-center gap-4 text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                                 <div className="flex items-center gap-1.5">
                                    <Clock size={12} /> {route.duration}
                                 </div>
                                 <div className="flex items-center gap-1.5">
                                    <Bus size={12} /> {route.available} left
                                 </div>
                              </div>
                              <Button variant="ghost" size="icon" className="group-hover:bg-primary group-hover:text-white rounded-lg">
                                 <ArrowRight size={16} />
                              </Button>
                           </div>
                        </Card>
                     ))}
                  </div>
               </div>

               {/* Right: Active Ticket Preview & Quick Actions */}
               <div className="space-y-6">
                  <h3 className="text-xl font-black px-2">Recent Ticket</h3>
                  {activeBookings.length > 0 ? (
                    <Card className="relative overflow-hidden bg-gradient-to-br from-primary/20 via-primary/5 to-transparent border-primary/20 group">
                      <div className="absolute -right-8 -bottom-8 opacity-5 text-white transform rotate-12 group-hover:rotate-0 transition-transform duration-700">
                         <Ticket size={200} strokeWidth={1} />
                      </div>

                      <div className="space-y-6 relative z-10">
                         <div className="flex items-center justify-between">
                            <span className="text-[10px] font-black uppercase tracking-[0.2em] bg-primary text-white px-2.5 py-1 rounded-full">Boarding Soon</span>
                            <span className="text-lg font-black">{activeBookings[0].time}</span>
                         </div>

                         <div className="space-y-3">
                            <div>
                               <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">From</p>
                               <p className="text-lg font-black leading-tight truncate">{activeBookings[0].origin}</p>
                            </div>
                            <div className="w-full flex items-center gap-4">
                                <div className="h-[2px] flex-1 bg-gradient-to-r from-primary to-transparent" />
                                <Bus size={14} className="text-primary animate-pulse" />
                                <div className="h-[2px] flex-1 bg-gradient-to-l from-primary to-transparent" />
                            </div>
                            <div className="text-right">
                               <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">To</p>
                               <p className="text-lg font-black leading-tight truncate">{activeBookings[0].destination}</p>
                            </div>
                         </div>

                         <div className="pt-4 border-dashed border-t-2 border-primary/20 flex gap-4">
                            <div className="flex-1">
                               <p className="text-[10px] font-bold text-muted-foreground uppercase">SeatNo</p>
                               <p className="font-black text-white">{activeBookings[0].seat}</p>
                            </div>
                            <div className="flex-1 text-right">
                               <p className="text-[10px] font-bold text-muted-foreground uppercase">TicketID</p>
                               <p className="font-black text-white">{activeBookings[0].id}</p>
                            </div>
                         </div>

                         <Button className="w-full" onClick={() => navigate('/tickets')}>View QR Code</Button>
                      </div>
                    </Card>
                  ) : (
                    <Card className="flex flex-col items-center justify-center py-10 text-center gap-4 border-dashed bg-transparent border-white/10">
                        <div className="p-4 rounded-2xl bg-white/5 text-muted-foreground">
                           <Ticket size={32} />
                        </div>
                        <div>
                           <p className="font-bold">No Active Tickets</p>
                           <p className="text-xs text-muted-foreground mt-1">Book a trip to see it here</p>
                        </div>
                        <Button variant="outline" size="sm" onClick={() => navigate('/routes')}>Find Route</Button>
                    </Card>
                  )}

                  <div className="grid grid-cols-2 gap-4">
                     <Card className="text-center p-4 hover:bg-white/5 cursor-pointer flex flex-col items-center gap-2 border-white/5">
                        <div className="p-2 rounded-lg bg-emerald-400/10 text-emerald-400"><TrendingUp size={20} /></div>
                        <span className="text-[10px] font-bold uppercase tracking-widest">Pricing</span>
                     </Card>
                     <Card className="text-center p-4 hover:bg-white/5 cursor-pointer flex flex-col items-center gap-2 border-white/5">
                        <div className="p-2 rounded-lg bg-blue-400/10 text-blue-400"><Users size={20} /></div>
                        <span className="text-[10px] font-bold uppercase tracking-widest">Share Trip</span>
                     </Card>
                  </div>
               </div>
            </div>
        </div>
    );
};

export default UserDashboard;
