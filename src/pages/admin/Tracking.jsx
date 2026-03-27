import React from 'react';
import BusTracker from '../../components/map/BusTracker';
import { Card } from '../../components/ui';
import { Radar, ShieldAlert, Cpu } from 'lucide-react';

const AdminTracking = () => {
    return (
        <div className="space-y-12 animate-in fade-in slide-in-from-bottom-5 duration-700">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-2">
                <div className="space-y-2">
                   <h1 className="text-4xl font-black tracking-tighter uppercase italic text-primary flex items-center gap-4">
                      Live Fleet Monitor
                   </h1>
                   <p className="text-muted-foreground text-sm font-medium">Global GPS oversight for all active vehicles in the transit network.</p>
                </div>
                
                <div className="flex items-center gap-6">
                   <div className="flex flex-col items-center gap-1.5 opacity-50">
                      <div className="w-12 h-1 bg-gradient-to-r from-emerald-500 to-transparent rounded-full" />
                      <span className="text-[10px] font-black uppercase tracking-widest leading-none">Healthy</span>
                   </div>
                   <div className="flex flex-col items-center gap-1.5 opacity-50">
                      <div className="w-12 h-1 bg-gradient-to-r from-primary to-transparent rounded-full" />
                      <span className="text-[10px] font-black uppercase tracking-widest leading-none">Full Feed</span>
                   </div>
                </div>
            </div>

            <BusTracker />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
               <Card className="flex items-start gap-4 p-8 bg-white/5 border-white/10 group cursor-default">
                  <div className="p-3 rounded-2xl bg-primary/20 text-primary group-hover:scale-110 transition-transform"><Radar size={24} /></div>
                  <div className="space-y-2">
                     <h4 className="text-sm font-black uppercase tracking-widest">Network Health</h4>
                     <p className="text-xs text-muted-foreground leading-relaxed">System latency is at 14ms across all regions.</p>
                  </div>
               </Card>
               <Card className="flex items-start gap-4 p-8 bg-white/5 border-white/10 group cursor-default">
                  <div className="p-3 rounded-2xl bg-red-500/20 text-red-500 group-hover:scale-110 transition-transform"><ShieldAlert size={24} /></div>
                  <div className="space-y-2">
                     <h4 className="text-sm font-black uppercase tracking-widest">Incident Alerts</h4>
                     <p className="text-xs text-muted-foreground leading-relaxed">No critical incidents reported in the last 24 hours.</p>
                  </div>
               </Card>
               <Card className="flex items-start gap-4 p-8 bg-white/5 border-white/10 group cursor-default">
                  <div className="p-3 rounded-2xl bg-emerald-500/20 text-emerald-500 group-hover:scale-110 transition-transform"><Cpu size={24} /></div>
                  <div className="space-y-2">
                     <h4 className="text-sm font-black uppercase tracking-widest">Server Load</h4>
                     <p className="text-xs text-muted-foreground leading-relaxed">Processing 1,240 GPS signals per second with 12% CPU usage.</p>
                  </div>
               </Card>
            </div>
        </div>
    );
};

export default AdminTracking;
