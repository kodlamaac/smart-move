import React, { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { 
  Ticket, 
  MapPin, 
  Calendar, 
  Clock, 
  Bus, 
  Download, 
  Share2, 
  ChevronRight,
  Armchair,
  CheckCircle2,
  Trash2,
  AlertTriangle
} from 'lucide-react';
import { Card, Button } from '../../components/ui';
import useAppStore from '../../store/useAppStore';

const MyTickets = () => {
    const { bookings } = useAppStore();
    const [selectedTicket, setSelectedTicket] = useState(bookings[0]);

    return (
        <div className="space-y-12 animate-in fade-in slide-in-from-bottom-5 duration-700">
            {/* Page Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-2">
                <div className="space-y-2">
                   <h1 className="text-4xl font-black tracking-tighter uppercase italic text-primary">Your Wallet</h1>
                   <p className="text-muted-foreground text-sm font-medium">Manage your active and past trip tickets easily.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
               {/* Left: Active Tickets List */}
               <div className="lg:col-span-12 xl:col-span-8 flex flex-col gap-6">
                  {bookings.map((ticket, idx) => (
                    <Card 
                       key={ticket.id} 
                       hover 
                       onClick={() => setSelectedTicket(ticket)}
                       className={`group relative overflow-hidden flex flex-col md:flex-row p-0 transition-all duration-300 border-white/5 cursor-pointer
                       ${selectedTicket?.id === ticket.id ? 'ring-2 ring-primary bg-primary/5' : 'hover:bg-white/5'}`}
                    >
                       {/* Left side: Ticket Info */}
                       <div className="flex-1 p-8 space-y-6 relative">
                          <div className="flex items-center justify-between mb-2">
                             <div className="flex items-center gap-3">
                                <div className={`p-2 rounded-lg bg-primary text-white ${ticket.status === 'used' ? 'opacity-30 grayscale' : ''}`}>
                                   <Ticket size={20} />
                                </div>
                                <span className="text-xs font-black uppercase tracking-widest text-muted-foreground">Smart Move Ticket</span>
                             </div>
                             <div className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest
                             ${ticket.status === 'active' ? 'bg-emerald-400/20 text-emerald-400' : 'bg-white/10 text-muted-foreground'}`}>
                                {ticket.status}
                             </div>
                          </div>

                          <div className="flex flex-col md:flex-row gap-8 items-center border-b border-dashed border-white/10 pb-8">
                             <div className="flex-1 space-y-1 text-center md:text-left">
                                <p className="text-[10px] font-black text-muted-foreground uppercase opacity-60">Starting From</p>
                                <p className="text-xl font-black tracking-tight">{ticket.origin}</p>
                             </div>
                             
                             <div className="flex flex-col items-center gap-2 opacity-30">
                                <Bus size={18} />
                                <div className="h-[1px] w-24 bg-gradient-to-r from-transparent via-white to-transparent" />
                                <span className="text-[10px] uppercase font-black tracking-[0.4em]">One Way</span>
                             </div>

                             <div className="flex-1 space-y-1 text-center md:text-right">
                                <p className="text-[10px] font-black text-muted-foreground uppercase opacity-60">Going To</p>
                                <p className="text-xl font-black tracking-tight">{ticket.destination}</p>
                             </div>
                          </div>

                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-2">
                             <div className="space-y-1">
                                <p className="text-[10px] font-black text-muted-foreground uppercase opacity-40">Date</p>
                                <p className="text-xs font-black flex items-center gap-1.5"><Calendar size={12} className="text-primary" /> {ticket.date}</p>
                             </div>
                             <div className="space-y-1 text-center md:text-left">
                                <p className="text-[10px] font-black text-muted-foreground uppercase opacity-40">Time</p>
                                <p className="text-xs font-black flex items-center gap-1.5 justify-center md:justify-start"><Clock size={12} className="text-primary" /> {ticket.time}</p>
                             </div>
                             <div className="space-y-1 text-center md:text-left">
                                <p className="text-[10px] font-black text-muted-foreground uppercase opacity-40">Seat</p>
                                <p className="text-xs font-black flex items-center gap-1.5 justify-center md:justify-start"><Armchair size={12} className="text-primary" /> {ticket.seat}</p>
                             </div>
                             <div className="space-y-1 text-right">
                                <p className="text-[10px] font-black text-muted-foreground uppercase opacity-40">Passenger</p>
                                <p className="text-xs font-black">John Doe</p>
                             </div>
                          </div>
                       </div>

                       {/* QR Code Divider / Stub */}
                       <div className="w-full md:w-48 bg-white/[0.03] border-l md:border-dashed border-white/10 p-8 flex flex-col items-center justify-center gap-4 group-hover:bg-white/[0.05] transition-colors">
                          <div className="p-2 bg-white rounded-xl shadow-lg shadow-black/20 transform group-hover:rotate-3 transition-transform duration-500">
                             <QRCodeSVG value={ticket.qrCode} size={80} level="M" />
                          </div>
                          <span className="text-[8px] font-black font-mono uppercase text-muted-foreground tracking-widest">{ticket.id}</span>
                          <span className="text-[10px] font-black uppercase text-primary tracking-widest group-hover:opacity-100 opacity-50">View Details</span>
                       </div>

                       {/* Animated Glow on Select */}
                       {selectedTicket?.id === ticket.id && <div className="absolute inset-0 bg-primary/5 pointer-events-none" />}
                    </Card>
                  ))}

                  {bookings.length === 0 && (
                     <div className="flex flex-col items-center justify-center py-24 text-center space-y-4">
                        <div className="p-6 rounded-full bg-white/5 text-muted-foreground opacity-20"><Ticket size={64} /></div>
                        <div className="space-y-1">
                           <h4 className="text-xl font-bold">No tickets yet</h4>
                           <p className="text-sm text-muted-foreground">Book a trip to see your tickets here.</p>
                        </div>
                     </div>
                  )}
               </div>

               {/* Right: Detailed View & Actions */}
               <div className="lg:col-span-12 xl:col-span-4 sticky top-10 space-y-6">
                  {selectedTicket ? (
                     <div className="space-y-6 animate-in slide-in-from-right-10 duration-700">
                        <h3 className="text-xl font-black px-2 flex items-center gap-2">Ticket Detail</h3>
                        <Card className="flex flex-col items-center justify-center p-12 space-y-10 border-white/10 relative overflow-hidden">
                           <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                              <CheckCircle2 size={120} />
                           </div>
                           
                           <div className="flex flex-col items-center space-y-4">
                              <div className="p-6 bg-white rounded-2xl shadow-2xl animate-pulse-slow">
                                 <QRCodeSVG value={selectedTicket.qrCode} size={180} />
                              </div>
                              <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.5em]">{selectedTicket.qrCode}</p>
                           </div>

                           <div className="text-center space-y-6 w-full">
                              <div className="space-y-2">
                                 <h4 className="text-2xl font-black">{selectedTicket.origin} → {selectedTicket.destination}</h4>
                                 <div className="flex items-center justify-center gap-4 text-xs font-bold text-muted-foreground uppercase bg-white/5 py-2 px-4 rounded-full w-fit mx-auto">
                                    <span className="flex items-center gap-1.5"><Calendar size={14} /> {selectedTicket.date}</span>
                                    <span className="flex items-center gap-1.5"><Clock size={14} /> {selectedTicket.time}</span>
                                 </div>
                              </div>

                              <div className="grid grid-cols-2 gap-4">
                                 <Button variant="secondary" className="w-full h-12 flex items-center gap-2 text-xs font-black uppercase tracking-widest">
                                    <Download size={16} /> Download
                                 </Button>
                                 <Button variant="secondary" className="w-full h-12 flex items-center gap-2 text-xs font-black uppercase tracking-widest">
                                    <Share2 size={16} /> Share
                                 </Button>
                              </div>

                              <div className="pt-8 border-t border-white/5 space-y-4">
                                 <div className="flex items-center justify-between px-2">
                                    <div className="flex items-center gap-2 text-red-400 group cursor-pointer hover:text-red-300 transition-colors">
                                       <Trash2 size={16} />
                                       <span className="text-[10px] font-black uppercase">Cancel Trip</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-muted-foreground group cursor-pointer hover:text-white transition-colors">
                                       <AlertTriangle size={16} />
                                       <span className="text-[10px] font-black uppercase">Report Issue</span>
                                    </div>
                                 </div>
                              </div>
                           </div>
                        </Card>

                        <div className="p-6 bg-primary/10 border border-primary/20 rounded-2xl space-y-4">
                           <p className="text-xs font-bold text-primary flex items-center gap-2 uppercase tracking-widest leading-none">
                              <CheckCircle2 size={14} /> Tip for your commute
                           </p>
                           <p className="text-xs text-muted-foreground leading-relaxed">Arrive at least 10 minutes before the scheduled time to ensure a smooth boarding experience.</p>
                        </div>
                     </div>
                  ) : (
                     <div className="h-full flex flex-col items-center justify-center text-center p-12 opacity-40 italic space-y-4">
                        <Bus size={48} strokeWidth={1} />
                        <p>Select a ticket to view QR code and options</p>
                     </div>
                  )}
               </div>
            </div>
        </div>
    );
};

export default MyTickets;
