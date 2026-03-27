import React, { useState, useEffect, useRef } from 'react';
import { 
  ScanQrCode, 
  CheckCircle2, 
  X, 
  Maximize, 
  Minimize, 
  Flashlight, 
  Info,
  ShieldCheck,
  AlertTriangle,
  Bus,
  ArrowRight
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button, Card } from '../../components/ui';

const Scan = () => {
    const [isScanning, setIsScanning] = useState(true);
    const [scanSuccess, setScanSuccess] = useState(false);
    const [scanLog, setScanLog] = useState([]);
    const [flashlight, setFlashlight] = useState(false);
    const [activeBus, setActiveBus] = useState('Metro Express 1');
    const [isFullScreen, setIsFullScreen] = useState(false);
    const navigate = useNavigate();

    const handleScan = () => {
        if (!isScanning) return;
        setIsScanning(false);
        setScanSuccess(true);
        
        // Add to log
        const log = {
          id: Math.random().toString(36).substring(7).toUpperCase(),
          bus: activeBus,
          time: new Date().toLocaleTimeString(),
          status: 'Success'
        };
        setScanLog([log, ...scanLog]);

        // Reset after 3 seconds
        setTimeout(() => {
            setScanSuccess(false);
            setIsScanning(true);
        }, 3000);
    };

    return (
        <div className={`space-y-12 animate-in fade-in slide-in-from-bottom-5 duration-700 ${isFullScreen ? 'fixed inset-0 z-[100] bg-background p-10 overflow-auto' : ''}`}>
            {/* Page Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-2">
                <div className="space-y-2">
                   <h1 className="text-4xl font-black tracking-tighter uppercase italic text-primary flex items-center gap-4">
                      {isScanning ? <ScanQrCode size={40} className="text-primary animate-pulse" /> : <CheckCircle2 size={40} className="text-emerald-500" />}
                      Boarding Scan
                   </h1>
                   <p className="text-muted-foreground text-sm font-medium">Verify your ticket instantly at the bus entrance.</p>
                </div>
                
                <div className="flex items-center gap-4">
                   <Button variant="ghost" size="icon" onClick={() => setIsFullScreen(!isFullScreen)} className="p-3">
                      {isFullScreen ? <Minimize size={20} /> : <Maximize size={20} />}
                   </Button>
                   <Button variant="ghost" size="icon" className="p-3"><Info size={20} /></Button>
                   <div className="flex flex-col items-center gap-1.5 opacity-50">
                      <div className="w-12 h-1 bg-gradient-to-r from-emerald-500 to-transparent rounded-full" />
                      <span className="text-[10px] font-black uppercase tracking-widest leading-none">Healthy</span>
                   </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
               {/* Left: Simulated Camera View */}
               <div className="relative group overflow-hidden rounded-[3rem] border border-white/5 bg-black/40 shadow-2xl aspect-[4/5] md:aspect-square flex flex-col">
                   {/* Full viewport scan simulation */}
                   <div className="flex-1 relative flex items-center justify-center overflow-hidden">
                       {/* Animated Scanning Lines */}
                       {isScanning && !scanSuccess && (
                           <>
                              <div className="absolute inset-x-0 h-[2px] bg-primary/50 shadow-[0_0_20px_rgba(147,51,234,0.5)] z-20 animate-scan-line" />
                              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent pointer-events-none opacity-20" />
                           </>
                       )}

                       {/* Scanning Corners Overlay */}
                       <div className="w-64 h-64 relative border-2 border-white/10 rounded-2xl flex items-center justify-center transition-all duration-700">
                          <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-primary rounded-tl-2xl animate-pulse" />
                          <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-primary rounded-tr-2xl animate-pulse delay-100" />
                          <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-primary rounded-bl-2xl animate-pulse delay-200" />
                          <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-primary rounded-br-2xl animate-pulse delay-300" />
                          
                          {scanSuccess ? (
                            <div className="flex flex-col items-center justify-center gap-4 animate-in zoom-in-75 duration-500">
                               <div className="w-20 h-20 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center shadow-2xl shadow-emerald-500/10">
                                  <CheckCircle2 size={48} strokeWidth={3} />
                               </div>
                               <p className="text-xl font-black text-emerald-500 tracking-widest uppercase italic">Scan Successful</p>
                            </div>
                          ) : (
                            <div className="text-center space-y-2 opacity-30 select-none">
                               <ScanQrCode size={48} className="mx-auto" />
                               <p className="text-xs font-black uppercase tracking-widest">Awaiting Ticket...</p>
                            </div>
                          )}
                       </div>

                       {/* Simulated Content/Noise */}
                       <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-screen bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
                   </div>

                   {/* Camera Controls Bar */}
                   <div className="p-8 border-t border-white/10 glass-card flex items-center justify-between rounded-none rounded-b-[3rem]">
                      <div className="flex items-center gap-6">
                         <button 
                           onClick={() => setFlashlight(!flashlight)}
                           className={`p-4 rounded-2xl transition-all duration-300
                           ${flashlight ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-white/5 text-muted-foreground hover:bg-white/10'}`}
                         >
                            <Flashlight size={24} className={flashlight ? 'animate-pulse' : ''} />
                         </button>
                         <div className="space-y-1">
                            <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest leading-none">Vehicle Connected</p>
                            <p className="text-sm font-black text-white italic">{activeBus}</p>
                         </div>
                      </div>
                      <Button className="h-14 w-14 rounded-full p-0 flex items-center justify-center" onClick={handleScan}>
                         <div className="w-10 h-10 rounded-full border-4 border-white opacity-20 group-hover:opacity-40 transition-opacity" />
                      </Button>
                   </div>
               </div>

               {/* Right: Info & Log */}
               <div className="space-y-8 h-full flex flex-col">
                   <Card className="flex flex-col gap-6 p-10 border-white/10 relative overflow-hidden flex-1">
                      <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                         <ShieldCheck size={120} />
                      </div>
                      
                      <div className="space-y-2 relative z-10">
                         <h3 className="text-xl font-black flex items-center gap-2">Boarding Guidelines</h3>
                         <p className="text-sm text-muted-foreground leading-relaxed">Please ensure your brightness is High for faster scanning.</p>
                      </div>

                      <div className="space-y-6 pt-4 border-t border-white/5 relative z-10 flex-1 overflow-y-auto pr-2 custom-scrollbar">
                         <h4 className="text-xs font-black uppercase tracking-widest text-muted-foreground">Recent Scans</h4>
                         <div className="space-y-3">
                            {scanLog.map((log) => (
                               <div key={log.id} className="p-4 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-between group hover:border-emerald-500/20 transition-all duration-300">
                                  <div className="flex items-center gap-4">
                                     <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                     <div className="space-y-1">
                                        <p className="text-sm font-black text-white">{log.bus}</p>
                                        <p className="text-[10px] font-bold text-muted-foreground">{log.time}</p>
                                     </div>
                                  </div>
                                  <div className="text-right">
                                     <p className="text-[10px] font-black uppercase text-emerald-500 tracking-widest leading-none mb-1">Authenticated</p>
                                     <p className="text-[10px] font-bold font-mono opacity-30">#{log.id.substring(0,6)}</p>
                                  </div>
                               </div>
                            ))}
                            {scanLog.length === 0 && (
                               <div className="flex flex-col items-center justify-center py-12 text-center space-y-3 opacity-30 select-none">
                                  <AlertTriangle size={32} />
                                  <p className="text-[10px] font-bold uppercase tracking-widest">No scan history for this session</p>
                               </div>
                            )}
                         </div>
                      </div>

                      <div className="pt-8 border-t border-white/5 space-y-4">
                         <div className="p-4 rounded-2xl bg-primary/10 border border-primary/20 space-y-2 flex items-center gap-4 group cursor-pointer hover:bg-primary transition-all duration-500" onClick={() => navigate('/routes')}>
                            <div className="p-2 rounded bg-primary/20 text-primary group-hover:bg-white/20 group-hover:text-white transition-colors"><Bus size={18} /></div>
                            <div>
                               <p className="text-xs font-black group-hover:text-white uppercase tracking-widest">Book New Trip</p>
                               <p className="text-[10px] text-muted-foreground group-hover:text-white transition-colors">Heading elsewhere?</p>
                            </div>
                            <ArrowRight size={20} className="ml-auto opacity-40 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                         </div>
                      </div>
                   </Card>
               </div>
            </div>

            <style>{`
               @keyframes scan {
                  0% { top: 0; opacity: 0; }
                  20% { opacity: 1; }
                  80% { opacity: 1; }
                  100% { top: 100%; opacity: 0; }
               }
               .animate-scan-line {
                  animation: scan 3s infinite ease-in-out;
               }
            `}</style>
        </div>
    );
};

export default Scan;
