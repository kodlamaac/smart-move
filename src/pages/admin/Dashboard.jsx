import React from 'react';
import { 
  Users, 
  Bus, 
  TrendingUp, 
  Map as MapIcon, 
  AlertCircle, 
  Activity, 
  CheckCircle2, 
  Clock, 
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
  MoreVertical,
  ChevronRight,
  Search,
  Filter,
  Download
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts';
import { Card, Button, Input } from '../../components/ui';
import useAppStore from '../../store/useAppStore';

const chartData = [
  { name: '08:00', bookings: 400, revenue: 2400 },
  { name: '10:00', bookings: 300, revenue: 1398 },
  { name: '12:00', bookings: 200, revenue: 9800 },
  { name: '14:00', bookings: 278, revenue: 3908 },
  { name: '16:00', bookings: 189, revenue: 4800 },
  { name: '18:00', bookings: 239, revenue: 3800 },
  { name: '20:00', bookings: 349, revenue: 4300 },
];

const StatCard = ({ icon: Icon, label, value, trend, isPositive, color }) => (
  <Card className="relative overflow-hidden group hover:scale-[1.02] transition-all duration-500 border-white/5 bg-white/[0.01]">
    <div className={`absolute top-0 right-0 w-32 h-32 bg-${color}/5 rounded-full blur-[60px] -mr-16 -mt-16 group-hover:bg-${color}/10 transition-all duration-700`} />
    
    <div className="flex items-center justify-between mb-4">
       <div className={`p-3 rounded-2xl bg-${color}/10 text-${color} shadow-lg shadow-${color}/5 group-hover:scale-110 transition-transform`}>
          <Icon size={24} />
       </div>
       <div className={`flex items-center gap-1.5 px-2 py-1 rounded-full text-[10px] font-black uppercase tracking-widest
       ${isPositive ? 'bg-emerald-400/20 text-emerald-400' : 'bg-red-400/20 text-red-100'}`}>
          {isPositive ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
          {trend}%
       </div>
    </div>

    <div className="space-y-1">
       <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em]">{label}</p>
       <h3 className="text-3xl font-black tracking-tighter text-white uppercase italic">{value}</h3>
    </div>
  </Card>
);

const AdminDashboard = () => {
    const { adminStats, buses, bookings } = useAppStore();

    return (
        <div className="space-y-12 animate-in fade-in slide-in-from-bottom-5 duration-700">
            {/* Page Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-2">
                <div className="space-y-2">
                   <h1 className="text-4xl font-black tracking-tighter uppercase italic text-primary flex items-center gap-4">
                      Command Center <div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse" />
                   </h1>
                   <p className="text-muted-foreground text-sm font-medium">Real-time overview of your Smart Move transport network.</p>
                </div>
                
                <div className="flex items-center gap-4">
                   <Button variant="secondary" className="h-12 border-white/5 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest">
                      <Download size={16} /> Export Data
                   </Button>
                   <Button className="h-12 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest">
                      <Activity size={16} /> System Check
                   </Button>
                </div>
            </div>

            {/* Main stats grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard icon={Bus} label="Active Fleet" value={adminStats.totalBuses} trend="12" isPositive={true} color="primary" />
                <StatCard icon={Users} label="Daily Riders" value={adminStats.totalUsers} trend="4" isPositive={true} color="emerald-500" />
                <StatCard icon={DollarSign} label="Daily Revenue" value={`$${adminStats.revenueToday}`} trend="2" isPositive={false} color="purple-500" />
                <StatCard icon={CheckCircle2} label="System Health" value={adminStats.systemStatus} trend="0.1" isPositive={true} color="emerald-400" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
               {/* Left: Charts */}
               <div className="lg:col-span-12 xl:col-span-8 space-y-8">
                  <Card className="p-8 border-white/5 bg-white/[0.01] h-[450px] flex flex-col">
                     <div className="flex items-center justify-between mb-8">
                        <div>
                           <h3 className="text-xl font-black uppercase italic tracking-tight">Booking Volume</h3>
                           <p className="text-xs text-muted-foreground uppercase font-black tracking-widest mt-1">24H Activity Scan</p>
                        </div>
                        <div className="flex gap-4">
                           <div className="flex items-center gap-2"><div className="w-2 h-2 rounded bg-primary" /> <span className="text-[10px] font-bold text-muted-foreground uppercase opacity-60">Revenue</span></div>
                           <div className="flex items-center gap-2"><div className="w-2 h-2 rounded bg-purple-500" /> <span className="text-[10px] font-bold text-muted-foreground uppercase opacity-60">Tickets</span></div>
                        </div>
                     </div>
                     <div className="flex-1 w-full -ml-8">
                        <ResponsiveContainer width="100%" height="100%">
                           <AreaChart data={chartData}>
                              <defs>
                                 <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.3}/>
                                    <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0}/>
                                 </linearGradient>
                              </defs>
                              <Tooltip 
                                 contentStyle={{ backgroundColor: 'rgba(20, 20, 25, 0.9)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                                 itemStyle={{ fontSize: '12px', fontWeight: 'bold' }}
                              />
                              <Area type="monotone" dataKey="revenue" stroke="var(--color-primary)" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
                              <Area type="monotone" dataKey="bookings" stroke="#a855f7" strokeWidth={3} fill="transparent" />
                           </AreaChart>
                        </ResponsiveContainer>
                     </div>
                  </Card>

                  {/* Operational Log */}
                  <Card className="p-0 border-white/5 overflow-hidden">
                     <div className="p-8 pb-4 flex items-center justify-between">
                         <h3 className="text-xl font-black uppercase italic tracking-tight">Live Trip Monitor</h3>
                         <div className="flex items-center gap-2">
                             <Input placeholder="Filter trips..." icon={Search} className="h-10 text-xs w-64 bg-white/5 border-white/10" />
                             <Button variant="ghost" size="icon" className="p-2.5 rounded-xl"><Filter size={18} /></Button>
                         </div>
                     </div>
                     <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                           <thead>
                              <tr className="border-b border-white/5 text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                                 <th className="px-8 py-4">Trip ID</th>
                                 <th className="px-6 py-4">Route</th>
                                 <th className="px-6 py-4">Driver</th>
                                 <th className="px-6 py-4">Capacity</th>
                                 <th className="px-6 py-4">Status</th>
                                 <th className="px-8 py-4 text-right">Action</th>
                              </tr>
                           </thead>
                           <tbody className="text-sm font-medium">
                              {buses.map((bus, idx) => (
                                 <tr key={bus.id} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors group">
                                    <td className="px-8 py-6 font-mono font-bold text-primary">#{bus.id}</td>
                                    <td className="px-6 py-6">
                                       <div className="flex flex-col">
                                          <span className="font-black text-white">{bus.name}</span>
                                          <span className="text-[10px] text-muted-foreground uppercase font-black tracking-widest leading-none mt-1">Liner Type A</span>
                                       </div>
                                    </td>
                                    <td className="px-6 py-6">Capt. Mike R.</td>
                                    <td className="px-6 py-6">
                                       <div className="flex items-center gap-3">
                                          <div className="w-24 h-2 bg-white/5 rounded-full overflow-hidden">
                                             <div className="h-full bg-emerald-500 rounded-full" style={{ width: '85%' }} />
                                          </div>
                                          <span className="text-[10px] font-black text-muted-foreground">85%</span>
                                       </div>
                                    </td>
                                    <td className="px-6 py-6">
                                       <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-widest
                                       ${bus.status === 'On time' ? 'bg-emerald-400/20 text-emerald-400' : 'bg-red-400/20 text-red-100'}`}>
                                          {bus.status}
                                       </span>
                                    </td>
                                    <td className="px-8 py-6 text-right">
                                       <button className="p-2 hover:bg-white/10 rounded-lg text-muted-foreground group-hover:text-white transition-colors">
                                          <MoreVertical size={18} />
                                       </button>
                                    </td>
                                 </tr>
                              ))}
                           </tbody>
                        </table>
                     </div>
                     <div className="p-6 text-center border-t border-white/5">
                        <Button variant="ghost" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground hover:text-white">Load more operations</Button>
                     </div>
                  </Card>
               </div>

               {/* Right: Quick Context */}
               <div className="lg:col-span-12 xl:col-span-4 space-y-8 sticky top-10">
                  <Card className="p-8 border-white/10 bg-gradient-to-br from-primary/20 via-primary/5 to-transparent relative overflow-hidden space-y-8">
                     <div className="absolute -right-8 -bottom-8 opacity-10 rotate-12 pointer-events-none scale-150">
                        <AlertCircle size={150} />
                     </div>
                     
                     <div className="space-y-2">
                        <h3 className="text-xl font-black flex items-center gap-2">Fleet Dispatch</h3>
                        <p className="text-xs text-muted-foreground uppercase font-black tracking-widest">Global Broadcast Controller</p>
                     </div>

                     <div className="space-y-4">
                        <Input placeholder="Type alert message..." label="Manual Alert" className="bg-white/5 h-12 text-sm" />
                        <div className="flex gap-2">
                           <Button className="flex-1 h-12 uppercase text-[10px] font-black tracking-widest italic" onClick={() => alert('Broadcast Sent!')}>Push Global</Button>
                           <Button variant="outline" className="flex-1 h-12 uppercase text-[10px] font-black tracking-widest italic border-white/10">Route Scan</Button>
                        </div>
                     </div>

                     <div className="space-y-6 pt-8 border-t border-white/5">
                        <div className="flex items-center justify-between">
                            <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Scan History</p>
                            <span className="text-[10px] font-black text-primary uppercase cursor-pointer hover:underline">Full Log</span>
                        </div>
                        <div className="space-y-4">
                           {[1, 2, 3].map(i => (
                              <div key={i} className="flex items-center gap-4 group cursor-default">
                                 <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center font-black text-white text-xs">#{i}</div>
                                 <div className="flex-1 overflow-hidden">
                                    <p className="text-xs font-black truncate">Scanned Ticket SM-X34-{i}</p>
                                    <p className="text-[9px] text-muted-foreground uppercase font-black mt-0.5 opacity-60">West Gate Bus Stop • 2m ago</p>
                                 </div>
                                 <ChevronRight size={14} className="text-muted-foreground group-hover:translate-x-1 transition-transform" />
                              </div>
                           ))}
                        </div>
                     </div>
                  </Card>

                  <div className="p-8 glass-card border-white/10 rounded-3xl space-y-4 text-center">
                     <div className="mx-auto w-16 h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-40 rounded-full mb-6" />
                     <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest leading-relaxed">Smart Move Admin Panel v4.1.0-RC<br />Server Status: LATENCY 24MS</p>
                     <p className="text-[9px] text-primary font-bold uppercase tracking-[0.2em] italic">Encrypted Secure Line-04</p>
                  </div>
               </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
