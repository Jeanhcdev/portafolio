"use client";
import { useTranslations } from "@/hooks/useTranslations";
import Dropdown from "@/components/Dropdown"; 

const Hero = () => {
  const t = useTranslations(); 

  const cvOptions = [
    { label: t.Hero.cvButtonES, href: '/CV-Jean-Hidalgo-ES.pdf' },
    { label: t.Hero.cvButtonEN, href: '/CV-Jean-Hidalgo-EN.pdf' },
  ];

  const commonButtonClasses = "inline-flex items-center justify-center w-36 font-bold py-2 px-4 rounded-md transition-colors";

  return (
    <section className="min-h-[60vh] flex items-center ">
      <div className="text-center md:text-left md:w-2/3">
        <h1 
          className="text-4xl md:text-6xl font-bold" 
          dangerouslySetInnerHTML={{ __html: t.Hero.title.replace('Jean Hidalgo', '<span class="text-primary">Jean Hidalgo</span>') }} 
        />
        <p className="mt-4 text-lg md:text-xl text-muted-foreground">
          {t.Hero.subtitle}
        </p>
        <div className="mt-8 space-x-4 ">
          <a 
            href="#contacto" 
            className={`${commonButtonClasses} bg-primary hover:bg-[#0F172A] hover:dark:bg-white hover:dark:text-primary text-primary-foreground transition-all duration-300 `}
          >
            {t.Hero.contactButton}
          </a>
          <Dropdown 
            buttonText={t.Hero.cvButton} 
            items={cvOptions}
            buttonClassName={`${commonButtonClasses} border border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300`}
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;