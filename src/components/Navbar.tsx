import React from 'react';
import { useLanguage } from '../LanguageContext';

import { LOGO_SVG } from '../assets/logo';

export const Navbar: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();

  return (
    <nav className="fixed top-0 left-0 right-0 z-100 flex items-center justify-between px-10 h-16 bg-midnight border-b-2 border-electric shadow-[0_4px_40px_rgba(0,212,255,0.15)] max-sm:px-5">
      <div className="logo font-display text-3xl tracking-widest text-white flex items-center gap-2.5">
        <div 
          className="w-12 h-12 flex items-center justify-center"
          dangerouslySetInnerHTML={{ __html: LOGO_SVG }}
        />
        {t('appName')}
      </div>
      <div className="nav-right flex items-center gap-6">
        <div className="flex items-center gap-2 bg-white/10 rounded-full p-1">
          <button 
            onClick={() => setLanguage('en')}
            className={`px-3 py-1 rounded-full text-[10px] font-bold transition-all ${language === 'en' ? 'bg-electric text-midnight' : 'text-white/60 hover:text-white'}`}
          >
            EN
          </button>
          <button 
            onClick={() => setLanguage('ka')}
            className={`px-3 py-1 rounded-full text-[10px] font-bold transition-all ${language === 'ka' ? 'bg-electric text-midnight' : 'text-white/60 hover:text-white'}`}
          >
            KA
          </button>
        </div>
        <span className="nav-tag text-[11px] tracking-[0.18em] uppercase text-muted max-sm:hidden">{t('tagline')}</span>
      </div>
    </nav>
  );
};
