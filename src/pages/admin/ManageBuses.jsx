import React from 'react';
import { Bus, Plus, Search, Filter, Trash2, Edit2, MoreVertical } from 'lucide-react';
import { Card, Button, Input } from '../../components/ui';
import useAppStore from '../../store/useAppStore';

const ManageBuses = () => {
    const { buses } = useAppStore();

    return (
        <div className="space-y-12 animate-in fade-in slide-in-from-bottom-5 duration-700">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-2">
                <div className="space-y-2">
                   <h1 className="text-4xl font-black tracking-tighter uppercase italic text-primary flex items-center gap-4">Fleet Management</h1>
                   <p className="text-muted-foreground text-sm font-medium">Add, edit, or decommission vehicles from the active fleet.</p>
                </div>
                <Button className="h-14 px-8 uppercase text-xs font-black tracking-widest flex items-center gap-2"><Plus size={18} /> Add New Vehicle</Button>
            </div>

            <Card className="p-0 border-white/5 overflow-hidden">
                <div className="p-8 pb-4 flex items-center justify-between">
                    <h3 className="text-xl font-black uppercase italic tracking-tight">Vehicle Registry</h3>
                    <div className="flex items-center gap-2">
                        <Input placeholder="Search fleet..." icon={Search} className="h-12 text-xs w-64 bg-white/5 border-white/10" />
                        <Button variant="ghost" size="icon" className="p-2.5 rounded-xl"><Filter size={18} /></Button>
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-white/5 text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                                <th className="px-8 py-4">Vehicle ID</th>
                                <th className="px-6 py-4">Call Sign</th>
                                <th className="px-6 py-4">Type</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4">Maintenance</th>
                                <th className="px-8 py-4 text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="text-sm font-medium">
                            {buses.map((bus) => (
                                <tr key={bus.id} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors group">
                                    <td className="px-8 py-6 font-mono font-bold text-primary">#{bus.id}</td>
                                    <td className="px-6 py-6 font-black text-white">{bus.name}</td>
                                    <td className="px-6 py-6 font-bold text-muted-foreground">Standard 50-Seater</td>
                                    <td className="px-6 py-6">
                                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-widest
                                        ${bus.status === 'On time' ? 'bg-emerald-400/20 text-emerald-400' : 'bg-red-400/20 text-red-100'}`}>
                                            {bus.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-6 text-[10px] font-black uppercase opacity-60">Passed March 20</td>
                                    <td className="px-8 py-6 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                           <button className="p-2 hover:bg-white/10 rounded-lg text-muted-foreground hover:text-white transition-colors"><Edit2 size={16} /></button>
                                           <button className="p-2 hover:bg-white/10 rounded-lg text-red-400/50 hover:text-red-400 transition-colors"><Trash2 size={16} /></button>
                                           <button className="p-2 hover:bg-white/10 rounded-lg text-muted-foreground"><MoreVertical size={16} /></button>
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

export default ManageBuses;
