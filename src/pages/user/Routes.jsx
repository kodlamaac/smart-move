import React, { useState, useMemo } from 'react';
import { 
  Bus, 
  MapPin, 
  Clock, 
  ArrowRight, 
  Search, 
  Filter,
  Navigation,
  ArrowUpDown,
  Zap,
  Tag
} from 'lucide-react';
import { Card, Button, Input } from '../../components/ui';
import BookingModal from '../../components/booking/BookingModal';
import useAppStore from '../../store/useAppStore';

const LiveRoutes = () => {
    const { routes } = useAppStore();
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('all'); // all, popular, luxury, cheap
    const [selectedRoute, setSelectedRoute] = useState(null);

    const filteredRoutes = useMemo(() => {
        return routes.filter(r => 
           r.origin.toLowerCase().includes(search.toLowerCase()) || 
           r.destination.toLowerCase().includes(search.toLowerCase())
        );
    }, [routes, search]);

    return (
        <div className="space-y-12 animate-in fade-in slide-in-from-bottom-5 duration-700">
            {/* Page Title & Search */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-2">
                <div className="space-y-2">
                   <h1 className="text-4xl font-black tracking-tighter uppercase italic text-primary">Live Fleet</h1>
                   <p className="text-muted-foreground text-sm font-medium">Explore 24/7 available routes and find your perfect ride.</p>
                </div>
                
                <div className="flex items-center gap-3">
                   <div className="w-80 group">
                      <Input 
                        placeholder="Where to? (e.g. Airport)" 
                        icon={Search}
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="bg-white/5 border-white/10 group-hover:border-white/20 transition-all rounded-2xl h-14"
                      />
                   </div>
                   <Button variant="outline" size="icon" className="h-14 w-14 rounded-2xl border-white/10 hover:bg-white/5">
                      <Filter size={20} />
                   </Button>
                </div>
            </div>

            {/* Quick Filters */}
            <div className="flex gap-4 px-2 overflow-x-auto pb-2 custom-scrollbar">
                {['All Routes', 'Cheapest', 'Fastest', 'Luxury Bus', 'Available Now'].map((tab, idx) => (
                   <button 
                     key={tab} 
                     onClick={() => setFilter(tab.toLowerCase())}
                     className={`px-6 py-2.5 rounded-full text-xs font-black uppercase tracking-widest whitespace-nowrap transition-all
                     ${filter === tab.toLowerCase() ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-white/5 text-muted-foreground hover:bg-white/10 border border-white/5'}`}
                   >
                      {tab}
                   </button>
                ))}
            </div>

            {/* Routes List */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredRoutes.map((route, idx) => (
                    <Card key={route.id} className="group flex flex-col p-0 border-white/5 overflow-hidden transition-all duration-500 hover:ring-2 hover:ring-primary/20 bg-white/[0.01]">
                        {/* Route Header */}
                        <div className="p-6 bg-white/[0.03] space-y-6 flex-1">
                           <div className="flex justify-between items-start">
                              <div className="space-y-1">
                                 <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary bg-primary/10 px-2 py-0.5 rounded-full">Active Path</span>
                                 <h4 className="text-xl font-bold mt-2">Route {route.id}</h4>
                              </div>
                              <div className="text-right">
                                 <p className="text-2xl font-black text-white">${route.price}</p>
                                 <p className="text-[10px] font-bold text-muted-foreground">FLAT RATE</p>
                              </div>
                           </div>

                           <div className="space-y-4 relative">
                              {/* Visual connector */}
                              <div className="absolute left-[7px] top-2 bottom-2 w-0.5 bg-gradient-to-b from-primary to-purple-500 opacity-20" />
                              
                              <div className="flex items-center gap-4 group/item">
                                 <div className="w-4 h-4 rounded-full border-2 border-primary bg-background z-10" />
                                 <div className="flex flex-col">
                                    <span className="text-[10px] font-bold uppercase text-muted-foreground opacity-60">Starting From</span>
                                    <span className="text-sm font-black tracking-tight">{route.origin}</span>
                                 </div>
                              </div>
                              <div className="flex items-center gap-4 group/item">
                                 <div className="w-4 h-4 rounded-full border-2 border-purple-500 bg-background z-10" />
                                 <div className="flex flex-col">
                                    <span className="text-[10px] font-bold uppercase text-muted-foreground opacity-60">Final Destination</span>
                                    <span className="text-sm font-black tracking-tight">{route.destination}</span>
                                 </div>
                              </div>
                           </div>

                           <div className="grid grid-cols-2 gap-4 pt-6 mt-4 border-t border-white/5">
                              <div className="flex items-center gap-2">
                                 <div className="p-1.5 rounded-lg bg-orange-400/10 text-orange-400"><Clock size={14} /></div>
                                 <div className="flex flex-col">
                                    <span className="text-[10px] font-bold text-muted-foreground uppercase leading-none mb-0.5">Time</span>
                                    <span className="text-xs font-black">{route.duration}</span>
                                 </div>
                              </div>
                              <div className="flex items-center gap-2 justify-end">
                                 <div className="flex flex-col items-end">
                                    <span className="text-[10px] font-bold text-muted-foreground uppercase leading-none mb-1">Seats Available</span>
                                    <div className="flex items-center gap-1">
                                       <span className="text-xs font-black text-white">{route.available}</span>
                                       <div className="w-32 h-1.5 bg-white/5 rounded-full overflow-hidden">
                                          <div 
                                             className="h-full bg-primary" 
                                             style={{ width: `${(route.available / route.seats) * 100}%` }} 
                                          />
                                       </div>
                                    </div>
                                 </div>
                              </div>
                           </div>
                        </div>

                        {/* Quick View Button */}
                        <button 
                           onClick={() => setSelectedRoute(route)}
                           className="w-full bg-white/5 hover:bg-primary py-4 transition-all duration-300 font-bold uppercase text-xs tracking-widest flex items-center justify-center gap-2 border-t border-white/5 group-hover:text-white"
                        >
                           Reserve Seat <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </Card>
                ))}
            </div>

            {/* Empty state */}
            {filteredRoutes.length === 0 && (
                <div className="flex flex-col items-center justify-center py-24 text-center space-y-4">
                    <div className="p-6 rounded-full bg-white/5 text-muted-foreground opacity-20"><Search size={64} /></div>
                    <div className="space-y-1">
                        <h4 className="text-xl font-bold">No routes found</h4>
                        <p className="text-sm text-muted-foreground">Try searching for a different destination.</p>
                    </div>
                </div>
            )}

            {/* Modal */}
            {selectedRoute && (
                <BookingModal 
                    route={selectedRoute} 
                    onClose={() => setSelectedRoute(null)} 
                />
            )}
        </div>
    );
};

export default LiveRoutes;
