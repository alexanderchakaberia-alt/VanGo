/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Snowfall, Stars } from './components/BackgroundEffects';
import { VanCard } from './components/VanCard';
import { BookingModal } from './components/BookingModal';
import { 
  CITIES, 
  ROUTES,
  DRIVERS, 
  TIMES, 
  SEARCH_TIMES,
  getRouteInfo, 
  calculatePrice, 
  seededRandom, 
  Van,
  getRouteKey,
  TRANSLATIONS
} from './constants';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from './LanguageContext';

import { LOGO_SVG } from './assets/logo';

export default function App() {
  const { t } = useLanguage();
  const [fromCity, setFromCity] = useState('Tbilisi');
  const [toCity, setToCity] = useState('');
  const [travelDate, setTravelDate] = useState('');
  const [travelTime, setTravelTime] = useState('09:00');
  const [passengers, setPassengers] = useState(1);
  const [vans, setVans] = useState<Van[]>([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [selectedVan, setSelectedVan] = useState<Van | null>(null);
  const [seatCount, setSeatCount] = useState(1);
  const [extraFee, setExtraFee] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    setTravelDate(tomorrow.toISOString().split('T')[0]);
  }, []);

  const swapCities = () => {
    setFromCity(toCity);
    setToCity(fromCity);
  };

  const getCityName = (city: string) => {
    const key = city.toLowerCase() as keyof typeof TRANSLATIONS['en'];
    return t(key);
  };

  const doSearch = () => {
    if (!fromCity || !toCity) {
      alert('Please select both cities.');
      return;
    }
    if (fromCity === toCity) {
      alert('Origin and destination must differ.');
      return;
    }

    const ri = getRouteInfo(fromCity, toCity);
    setHasSearched(true);

    if (!ri) {
      setVans([]);
      return;
    }

    const numVans = 3 + Math.floor(seededRandom(fromCity.length * 3 + toCity.length) * 3);
    const newVans: Van[] = [];
    for (let i = 0; i < numVans; i++) {
      const driver = DRIVERS[i % DRIVERS.length];
      // Use selected time for the first result, then random times for others
      const time = i === 0 ? travelTime : SEARCH_TIMES[Math.floor(seededRandom(i * 17 + fromCity.charCodeAt(0)) * SEARCH_TIMES.length)];
      
      // Calculate seatsLeft based on driver capacity (up to 14)
      const seatsLeft = Math.max(passengers, 1 + Math.floor(seededRandom(i * 9 + 5) * (driver.seats - 1)));
      
      const base = ri.base;
      newVans.push({
        id: i,
        driver,
        time,
        seatsLeft,
        price: calculatePrice(base),
        route: ri,
        from: fromCity,
        to: toCity,
        date: travelDate,
      });
    }
    setVans(newVans);
    
    // Scroll to results
    setTimeout(() => {
      const el = document.getElementById('resultsSection');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 250);
  };

  const quickRoute = (from: string, to: string) => {
    setFromCity(from);
    setToCity(to);
    // We need to wait for state updates or use a temporary search function
    // For simplicity, we'll just trigger search in a timeout
    setTimeout(() => {
      const ri = getRouteInfo(from, to);
      setHasSearched(true);
      if (!ri) {
        setVans([]);
        return;
      }
      const numVans = 3 + Math.floor(seededRandom(from.length * 3 + to.length) * 3);
      const newVans: Van[] = [];
      for (let i = 0; i < numVans; i++) {
        const driver = DRIVERS[i % DRIVERS.length];
        const time = i === 0 ? travelTime : SEARCH_TIMES[Math.floor(seededRandom(i * 17 + from.charCodeAt(0)) * SEARCH_TIMES.length)];
        
        // Calculate seatsLeft based on driver capacity
        const seatsLeft = Math.max(passengers, 1 + Math.floor(seededRandom(i * 9 + 5) * (driver.seats - 1)));

        const base = ri.base;
        newVans.push({
          id: i,
          driver,
          time,
          seatsLeft,
          price: calculatePrice(base),
          route: ri,
          from: from,
          to: to,
          date: travelDate,
        });
      }
      setVans(newVans);
      
      setTimeout(() => {
        document.getElementById('resultsSection')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 250);
    }, 100);
  };

  const handleBook = (van: Van, count: number = 0) => {
    setSelectedVan(van);
    // Use the count from VanCard (selected seats) or the search bar passengers count
    setSeatCount(count > 0 ? count : passengers);
    setExtraFee(count > 0 ? count : 0);
    setIsModalOpen(true);
  };

  const confirmBooking = (phone: string, email: string) => {
    if (!phone.trim()) {
      alert('Please enter your phone number.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      alert('Please enter a valid email address.');
      return;
    }
    setIsModalOpen(false);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 4000);
  };

  return (
    <div className="min-h-screen bg-snow text-sky font-sans">
      <Navbar />
      <Snowfall />
      
      {/* HERO SECTION */}
      <section className="hero min-h-screen bg-midnight relative overflow-hidden flex flex-col items-center justify-center px-5 pt-[100px] pb-[60px]">
        <div className="hero-sky absolute inset-0 z-0 bg-linear-to-b from-[#020c1b] via-[#071529] via-[#0d2444] via-[#1a3a6e] via-[#2860b0] to-[#5ba3e0]"></div>
        <Stars />
        <div className="aurora absolute top-[5%] inset-x-0 h-[35%] bg-linear-to-b from-transparent via-electric/5 via-electric2/5 to-transparent z-1 aurora-pulse"></div>
        
        <motion.div 
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="hero-content relative z-10 text-center max-w-[820px] w-full"
        >
          <div className="hero-eyebrow inline-flex items-center gap-2 bg-electric/12 border border-electric/30 text-electric text-[11px] tracking-[0.22em] uppercase px-4.5 py-1.5 rounded-full mb-7">
            <span className="dot w-1.5 h-1.5 rounded-full bg-electric dot-pulse"></span>
            {t('tagline')}
          </div>
          <h1 className="font-display text-[clamp(60px,11vw,130px)] leading-[0.9] tracking-wider text-white">
            {t('heroTitle')}<span className="line2 block text-stroke-electric text-transparent">{t('heroTitleLine2')}</span>
          </h1>
          <p className="hero-sub mt-5 text-base text-white/55 font-light leading-relaxed">
            {t('heroSub')}
          </p>

          {/* SEARCH CARD */}
          <div className="search-card mt-11 bg-white/5 backdrop-blur-xl border border-electric/20 rounded-2xl p-7 shadow-[0_40px_80px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.08)]">
            <div className="search-row grid grid-cols-1 md:grid-cols-[1fr_auto_1fr_auto_auto_auto_auto] gap-3 items-end">
              <div className="field flex flex-col gap-1.5 text-left">
                <label className="text-[10px] uppercase tracking-widest text-electric font-semibold">⬆ {t('from')}</label>
                <select 
                  className="bg-white/7 border border-electric/20 rounded-lg text-white font-sans text-[15px] font-medium p-3 px-4 outline-none appearance-none cursor-pointer w-full transition-all focus:border-electric focus:bg-electric/10 focus:ring-3 focus:ring-electric/12"
                  value={fromCity}
                  onChange={(e) => setFromCity(e.target.value)}
                >
                  <option value="" className="bg-sky text-white">{t('chooseOrigin')}</option>
                  {CITIES.map(c => <option key={c} value={c} className="bg-sky text-white">{getCityName(c)}</option>)}
                </select>
              </div>

              <button 
                className="swap-btn w-10.5 h-10.5 rounded-full border border-electric/30 bg-electric/10 text-electric cursor-pointer flex items-center justify-center text-lg shrink-0 mb-0.5 transition-all hover:bg-electric hover:text-midnight hover:rotate-180 mx-auto md:mx-0"
                onClick={swapCities}
                title="Swap"
              >
                ⇄
              </button>

              <div className="field flex flex-col gap-1.5 text-left">
                <label className="text-[10px] uppercase tracking-widest text-electric font-semibold">⬇ {t('to')}</label>
                <select 
                  className="bg-white/7 border border-electric/20 rounded-lg text-white font-sans text-[15px] font-medium p-3 px-4 outline-none appearance-none cursor-pointer w-full transition-all focus:border-electric focus:bg-electric/10 focus:ring-3 focus:ring-electric/12"
                  value={toCity}
                  onChange={(e) => setToCity(e.target.value)}
                >
                  <option value="" className="bg-sky text-white">{t('chooseDest')}</option>
                  {CITIES.map(c => <option key={c} value={c} className="bg-sky text-white">{getCityName(c)}</option>)}
                </select>
              </div>

              <div className="field flex flex-col gap-1.5 text-left">
                <label className="text-[10px] uppercase tracking-widest text-electric font-semibold">📅 {t('date')}</label>
                <input 
                  type="date" 
                  className="bg-white/7 border border-electric/20 rounded-lg text-white font-sans text-[15px] font-medium p-3 px-4 outline-none cursor-pointer w-full transition-all focus:border-electric focus:bg-electric/10 focus:ring-3 focus:ring-electric/12 [color-scheme:dark]"
                  value={travelDate}
                  onChange={(e) => setTravelDate(e.target.value)}
                />
              </div>

              <div className="field flex flex-col gap-1.5 text-left">
                <label className="text-[10px] uppercase tracking-widest text-electric font-semibold">🕒 {t('time')}</label>
                <select 
                  className="bg-white/7 border border-electric/20 rounded-lg text-white font-sans text-[15px] font-medium p-3 px-4 outline-none appearance-none cursor-pointer w-full transition-all focus:border-electric focus:bg-electric/10 focus:ring-3 focus:ring-electric/12"
                  value={travelTime}
                  onChange={(e) => setTravelTime(e.target.value)}
                >
                  {SEARCH_TIMES.map(time => (
                    <option key={time} value={time} className="bg-sky text-white">{time}</option>
                  ))}
                </select>
              </div>

              <div className="field flex flex-col gap-1.5 text-left">
                <label className="text-[10px] uppercase tracking-widest text-electric font-semibold">👥 {t('passengers')}</label>
                <select 
                  className="bg-white/7 border border-electric/20 rounded-lg text-white font-sans text-[15px] font-medium p-3 px-4 outline-none appearance-none cursor-pointer w-full transition-all focus:border-electric focus:bg-electric/10 focus:ring-3 focus:ring-electric/12"
                  value={passengers}
                  onChange={(e) => setPassengers(parseInt(e.target.value))}
                >
                  {[1, 2, 3, 4, 5, 6, 7].map(num => (
                    <option key={num} value={num} className="bg-sky text-white">{num}</option>
                  ))}
                </select>
              </div>

              <button 
                className="search-btn bg-linear-to-br from-electric to-electric2 text-midnight border-none rounded-lg font-sans text-sm font-bold p-3 px-6.5 cursor-pointer tracking-wider self-end whitespace-nowrap transition-all hover:opacity-92 hover:-translate-y-0.5 hover:shadow-[0_8px_28px_rgba(56,182,255,0.5)] shadow-[0_4px_20px_rgba(56,182,255,0.4)] w-full md:w-auto"
                onClick={doSearch}
              >
                {t('findVans')}
              </button>
            </div>

            <div className="quick-routes mt-4 flex items-center gap-2.5 flex-wrap">
              <span className="qr-label text-[11px] text-white/30 uppercase tracking-widest">{t('quick')}</span>
              <span className="qchip text-xs px-3.5 py-1 rounded-full border border-electric/20 text-white/50 cursor-pointer transition-all font-medium hover:border-electric hover:text-electric hover:bg-electric/10" onClick={() => quickRoute('Tbilisi', 'Bakuriani')}>⛷ {t('bakuriani')}</span>
              <span className="qchip text-xs px-3.5 py-1 rounded-full border border-electric/20 text-white/50 cursor-pointer transition-all font-medium hover:border-electric hover:text-electric hover:bg-electric/10" onClick={() => quickRoute('Tbilisi', 'Mestia')}>⛰ {t('mestia')}</span>
              <span className="qchip text-xs px-3.5 py-1 rounded-full border border-electric/20 text-white/50 cursor-pointer transition-all font-medium hover:border-electric hover:text-electric hover:bg-electric/10" onClick={() => quickRoute('Tbilisi', 'Batumi')}>🌊 {t('batumi')}</span>
              <span className="qchip text-xs px-3.5 py-1 rounded-full border border-electric/20 text-white/50 cursor-pointer transition-all font-medium hover:border-electric hover:text-electric hover:bg-electric/10" onClick={() => quickRoute('Tbilisi', 'Gudauri')}>🏂 {t('gudauri')}</span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* DESTINATIONS */}
      <div className="dest-strip pt-[70px] px-5 max-w-[860px] mx-auto">
        <div className="section-head flex items-end justify-between mb-7 max-sm:flex-col max-sm:items-start max-sm:gap-1.5">
          <h2 className="font-display text-5xl leading-none text-sky tracking-wider">
            {t('allRoutes')}<br /> <span className="text-blue">{t('routes')}</span>
          </h2>
          <p className="text-[13px] text-muted max-w-[220px] text-right leading-relaxed max-sm:text-left max-sm:max-w-none">
            {t('priceNote')}
          </p>
        </div>
        <div className="dest-grid grid grid-cols-[repeat(auto-fit,minmax(148px,1fr))] gap-3.5">
          {['Bakuriani', 'Mestia', 'Batumi', 'Kutaisi', 'Gudauri'].map(d => {
            const r = ROUTES[getRouteKey('Tbilisi', d)];
            const p = calculatePrice(r.base);
            const slopes: Record<string, string[]> = {
              Bakuriani: ['#1565c0', '#1565c0', '#e53935'],
              Mestia: ['#1565c0', '#e53935', '#e53935'],
              Batumi: ['#2e7d32', '#1565c0', '#1565c0'],
              Kutaisi: ['#2e7d32', '#2e7d32', '#1565c0'],
              Gudauri: ['#1565c0', '#1565c0', '#e53935'],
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
                key={d} 
                className="dest-card bg-white border border-ice rounded-2xl p-5.5 px-4.5 cursor-pointer transition-all duration-200 relative overflow-hidden hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(21,101,192,0.15)] hover:border-electric group"
                onClick={() => quickRoute('Tbilisi', d)}
              >
                <div className="absolute top-0 inset-x-0 h-[3px] bg-linear-to-r from-electric to-electric2 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"></div>
                <span className="dest-icon text-3xl mb-2.5 block">{r.icon}</span>
                <div className="dest-name text-[15px] font-bold text-sky mb-1">{getCityName(d)}</div>
                <div className="dest-type text-[11px] text-muted mb-2.5">{r.dur}</div>
                <span className="dest-price font-display text-3xl text-blue tracking-wider block">{p.total} ₾</span>
                <div className="dest-dur text-[11px] text-muted mt-0.5">{t('inclFee')}</div>
                <div className="slope-dots mt-2.5 flex gap-1" title="Slope difficulty">
                  {slopes[d].map((c, i) => (
                    <span key={i} className="slope-dot w-2.5 h-2.5 rounded-full" style={{ background: c, opacity: 0.85 }}></span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* RESULTS */}
      <AnimatePresence>
        {hasSearched && (
          <motion.div 
            id="resultsSection"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="results-section max-w-[860px] mx-auto px-5 pb-20"
          >
            <div className="results-header flex items-center justify-between pt-12 pb-5.5">
              <div className="results-title font-display text-4xl text-sky tracking-wider leading-none">
                <span className="text-blue">{getCityName(fromCity)}</span> → <span className="text-blue">{getCityName(toCity)}</span>
              </div>
              <span className="results-count bg-navy text-ice text-xs font-semibold tracking-wider px-4 py-1.5 rounded-full">
                {vans.length} {vans.length === 1 ? t('vanFound') : t('vansFound')}
              </span>
            </div>
            
            <div id="vanList">
              {vans.map(van => (
                <VanCard key={`${van.id}-${van.driver.name}-${van.time}`} van={van} onBook={handleBook} passengers={passengers} />
              ))}
            </div>

            {vans.length === 0 && (
              <div className="empty-state text-center py-20 px-5">
                <div className="icon text-6xl mb-4 opacity-30">🚐</div>
                <p className="text-muted text-[15px] leading-relaxed">{t('noVans')}<br />{t('tryDifferent')}</p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* FOOTER */}
      <footer className="footer bg-midnight border-t border-electric/15 py-6 px-10 flex items-center justify-between mt-[60px] max-sm:flex-col max-sm:gap-2.5 max-sm:text-center">
        <div className="logo font-display text-2xl tracking-widest text-white flex items-center gap-2">
          <div 
            className="w-10 h-10 flex items-center justify-center"
            dangerouslySetInnerHTML={{ __html: LOGO_SVG }}
          />
          {t('appName')}
        </div>
        <p className="text-xs text-white/30">© 2025 Vango · {t('tagline')} · All rights reserved</p>
      </footer>

      {/* MODAL */}
      <BookingModal 
        van={selectedVan} 
        seatCount={seatCount}
        extraFee={extraFee}
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onConfirm={confirmBooking} 
      />

      {/* TOAST */}
      <div className={`toast fixed bottom-8 left-1/2 -translate-x-1/2 bg-pine-lt text-white px-8 py-3.5 rounded-full text-sm font-semibold tracking-wider transition-all duration-300 z-300 whitespace-nowrap shadow-[0_8px_32px_rgba(45,122,74,0.4)] ${showToast ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6 pointer-events-none'}`}>
        {t('bookingConfirmed')}
      </div>
    </div>
  );
}
