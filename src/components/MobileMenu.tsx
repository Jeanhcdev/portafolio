"use client";
import Link from 'next/link';
import { useTranslations } from '@/hooks/useTranslations';


interface MobileMenuProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

const MobileMenu = ({ isOpen, setIsOpen }: MobileMenuProps) => {
  const t = useTranslations();


  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <div 
      className={`
        absolute top-full left-0 w-full bg-card border-b border-border shadow-lg 
        transform transition-all duration-300 ease-in-out
        ${isOpen ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0 pointer-events-none'}
      `}
    >
      <div className="container mx-auto flex flex-col items-start space-y-4 p-4">
        <Link href="#proyectos" onClick={handleLinkClick} className="text-foreground hover:text-primary transition-colors">
          {t.NavBar.projectsButton}
        </Link>
        <Link href="#stack" onClick={handleLinkClick} className="text-foreground hover:text-primary transition-colors">
          {t.NavBar.tecnologyButton}
        </Link>
        <Link href="#contacto" onClick={handleLinkClick} className="text-foreground hover:text-primary transition-colors">
          {t.NavBar.contactButton}
        </Link>
      </div>
    </div>
  );
};

export default MobileMenu;