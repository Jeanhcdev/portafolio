import { useLanguage } from '@/context/LanguageContext';
import es from '@/messages/es.json';
import en from '@/messages/en.json';

const translations = { es, en };

export const useTranslations = () => {
  const { language } = useLanguage();

  return translations[language];
};