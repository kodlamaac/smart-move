import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { 
  Bus, 
  MapPin, 
  Clock, 
  Navigation, 
  TrendingUp, 
  Info, 
  AlertTriangle,
  ChevronRight,
  ArrowRight
} from 'lucide-react';
import { Card, Button } from '../ui';
import useAppStore from '../../store/useAppStore';

// Custom Marker for Leaflet
const createBusIcon = (color) => {
  return L.divIcon({
    className: 'custom-bus-marker',
    html: `
      <div style="background-color: ${color}; width: 44px; height: 44px; border-radius: 50%; display: flex; align-items: center; justify-content: center; border: 3px solid white; box-shadow: 0 4px 12px rgba(0,0,0,0.3); transition: all 1s ease-in-out;">
         <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8 6h8"/><path d="M6 10h12"/><path d="M11 18h2"/><path d="M4 11V9a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2"/><path d="M18 21a2 2 0 0 0 2-2v-4a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v4a2 2 0 0 0 2 2"/><path d="M8 21v-2"/><path d="M16 21v-2"/></svg>
      </div>
    `,
    iconSize: [44, 44],
    iconAnchor: [22, 22],
  });
};

const MapController = ({ center }) => {
  const map = useMap();
  useEffect(() => {
    if (center) map.setView(center, 14, { animate: true });
  }, [center, map]);
  return null;
};

