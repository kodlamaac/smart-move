import React from 'react';
import { Network, Plus, Search, Filter, Trash2, Edit2, MapPin } from 'lucide-react';
import { Card, Button, Input } from '../../components/ui';
import useAppStore from '../../store/useAppStore';

const ManageRoutes = () => {
    const { routes } = useAppStore();

    return (
        <div className="space-y-12 animate-in fade-in slide-in-from-bottom-5 duration-700">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-2">
                <div className="space-y-2">
                   <h1 className="text-4xl font-black tracking-tighter uppercase italic text-primary flex items-center gap-4">Route Planning</h1>
                   <p className="text-muted-foreground text-sm font-medium">Design and optimize travel paths across the city network.</p>
                </div>
                <Button className="h-14 px-8 uppercase text-xs font-black tracking-widest flex items-center gap-2"><Plus size={18} /> New Route</Button>
            </div>

            <Card className="p-0 border-white/5 overflow-hidden">
                <div className="p-8 pb-4 flex items-center justify-between">
                    <h3 className="text-xl font-black uppercase italic tracking-tight">Active Paths</h3>
                    <div className="flex items-center gap-2">
                        <Input placeholder="Search routes..." icon={Search} className="h-12 text-xs w-64 bg-white/5 border-white/10" />
                        <Button variant="ghost" size="icon" className="p-2.5 rounded-xl"><Filter size={18} /></Button>
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-white/5 text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                                <th className="px-8 py-4">Route ID</th>
                                <th className="px-6 py-4">Connection</th>
                                <th className="px-6 py-4">Price</th>
                                <th className="px-6 py-4">Duration</th>
                                <th className="px-6 py-4">Demand</th>
                                <th className="px-8 py-4 text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="text-sm font-medium">
                            {routes.map((route) => (
                                <tr key={route.id} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors group">
                                    <td className="px-8 py-6 font-mono font-bold text-primary">#{route.id}</td>
                                    <td className="px-6 py-6 font-black text-white">{route.origin} → {route.destination}</td>
                                    <td className="px-6 py-6 font-bold text-white">${route.price}</td>
                                    <td className="px-6 py-6 font-bold text-muted-foreground">{route.duration}</td>
                                    <td className="px-6 py-6">
                                        <span className="px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-emerald-400/20 text-emerald-400">High</span>
                                    </td>
                                    <td className="px-8 py-6 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                           <button className="p-2 hover:bg-white/10 rounded-lg text-muted-foreground hover:text-white transition-colors"><Edit2 size={16} /></button>
                                           <button className="p-2 hover:bg-white/10 rounded-lg text-red-400/50 hover:text-red-400 transition-colors"><Trash2 size={16} /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
};

export default ManageRoutes;
