import React from 'react';
import { ShieldCheck, Search, Filter, Trash2, Download, AlertTriangle } from 'lucide-react';
import { Card, Button, Input } from '../../components/ui';

const ScanLogs = () => {
    const logs = [
        { id: 'S1-492', user: 'John Doe', bus: 'Metro 1', time: '10:45 AM', status: 'Approved' },
        { id: 'S1-493', user: 'Jane Smith', bus: 'Metro 1', time: '10:46 AM', status: 'Approved' },
        { id: 'S2-104', user: 'Unknown', bus: 'West 4', time: '10:50 AM', status: 'Denied', reason: 'Invalid ID' },
        { id: 'S4-293', user: 'Alex Ross', bus: 'Airport', time: '10:55 AM', status: 'Approved' }
    ];

    return (
        <div className="space-y-12 animate-in fade-in slide-in-from-bottom-5 duration-700">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-2">
                <div className="space-y-2">
                   <h1 className="text-4xl font-black tracking-tighter uppercase italic text-primary flex items-center gap-4">Security Logs</h1>
                   <p className="text-muted-foreground text-sm font-medium">Audit trail of all ticket scans across the entire network.</p>
                </div>
                <Button variant="secondary" className="h-14 px-8 uppercase text-xs font-black tracking-widest flex items-center gap-2"><Download size={18} /> Download CSV</Button>
            </div>

            <Card className="p-0 border-white/5 overflow-hidden">
                <div className="p-8 pb-4 flex items-center justify-between">
                    <h3 className="text-xl font-black uppercase italic tracking-tight">Access Audit</h3>
                    <div className="flex items-center gap-2">
                        <Input placeholder="Search logs..." icon={Search} className="h-12 text-xs w-64 bg-white/5 border-white/10" />
                        <Button variant="ghost" size="icon" className="p-2.5 rounded-xl"><Filter size={18} /></Button>
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-white/5 text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                                <th className="px-8 py-4">Scan ID</th>
                                <th className="px-6 py-4">User</th>
                                <th className="px-6 py-4">Bus</th>
                                <th className="px-6 py-4">Time</th>
                                <th className="px-6 py-4">Security Status</th>
                                <th className="px-8 py-4 text-right">Verification</th>
                            </tr>
                        </thead>
                        <tbody className="text-sm font-medium">
                            {logs.map((log) => (
                                <tr key={log.id} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                                    <td className="px-8 py-6 font-mono font-bold text-primary">#{log.id}</td>
                                    <td className="px-6 py-6 font-black text-white">{log.user}</td>
                                    <td className="px-6 py-6 font-bold text-muted-foreground">{log.bus}</td>
                                    <td className="px-6 py-6 font-bold">{log.time}</td>
                                    <td className="px-6 py-6">
                                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-widest
                                        ${log.status === 'Approved' ? 'bg-emerald-400/20 text-emerald-400' : 'bg-red-400/20 text-red-100 flex items-center gap-1.5 w-fit'}`}>
                                            {log.status === 'Denied' && <AlertTriangle size={10} />}
                                            {log.status}
                                        </span>
                                    </td>
                                    <td className="px-8 py-6 text-right font-mono text-[10px] opacity-30">UUID-X94-B62</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
};

export default ScanLogs;
