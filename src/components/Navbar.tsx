"use client";
import Link from 'next/link';
import { ThemeSwitcher } from './ThemeSwitcher';
import LanguageSwitcher from './LanguageSwitcher';
import { useTranslations } from '@/hooks/useTranslations';
import MobileMenu from './MobileMenu';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const t = useTranslations();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Clases base para la barra de navegación. He eliminado la lógica de scroll para simplificar.
  const navClasses = `
    fixed top-0 left-0 right-0 z-50 transition-transform duration-300
    bg-card/80 backdrop-blur-sm 
    border-b border-border
  `;

  return (
    <nav className={navClasses}>
      <div className="relative container mx-auto flex justify-between items-center p-4">

        {/* --- Sección Izquierda --- */}
        <div className="flex-1 flex justify-start">
          <Link 
            href="/" 
            className="text-xl font-bold text-foreground hover:text-primary transition-colors"
          >
            Jean Hidalgo
          </Link>
        </div>

        {/* --- Sección Central para escritorio --- */}
        <div className="hidden md:flex items-center space-x-6">
          <Link href="#proyectos" className="text-foreground hover:text-primary transition-colors">{t.NavBar.projectsButton}</Link>
          <Link href="#stack" className="text-foreground hover:text-primary transition-colors">{t.NavBar.tecnologyButton}</Link>
          <Link href="#contacto" className="text-foreground hover:text-primary transition-colors">{t.NavBar.contactButton}</Link>
        </div>

        {/* --- Sección Derecha --- */}
        <div className="flex-1 flex justify-end">
          <div className="flex items-center space-x-4">
            <LanguageSwitcher />
            <ThemeSwitcher />
            {/* Botón de Menú Móvil*/}
            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Toggle menu">
                {isMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>

      </div>
      {/* Renderizamos el Menú Móvil */}
      <MobileMenu isOpen={isMenuOpen} setIsOpen={setIsMenuOpen} />
    </nav>
  );
};

export default Navbar;