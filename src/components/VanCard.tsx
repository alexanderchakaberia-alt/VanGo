import React, { useState } from 'react';
import { ArrowRight, Clock, Calendar } from 'lucide-react';
import { Van, TRANSLATIONS } from '../constants';
import { useLanguage } from '../LanguageContext';
import { SeatPicker } from './SeatPicker';
import { motion, AnimatePresence } from 'motion/react';

interface VanCardProps {
  van: Van;
  onBook: (van: Van, extra?: number) => void;
  passengers: number;
}

export const VanCard: React.FC<VanCardProps> = ({ van, onBook, passengers }) => {
  const { t } = useLanguage();
  const [showSeatPicker, setShowSeatPicker] = useState(false);
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);

  const toggleSeat = (seatId: string) => {
    setSelectedSeats(prev => {
      if (prev.includes(seatId)) {
        return prev.filter(id => id !== seatId);
      }
      if (prev.length < passengers) {
        return [...prev, seatId];
      }
      return prev;
    });
  };

  const seatsClass = van.seatsLeft <= 2 ? 'border-[#ffcdd2] text-red-run bg-[#fff5f5]' : van.seatsLeft <= 4 ? 'border-[#ffe0b2] text-orange bg-[#fffaf0]' : 'border-ice text-pine-lt bg-[#f1faf2]';
  const seatsIcon = van.seatsLeft <= 2 ? '🔥' : van.seatsLeft <= 4 ? '⚡' : '✓';
  
  const dateStr = van.date
    ? new Date(van.date + 'T12:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
    : t('flexible');

  const getCityName = (city: string) => {
    const key = city.toLowerCase() as keyof typeof TRANSLATIONS['en'];
    return t(key);
  };

  const getRouteType = (type: string) => {
    if (type === 'Ski Resort') return t('skiResort');
    if (type === 'Black Sea') return t('blackSea');
    if (type === 'Wine Region') return t('wineRegion');
    if (type === 'West Georgia') return t('westGeorgia');
    if (type === 'Imereti Region') return t('imereti');
    if (type === 'Svaneti Mts.') return t('svaneti');
    return type;
  };

  return (
    <div 
      className="van-card bg-white border border-ice rounded-2xl p-0 mb-3.5 overflow-hidden grid grid-cols-[1fr_auto] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_16px_48px_rgba(21,101,192,0.14)] hover:border-electric cursor-pointer max-sm:grid-cols-1"
      onClick={() => onBook(van)}
    >
      <div className="van-left p-5.5 border-r border-ice max-sm:border-r-0 max-sm:border-b">
        <div className="van-route-line flex items-center gap-2.5 font-display text-3xl tracking-wider text-sky mb-3.5">
          {getCityName(van.from)}
          <span className="arr text-base text-electric flex items-center">
            <ArrowRight size={20} strokeWidth={2.5} />
          </span>
          {getCityName(van.to)}
        </div>
        <div className="van-chips flex items-center gap-2 flex-wrap mb-3.5">
          <span className="vc inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-full border border-ice text-muted bg-snowdrift">
            <Clock size={12} />
            {van.time} · {van.route.dur}
          </span>
          <span className="vc inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-full border border-ice text-muted bg-snowdrift">
            <Calendar size={12} />
            {dateStr}
          </span>
          <span className={`vc inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-full border ${seatsClass}`}>
            {seatsIcon} {van.seatsLeft} {t('seatsLeft')}
          </span>
          <span className="vc inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-full border border-ice text-muted bg-snowdrift">
            {van.driver.van}
          </span>
        </div>
        <div className="van-driver-row flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <div className="avatar w-9.5 h-9.5 rounded-full bg-linear-to-br from-navy to-blue border-2 border-ice flex items-center justify-center text-base font-bold text-white shrink-0">
              {van.driver.name.charAt(0)}
            </div>
            <div>
              <div className="driver-name text-sm font-semibold text-sky">{van.driver.name}</div>
              <div className="driver-stars text-xs text-amber-500 tracking-widest">{van.driver.rating}</div>
            </div>
            <div className="flex gap-2 ml-4 max-sm:ml-0 max-sm:mt-2 max-sm:w-full">
              <button 
                className="px-3 py-1.5 rounded-lg border border-ice bg-snow text-[11px] font-bold text-sky transition-all hover:bg-ice hover:border-electric cursor-pointer"
                onClick={(e) => {
                  e.stopPropagation();
                  onBook(van, 0);
                }}
              >
                {passengers > 1 ? `${t('bookSeat')} (${passengers})` : t('bookRandom')}
              </button>
              <button 
                className={`px-3 py-1.5 rounded-lg border border-electric/30 bg-electric/10 text-[11px] font-bold text-electric transition-all hover:bg-electric hover:text-midnight cursor-pointer ${showSeatPicker ? 'opacity-60 saturate-50' : ''}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setShowSeatPicker(!showSeatPicker);
                }}
              >
                {t('chooseSeat')}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {showSeatPicker && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                <SeatPicker 
                  selectedSeats={selectedSeats} 
                  onToggleSeat={toggleSeat} 
                  basePrice={van.price.total}
                  passengers={passengers}
                />
                <div className="mt-4 flex justify-end">
                  <button
                    className="bg-electric text-midnight px-6 py-2 rounded-lg font-bold text-sm shadow-lg hover:opacity-90 transition-all"
                    onClick={() => onBook(van, selectedSeats.length)}
                  >
                    {t('confirmBooking')}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      <div className="van-right p-5.5 px-6.5 flex flex-col items-center justify-center gap-2 min-w-[160px] bg-linear-to-b from-[#f8fbff] to-[#f0f6ff]">
        <div className="price-label text-[10px] uppercase tracking-[0.18em] text-muted text-center max-sm:hidden">
          {passengers > 1 ? `${t('total')} (${passengers} ${t('seats')})` : t('perSeat')}
        </div>
        <div className="price-big font-display text-5xl tracking-wider text-navy leading-none text-center">
          <sup className="text-xl align-super text-blue">₾</sup>{((van.price.total * passengers) + selectedSeats.length).toFixed(2)}
        </div>
        <div className="price-incl text-[11px] text-muted text-center max-sm:hidden">{t('inclFee')}</div>
      </div>
    </div>
  );
};
