'use client';

import { useLanguage } from '@/lib/language';

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center gap-1">
      <button
        onClick={() => setLanguage('tr')}
        className={`text-xs tracking-[0.15em] transition-all duration-300 px-1 ${
          language === 'tr'
            ? 'text-[#c4a052] font-medium'
            : 'text-white/40 hover:text-white/70'
        }`}
      >
        TR
      </button>
      <span className="text-white/20 text-xs">|</span>
      <button
        onClick={() => setLanguage('en')}
        className={`text-xs tracking-[0.15em] transition-all duration-300 px-1 ${
          language === 'en'
            ? 'text-[#c4a052] font-medium'
            : 'text-white/40 hover:text-white/70'
        }`}
      >
        EN
      </button>
    </div>
  );
}
