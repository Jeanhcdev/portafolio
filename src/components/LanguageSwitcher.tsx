"use client";
import { useLanguage } from '@/context/LanguageContext';
import Image from 'next/image';

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  const baseClasses = "font-bold transition-opacity duration-300 ";

  const inactiveClasses = "opacity-50 hover:opacity-100 ";

  const activeClasses = "opacity-100 bg-foreground/80 rounded-md p-1";

  return (
    <div className="flex items-center space-x-2">
      <button 
        onClick={() => setLanguage('es')} 
        className={`  ${baseClasses} ${language === 'es' ? activeClasses : inactiveClasses}`}
        aria-label="Cambiar a Español"
      >

        <Image 
          src="/es.svg" 
          alt="Español"
          width={24}
          height={24}
        />
      </button>
      <span className="text-foregroud">|</span>
      <button 
        onClick={() => setLanguage('en')} 
        className={`${baseClasses} ${language === 'en' ? activeClasses : inactiveClasses}`}
        aria-label="Switch to English"
      >
        <Image 
          src="/us.svg" 
          alt="Ingles"
          width={24}
          height={24}
        />
      </button>
    </div>
  );
}