const BusTracker = () => {
    const { buses, updateBusLocation } = useAppStore();
    const [selectedBus, setSelectedBus] = useState(buses[0]);
    const [mapCenter, setMapCenter] = useState([-1.9441, 30.0619]);

    // Simulate real-time movement
    useEffect(() => {
      const interval = setInterval(() => {
        buses.forEach(bus => {
          const newLat = bus.lat + (Math.random() - 0.5) * 0.001;
          const newLng = bus.lng + (Math.random() - 0.5) * 0.001;
          updateBusLocation(bus.id, { lat: newLat, lng: newLng });
        });
      }, 3000);
      return () => clearInterval(interval);
    }, [buses, updateBusLocation]);

    const handleSelectBus = (bus) => {
       setSelectedBus(bus);
       setMapCenter([bus.lat, bus.lng]);
    };

    return (
        <div className="flex flex-col lg:row h-[700px] gap-6 animate-in fade-in slide-in-from-bottom-5 duration-700">
            {/* Left: Interactive Map */}
            <div className="flex-1 rounded-3xl overflow-hidden border border-white/5 shadow-2xl relative group">
                <MapContainer center={mapCenter} zoom={14} className="h-full w-full">
                    <TileLayer
                        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
                    />
                    <MapController center={mapCenter} />
                    
                    {buses.map(bus => (
                       <Marker 
                          key={bus.id} 
                          position={[bus.lat, bus.lng]} 
                          icon={createBusIcon(bus.status === 'On time' ? '#9333ea' : '#f87171')}
                          eventHandlers={{ mouseover: () => handleSelectBus(bus) }}
                       >
                          <Popup className="premium-popup">
                             <div className="p-2 space-y-2">
                                <h4 className="font-black text-black">{bus.name}</h4>
                                <div className="flex items-center gap-2 text-[10px] font-bold uppercase text-muted-foreground tracking-widest">
                                   <div className={`w-2 h-2 rounded-full ${bus.status === 'On time' ? 'bg-emerald-500' : 'bg-red-500'}`} />
                                   {bus.status} ({bus.delay}m)
                                </div>
                             </div>
                          </Popup>
                       </Marker>
                    ))}
                </MapContainer>

                {/* Map Overlay Stats */}
                <div className="absolute top-6 left-6 z-[1000] hidden md:flex flex-col gap-3">
                   <div className="glass-card px-5 py-3 rounded-2xl border-white/10 flex items-center gap-4">
                      <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-500"><TrendingUp size={16} /></div>
                      <div>
                         <p className="text-[10px] font-black uppercase text-muted-foreground leading-none">Global Status</p>
                         <p className="text-sm font-black text-white">All Systems High</p>
                      </div>
                   </div>
                   <div className="glass-card px-5 py-3 rounded-2xl border-white/10 flex items-center gap-4">
                      <div className="p-2 rounded-lg bg-primary/20 text-primary"><Bus size={16} /></div>
                      <div>
                         <p className="text-[10px] font-black uppercase text-muted-foreground leading-none">Active Fleet</p>
                         <p className="text-sm font-black text-white">{buses.length} Buses Running</p>
                      </div>
                   </div>
                </div>

                {/* Bottom Control Bar */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-[1000] w-[90%] md:w-fit glass-card px-8 py-4 rounded-3xl border-white/10 flex items-center gap-12 overflow-x-auto h-fit">
                   {buses.map(bus => (
                      <button 
                        key={bus.id} 
                        onClick={() => handleSelectBus(bus)}
                        className={`flex flex-col items-center gap-1 transition-all
                        ${selectedBus?.id === bus.id ? 'scale-110 opacity-100 translate-y-[-4px]' : 'opacity-40 hover:opacity-100'}`}
                      >
                         <div className={`w-3 h-3 rounded-full ${bus.status === 'On time' ? 'bg-primary shadow-lg shadow-primary/50' : 'bg-red-400'}`} />
                         <span className="text-[10px] font-black uppercase tracking-widest whitespace-nowrap text-white">{bus.name}</span>
                      </button>
                   ))}
                </div>
            </div>

            {/* Right: Bus Detail Sidebar */}
            <div className="w-full lg:w-96 flex flex-col gap-6">
                <Card className="flex-1 space-y-10 border-white/10 relative overflow-hidden p-8">
                   <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none transform rotate-12 scale-150">
                      <Navigation size={80} />
                   </div>

                   {selectedBus ? (
                      <div className="space-y-10 relative z-10 animate-in slide-in-from-right-10 duration-700">
                         <div className="flex items-center justify-between">
                            <span className="text-[10px] font-black uppercase tracking-[0.2em] bg-primary text-white px-2.5 py-1 rounded-full">{selectedBus.name}</span>
                            <div className={`flex items-center gap-2 text-xs font-black
                            ${selectedBus.status === 'On time' ? 'text-emerald-400' : 'text-red-400'}`}>
                               <div className={`w-2 h-2 rounded-full ${selectedBus.status === 'On time' ? 'bg-emerald-400 animate-pulse' : 'bg-red-400 animate-bounce'}`} />
                               {selectedBus.status}
                            </div>
                         </div>

                         <div className="space-y-8">
                            <div className="flex items-center justify-between group cursor-default">
                               <div className="space-y-1">
                                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest leading-none">Current Speed</p>
                                  <p className="text-3xl font-black bg-gradient-to-r from-white to-white/40 bg-clip-text text-transparent">{selectedBus.speed}</p>
                               </div>
                               <div className="p-4 rounded-2xl bg-white/5 border border-white/10 group-hover:bg-primary/10 group-hover:border-primary/20 transition-all duration-300">
                                  <Clock size={24} className="text-primary" />
                               </div>
                            </div>

                            <div className="space-y-4">
                               <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest flex items-center gap-2">
                                  <Info size={14} className="text-primary" /> Tracking Info
                               </p>
                               <div className="grid grid-cols-2 gap-4">
                                  <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                                     <p className="text-[8px] font-black text-muted-foreground uppercase opacity-40">Lat</p>
                                     <p className="text-xs font-bold font-mono">{selectedBus.lat.toFixed(4)}</p>
                                  </div>
                                  <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                                     <p className="text-[8px] font-black text-muted-foreground uppercase opacity-40">Lng</p>
                                     <p className="text-xs font-bold font-mono">{selectedBus.lng.toFixed(4)}</p>
                                  </div>
                               </div>
                               <div className="p-5 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-between">
                                  <div>
                                     <p className="text-[8px] font-black text-muted-foreground uppercase opacity-40 leading-none mb-1">Estimated Arrival</p>
                                     <p className="text-sm font-black">10:45 AM</p>
                                  </div>
                                  <div className="text-right">
                                     <p className="text-[8px] font-black text-muted-foreground uppercase opacity-40 leading-none mb-1">Next Stop</p>
                                     <p className="text-sm font-black text-primary uppercase">Main Plaza</p>
                                  </div>
                               </div>
                            </div>
                         </div>

                         <div className="pt-8 border-t border-white/5 space-y-4">
                            <div className="flex items-center gap-3 p-4 rounded-2xl bg-red-400/5 border border-red-400/10">
                               <div className="p-1.5 rounded bg-red-400/20 text-red-400"><AlertTriangle size={14} /></div>
                               <p className="text-[10px] font-medium leading-relaxed opacity-60">This bus is {selectedBus.delay} minutes delayed due to heavy traffic on East Gate.</p>
                            </div>
                            <Button className="w-full h-14 uppercase tracking-[0.2em] font-black italic">
                               Join Boarding Group <ArrowRight size={16} className="ml-2" />
                            </Button>
                         </div>
                      </div>
                   ) : (
                      <div className="flex flex-col items-center justify-center h-full text-center space-y-4 opacity-30 italic">
                         <MapPin size={48} />
                         <p>Select a bus on the map to see details</p>
                      </div>
                   )}
                </Card>
            </div>
        </div>
    );
};

export default BusTracker;
