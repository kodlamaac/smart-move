import React from 'react';
import BusTracker from '../../components/map/BusTracker';
import { Card } from '../../components/ui';
import { Radar, Radio, ShieldCheck } from 'lucide-react';

const Tracking = () => {
    return (
        <div className="space-y-12 animate-in fade-in slide-in-from-bottom-5 duration-700">
            {/* Page Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-2">
                <div className="space-y-2">
                   <h1 className="text-4xl font-black tracking-tighter uppercase italic text-primary flex items-center gap-4">
                      <Radar size={40} className="text-primary animate-pulse" /> Live Fleet
                   </h1>
                   <p className="text-muted-foreground text-sm font-medium">Real-time GPS tracking of all active buses in the network.</p>
                </div>
                
                <div className="flex items-center gap-6">
                   <div className="flex flex-col items-center gap-1.5 opacity-50">
                      <div className="w-12 h-1 bg-gradient-to-r from-emerald-500 to-transparent rounded-full" />
                      <span className="text-[10px] font-black uppercase tracking-widest leading-none">Healthy</span>
                   </div>
                   <div className="flex flex-col items-center gap-1.5 opacity-50">
                      <div className="w-12 h-1 bg-gradient-to-r from-primary to-transparent rounded-full" />
                      <span className="text-[10px] font-black uppercase tracking-widest leading-none">Tracking</span>
                   </div>
                </div>
            </div>

            {/* Tracker Component */}
            <BusTracker />

            {/* Bottom Info Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
               <Card className="flex items-start gap-4 p-8 bg-white/5 border-white/10 group cursor-default">
                  <div className="p-3 rounded-2xl bg-primary/20 text-primary group-hover:scale-110 transition-transform"><Radio size={24} /></div>
                  <div className="space-y-2">
                     <h4 className="text-sm font-black uppercase tracking-widest">Instant Updates</h4>
                     <p className="text-xs text-muted-foreground leading-relaxed">Our GPS systems update every 3 seconds to provide precise location data within 5 meters.</p>
                  </div>
               </Card>
               <Card className="flex items-start gap-4 p-8 bg-white/5 border-white/10 group cursor-default">
                  <div className="p-3 rounded-2xl bg-emerald-500/20 text-emerald-500 group-hover:scale-110 transition-transform"><ShieldCheck size={24} /></div>
                  <div className="space-y-2">
                     <h4 className="text-sm font-black uppercase tracking-widest">Secure Network</h4>
                     <p className="text-xs text-muted-foreground leading-relaxed">All tracking data is encrypted and only accessible to authorized users and system administrators.</p>
                  </div>
               </Card>
               <Card className="flex items-start gap-4 p-8 bg-white/5 border-white/10 group cursor-default">
                  <div className="p-3 rounded-2xl bg-primary/20 text-primary group-hover:scale-110 transition-transform"><Radar size={24} /></div>
                  <div className="space-y-2">
                     <h4 className="text-sm font-black uppercase tracking-widest">Network Coverage</h4>
                     <p className="text-xs text-muted-foreground leading-relaxed">We cover 98% of the city routes even during peak traffic hours with offline backup systems.</p>
                  </div>
               </Card>
            </div>
        </div>
    );
};

export default Tracking;
