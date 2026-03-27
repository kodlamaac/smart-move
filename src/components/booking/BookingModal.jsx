import React, { useState } from 'react';
import { X, Check, Armchair, Clock, MapPin, Bus, Calendar, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button, Card, Input } from '../ui';
import useAppStore from '../../store/useAppStore';

const SeatIcon = ({ number, selected, occupied, onClick }) => (
  <button
    disabled={occupied}
    onClick={onClick}
    className={`
      flex items-center justify-center p-2 rounded-lg border-2 transition-all duration-300
      ${occupied ? 'bg-white/5 border-white/5 opacity-30 cursor-not-allowed' : 'cursor-pointer hover:scale-105 active:scale-95'}
      ${selected ? 'bg-primary border-primary text-white shadow-lg shadow-primary/30' : 'bg-transparent border-white/10 text-muted-foreground hover:border-primary/50'}
    `}
  >
    <Armchair size={16} />
    <span className="text-[10px] font-black ml-1 uppercase">{number}</span>
  </button>
);

const BookingModal = ({ route, onClose }) => {
  const { addBooking, addNotification } = useAppStore();
  const [selectedSeat, setSelectedSeat] = useState(null);
  const [selectedTime, setSelectedTime] = useState(route.times[0]);
  const [step, setStep] = useState(1); // 1: Seat Selection, 2: Confirmation
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const occupiedSeats = ['12A', '05C', '08B', '01A', '22D'];

  const rows = ['A', 'B', 'C', 'D'];
  const columns = [1, 2, 3, 4, 5, 6, 7];

  const handleConfirm = () => {
    setIsLoading(true);
    setTimeout(() => {
      const newBooking = {
        id: `B${Math.floor(Math.random() * 10000)}`,
        routeId: route.id,
        routeName: `${route.origin} - ${route.destination}`,
        origin: route.origin,
        destination: route.destination,
        date: new Date().toISOString().split('T')[0],
        time: selectedTime,
        seat: selectedSeat,
        price: route.price,
        status: 'active',
        qrCode: `SM-${route.id}-${Math.random().toString(36).substring(7).toUpperCase()}`
      };
      
      addBooking(newBooking);
      addNotification({
        id: `N${Date.now()}`,
        title: 'Booking Confirmed!',
        message: `Your trip to ${route.destination} is booked for ${selectedTime}.`,
        type: 'success',
        time: 'Just now',
        read: false
      });
      
      setStep(3); // Success step
      setIsLoading(false);
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={onClose} />
      
      <Card className="w-full max-w-2xl relative overflow-hidden p-0 border-white/10 shadow-2xl animate-in zoom-in-95 fade-in duration-300">
        {/* Modal Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/5 bg-white/5">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-2xl bg-primary text-white">
               <Bus size={24} />
            </div>
            <div>
               <h3 className="text-xl font-black">Plan Your Trip</h3>
               <p className="text-xs text-muted-foreground uppercase font-medium tracking-tight mt-0.5">{route.origin} to {route.destination}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full text-muted-foreground transition-colors">
            <X size={24} />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-8 h-[500px] overflow-y-auto">
          {step === 1 && (
            <div className="space-y-10 animate-in fade-in slide-in-from-right-10 duration-500">
               {/* Time Selection */}
               <div className="space-y-4">
                  <h4 className="text-sm font-black uppercase tracking-widest text-muted-foreground px-1">Departure Time</h4>
                  <div className="flex flex-wrap gap-3">
                     {route.times.map(t => (
                        <button 
                           key={t}
                           onClick={() => setSelectedTime(t)}
                           className={`px-5 py-3 rounded-xl border-2 transition-all font-black text-sm
                           ${selectedTime === t ? 'bg-primary border-primary text-white' : 'bg-white/5 border-white/5 text-muted-foreground hover:border-white/20'}`}
                        >
                           {t}
                        </button>
                     ))}
                  </div>
               </div>

               {/* Seat selection */}
               <div className="space-y-6">
                  <div className="flex items-center justify-between px-1">
                     <h4 className="text-sm font-black uppercase tracking-widest text-muted-foreground">Select Seats</h4>
                     <div className="flex gap-4">
                        <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded bg-primary" /> <span className="text-[10px] font-bold uppercase text-muted-foreground">Selected</span></div>
                        <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded bg-white/10" /> <span className="text-[10px] font-bold uppercase text-muted-foreground">Available</span></div>
                        <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded bg-white/5 opacity-30" /> <span className="text-[10px] font-bold uppercase text-muted-foreground">Occupied</span></div>
                     </div>
                  </div>

                  <div className="bg-white/5 rounded-2xl p-8 border border-white/5">
                     <div className="flex justify-center mb-10 w-full px-2">
                        <div className="w-full h-8 bg-white/10 rounded-full border border-white/10 relative overflow-hidden flex items-center justify-center">
                           <span className="text-[10px] font-black uppercase tracking-[0.4em] opacity-40">Front Windshield</span>
                        </div>
                     </div>

                     <div className="grid grid-cols-4 gap-y-4 gap-x-12 max-w-xs mx-auto justify-items-center">
                        {columns.flatMap(c => rows.map(r => {
                           const s = `${c}${r}`;
                           return (
                              <SeatIcon 
                                 key={s} 
                                 number={s} 
                                 selected={selectedSeat === s}
                                 occupied={occupiedSeats.includes(s)}
                                 onClick={() => setSelectedSeat(s)}
                              />
                           );
                        }))}
                     </div>
                  </div>
               </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-10 animate-in fade-in slide-in-from-right-10 duration-500">
               <div className="text-center space-y-2">
                  <h4 className="text-2xl font-black">Review Details</h4>
                  <p className="text-sm text-muted-foreground">Make sure everything looks good before you fly.</p>
               </div>

               <div className="space-y-4">
                  <Card className="bg-white/5 border-white/10 p-8 space-y-6">
                     <div className="grid grid-cols-2 gap-8 relative">
                        {/* Connecting Line */}
                        <div className="absolute top-1/2 left-1/4 right-1/4 h-[1px] bg-dashed-gradient opacity-20" />
                        
                        <div className="space-y-1">
                           <p className="text-[10px] font-black text-primary uppercase tracking-widest">Origin</p>
                           <p className="text-xl font-bold">{route.origin}</p>
                        </div>
                        <div className="text-right space-y-1">
                           <p className="text-[10px] font-black text-primary uppercase tracking-widest">Destination</p>
                           <p className="text-xl font-bold">{route.destination}</p>
                        </div>
                     </div>

                     <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/5">
                        <div className="space-y-1">
                           <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Date</p>
                           <p className="font-bold flex items-center gap-1.5"><Calendar size={14} className="text-primary" /> Today</p>
                        </div>
                        <div className="space-y-1 text-center">
                           <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Time</p>
                           <p className="font-bold flex items-center justify-center gap-1.5"><Clock size={14} className="text-primary" /> {selectedTime}</p>
                        </div>
                        <div className="space-y-1 text-right">
                           <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Seat</p>
                           <p className="font-bold flex items-center justify-end gap-1.5"><Armchair size={14} className="text-primary" /> {selectedSeat}</p>
                        </div>
                     </div>
                  </Card>

                  <div className="flex items-center justify-between p-6 px-4 bg-primary/10 rounded-2xl border border-primary/20">
                     <span className="font-bold uppercase tracking-widest text-xs opacity-80">Total Payment</span>
                     <span className="text-2xl font-black tracking-tight text-white">${route.price}</span>
                  </div>
               </div>
            </div>
          )}

          {step === 3 && (
            <div className="flex flex-col items-center justify-center h-full text-center space-y-6 animate-in zoom-in fade-in duration-500">
               <div className="w-20 h-20 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center animate-bounce shadow-xl shadow-emerald-500/20">
                  <Check size={48} strokeWidth={3} />
               </div>
               <div className="space-y-2">
                  <h4 className="text-3xl font-black uppercase tracking-tighter">Trip Booked!</h4>
                  <p className="text-muted-foreground max-w-xs mx-auto">Your seat is secured. Check your tickets to see your QR code.</p>
               </div>
               <Button className="px-10" onClick={() => navigate('/tickets')}>Go to My Tickets</Button>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        {step !== 3 && (
          <div className="p-6 border-t border-white/5 flex gap-4 bg-white/5">
            <Button variant="ghost" className="flex-1" onClick={step === 1 ? onClose : () => setStep(1)}>
               {step === 1 ? 'Cancel' : 'Go Back'}
            </Button>
            <Button 
               className="flex-[2]" 
               disabled={step === 1 && !selectedSeat || isLoading}
               onClick={step === 1 ? () => setStep(2) : handleConfirm}
            >
               {isLoading ? (
                  <div className="flex items-center gap-2">
                    <span className="w-4 h-4 rounded-full border-2 border-white/20 border-t-white animate-spin" />
                    <span>Processing...</span>
                  </div>
               ) : (
                  <div className="flex items-center gap-2 uppercase tracking-widest text-xs font-black">
                     {step === 1 ? 'Select Seat' : 'Confirm & Pay'} <ArrowRight size={14} />
                  </div>
               )}
            </Button>
          </div>
        )}
      </Card>
    </div>
  );
};

export default BookingModal;
