// src/components/Navbar.tsx
"use client";
import Link from 'next/link';
import { useState } from 'react';
import { ThemeSwitcher } from './ThemeSwitcher';
import LanguageSwitcher from './LanguageSwitcher';
import { useTranslations } from '@/hooks/useTranslations';
import { Menu, X } from 'lucide-react';
import MobileMenu from './MobileMenu';

const Navbar = () => {
  const t = useTranslations();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navClasses = `
    fixed top-0 left-0 right-0 z-50 transition-transform duration-300
    bg-card/80 backdrop-blur-sm 
    border-b border-border
  `;

  return (
    <nav className={navClasses}>
      {/* 1. El contenedor principal ahora es 'relative' */}
      <div className="relative container mx-auto flex justify-between items-center p-4">
        
        {/* --- Sección Izquierda --- */}
        <div className="flex-1 flex justify-start">
          <Link 
            href="/" 
            className="text-xl font-bold text-foreground hover:text-primary transition-colors duration-300"
          >
            Jean Hidalgo
          </Link>
        </div>

        {/* --- Sección Central (Visible solo en escritorio) --- */}
        <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transition-colors duration-300">
          <div className="flex items-center space-x-6">
            <Link href="#proyectos" className="text-foreground hover:text-primary  transition-colors duration-300">{t.NavBar.projectsButton}</Link>
            <Link href="#stack" className="text-foreground hover:text-primary  transition-colors duration-300">{t.NavBar.tecnologyButton}</Link>
            <Link href="#contacto" className="text-foreground hover:text-primary  transition-colors duration-300">{t.NavBar.contactButton}</Link>
          </div>
        </div>

        {/* --- Sección Derecha (Visible solo en escritorio) --- */}
        <div className="hidden md:flex flex-1 justify-end">
          <div className="flex items-center space-x-4">
            <LanguageSwitcher />
            <ThemeSwitcher />
          </div>
        </div>

        {/* --- Botón de Menú Móvil (Visible solo en móviles) --- */}
        <div className="md:hidden">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Toggle menu" className="text-foreground">
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Renderizamos el Menú Móvil */}
      <MobileMenu isOpen={isMenuOpen} setIsOpen={setIsMenuOpen} />
    </nav>
  );
};

export default Navbar;