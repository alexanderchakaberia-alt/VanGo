import React from 'react';
import { Check } from 'lucide-react';
import { motion } from 'motion/react';

interface Seat {
  id: string;
  label: string;
  row: number;
}

const SEATS: Seat[] = [
  { id: 'driver', label: 'Driver', row: 1 },
  { id: 'copilot', label: 'Co-pilot', row: 1 },
  { id: 'm1', label: 'Middle Left', row: 2 },
  { id: 'm2', label: 'Middle Center', row: 2 },
  { id: 'm3', label: 'Middle Right', row: 2 },
  { id: 'r1', label: 'Rear Left', row: 3 },
  { id: 'r2', label: 'Rear Center', row: 3 },
  { id: 'r3', label: 'Rear Right', row: 3 },
];

interface SeatPickerProps {
  selectedSeats: string[];
  onToggleSeat: (seatId: string) => void;
  basePrice: number;
  passengers: number;
}

export const SeatPicker: React.FC<SeatPickerProps> = ({ selectedSeats, onToggleSeat, basePrice, passengers }) => {
  const total = (basePrice * passengers) + selectedSeats.length;

  return (
    <div className="seat-picker-panel bg-white border border-ice rounded-2xl p-8 mt-4 shadow-[0_12px_40px_rgba(13,36,68,0.08)] relative overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#0d2444 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
      
      <div className="minivan-layout max-w-[280px] mx-auto flex flex-col gap-8 relative z-10">
        {/* Row 1: Front */}
        <div className="flex justify-between px-6">
          {SEATS.filter(s => s.row === 1).map(seat => (
            <SeatItem 
              key={seat.id} 
              seat={seat} 
              isSelected={selectedSeats.includes(seat.id)} 
              onToggle={() => onToggleSeat(seat.id)} 
              isDriver={seat.id === 'driver'}
            />
          ))}
        </div>

        {/* Row 2: Middle */}
        <div className="flex justify-between">
          {SEATS.filter(s => s.row === 2).map(seat => (
            <SeatItem 
              key={seat.id} 
              seat={seat} 
              isSelected={selectedSeats.includes(seat.id)} 
              onToggle={() => onToggleSeat(seat.id)} 
              isDriver={false}
            />
          ))}
        </div>

        {/* Row 3: Rear */}
        <div className="flex justify-between">
          {SEATS.filter(s => s.row === 3).map(seat => (
            <SeatItem 
              key={seat.id} 
              seat={seat} 
              isSelected={selectedSeats.includes(seat.id)} 
              onToggle={() => onToggleSeat(seat.id)} 
              isDriver={false}
            />
          ))}
        </div>
      </div>
      
      <div className="mt-8 pt-5 border-t border-ice/60 flex justify-between items-center relative z-10">
        <div className="flex flex-col">
          <div className="text-[10px] text-muted uppercase tracking-[0.15em] font-bold mb-0.5">
            Selection Status
          </div>
          <div className="text-sky font-bold text-sm">
            {selectedSeats.length} / {passengers} Seats Reserved
          </div>
        </div>
        <div className="flex flex-col items-end">
          <div className="text-[10px] text-muted uppercase tracking-[0.15em] font-bold mb-0.5">
            Total Price
          </div>
          <div className="text-blue font-display text-2xl leading-none">
            {total.toFixed(2)} ₾
          </div>
        </div>
      </div>
    </div>
  );
};

const SeatItem: React.FC<{ seat: Seat; isSelected: boolean; onToggle: () => void; isDriver: boolean }> = ({ seat, isSelected, onToggle, isDriver }) => {
  return (
    <div className="flex flex-col items-center gap-2 group">
      <motion.button
        whileHover={isDriver ? {} : { y: -2 }}
        whileTap={isDriver ? {} : { scale: 0.96 }}
        onClick={isDriver ? undefined : onToggle}
        disabled={isDriver}
        className={`
          relative w-14 h-16 rounded-xl border-2 transition-all duration-300 flex items-center justify-center
          ${isDriver 
            ? 'bg-midnight/5 border-midnight/10 text-midnight/20 cursor-not-allowed'
            : isSelected 
              ? 'bg-[#fff5f5] border-red-run text-red-run shadow-[0_8px_20px_rgba(229,57,53,0.15)]' 
              : 'bg-snow border-ice text-muted/30 hover:border-blue/40 hover:bg-blue/5 shadow-sm'
          }
        `}
      >
        <div className="seat-icon relative">
          {/* Stylized seat shape */}
          <div className={`w-9 h-9 rounded-lg border-2 transition-colors ${isDriver ? 'border-current opacity-10' : isSelected ? 'border-red-run bg-red-run/5' : 'border-current opacity-30'}`} />
          <div className={`absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-11 h-4 rounded-full border-2 transition-colors ${isDriver ? 'border-current opacity-10' : isSelected ? 'border-red-run bg-red-run/10' : 'border-current opacity-30'}`} />
          
          {isSelected && (
            <motion.div 
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <Check size={18} strokeWidth={3.5} />
            </motion.div>
          )}

          {isDriver && (
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-[8px] font-black opacity-40">DRV</span>
            </div>
          )}
        </div>
        
        <div className={`absolute -top-1.5 -right-1.5 text-[7px] font-black uppercase tracking-tighter px-1.5 py-0.5 rounded-md border shadow-xs transition-colors
          ${isDriver
            ? 'bg-midnight/10 text-midnight/30 border-midnight/10'
            : isSelected 
              ? 'bg-red-run text-white border-red-run' 
              : 'bg-white text-muted/50 border-ice'
          }
        `}>
          {isDriver ? 'DRIVER' : isSelected ? 'SELECTED' : 'AVAILABLE'}
        </div>
      </motion.button>
      
      <div className="flex flex-col items-center">
        <span className={`text-[9px] font-bold uppercase tracking-tight transition-colors ${isDriver ? 'text-midnight/20' : isSelected ? 'text-red-run' : 'text-muted/40'}`}>
          {seat.label}
        </span>
        {isSelected && (
          <motion.span 
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[10px] font-black text-sky mt-0.5"
          >
            +1 ⏱
          </motion.span>
        )}
      </div>
    </div>
  );
};
