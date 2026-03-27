import React from 'react';
import { X } from 'lucide-react';
import { Van, TRANSLATIONS } from '../constants';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../LanguageContext';

interface BookingModalProps {
  van: Van | null;
  seatCount: number;
  extraFee: number;
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (phone: string, email: string) => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({ van, seatCount, extraFee, isOpen, onClose, onConfirm }) => {
  const { t } = useLanguage();
  const [phone, setPhone] = React.useState('');
  const [email, setEmail] = React.useState('');

  if (!van) return null;

  const dateStr = van.date
    ? new Date(van.date + 'T12:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
    : t('flexible');

  const fmt = (n: number) => `${n.toFixed(2)} ₾`;

  const getCityName = (city: string) => {
    const key = city.toLowerCase() as keyof typeof TRANSLATIONS['en'];
    return t(key);
  };

  const total = (van.price.total * seatCount) + extraFee;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-200 flex items-center justify-center p-5">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-midnight/85 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div 
            initial={{ scale: 0.88, y: 24, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.88, y: 24, opacity: 0 }}
            className="modal bg-white rounded-3xl p-0 max-w-[460px] w-full overflow-hidden relative z-10 shadow-[0_40px_100px_rgba(0,0,0,0.4)]"
          >
            <div className="modal-header bg-midnight p-7 px-8 pb-6 relative">
              <button 
                className="modal-close absolute top-4.5 right-4.5 w-8 h-8 rounded-full bg-white/10 border border-white/15 text-white/60 flex items-center justify-center transition-colors hover:bg-red-run/60 hover:text-white"
                onClick={onClose}
              >
                <X size={16} />
              </button>
              <h3 className="font-display text-3xl text-white tracking-wider">{t('bookSeat')}</h3>
              <p className="text-[13px] text-white/45 mt-1">{t('reviewTrip')}</p>
            </div>
            <div className="modal-body p-7 px-8">
              <div className="brow flex justify-between items-center py-2.5 border-b border-ice text-sm">
                <span className="lbl text-muted">{t('route')}</span>
                <span className="val font-semibold text-sky">{getCityName(van.from)} → {getCityName(van.to)}</span>
              </div>
              <div className="brow flex justify-between items-center py-2.5 border-b border-ice text-sm">
                <span className="lbl text-muted">{t('driver')}</span>
                <span className="val font-semibold text-sky">{van.driver.name}</span>
              </div>
              <div className="brow flex justify-between items-center py-2.5 border-b border-ice text-sm">
                <span className="lbl text-muted">{t('departure')}</span>
                <span className="val font-semibold text-sky">{van.time}</span>
              </div>
              <div className="brow flex justify-between items-center py-2.5 border-b border-ice text-sm">
                <span className="lbl text-muted">{t('date')}</span>
                <span className="val font-semibold text-sky">{dateStr}</span>
              </div>
              <div className="brow flex justify-between items-center py-2.5 border-b border-ice text-sm">
                <span className="lbl text-muted">{t('perSeat')}</span>
                <span className="val font-semibold text-sky">{fmt(van.price.total)}</span>
              </div>
              <div className="brow flex justify-between items-center py-2.5 border-b border-ice text-sm">
                <span className="lbl text-muted">{t('seats')}</span>
                <span className="val font-semibold text-sky">{seatCount}</span>
              </div>
              <div className="brow total flex justify-between items-center pt-4 border-none">
                <span className="lbl text-base font-bold text-sky">{t('total')}</span>
                <span className="val font-display text-4xl text-blue tracking-wider">{fmt(total)}</span>
              </div>
              <div className="phone-wrap mt-5">
                <label className="block text-[11px] uppercase tracking-widest text-blue mb-2 font-semibold">{t('phone')}</label>
                <input 
                  type="tel" 
                  className="w-full border-1.5 border-ice rounded-lg font-sans text-base p-3 px-4 text-sky outline-none bg-snowdrift transition-colors focus:border-electric focus:bg-white"
                  placeholder="+995 5XX XXX XXX"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
              <div className="email-wrap mt-4">
                <label className="block text-[11px] uppercase tracking-widest text-blue mb-2 font-semibold">{t('email')}</label>
                <input 
                  type="email" 
                  className="w-full border-1.5 border-ice rounded-lg font-sans text-base p-3 px-4 text-sky outline-none bg-snowdrift transition-colors focus:border-electric focus:bg-white"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="modal-actions flex gap-2.5 mt-5">
                <button 
                  className="cancel-btn flex-none py-3.5 px-5 rounded-xl border-1.5 border-ice bg-transparent text-muted font-sans text-sm cursor-pointer transition-colors hover:border-red-run hover:text-red-run"
                  onClick={onClose}
                >
                  {t('cancel')}
                </button>
                <button 
                  className="book-btn flex-1 bg-linear-to-br from-blue to-[#0d47a1] text-white border-none rounded-xl font-sans text-base font-bold py-3.5 cursor-pointer tracking-wider transition-all duration-200 hover:opacity-90 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(21,101,192,0.4)] shadow-[0_4px_16px_rgba(21,101,192,0.3)]"
                  onClick={() => onConfirm(phone, email)}
                >
                  {t('confirmBooking')}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
