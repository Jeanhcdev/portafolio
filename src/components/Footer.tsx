"use client";
import { useState, useEffect } from 'react';
import { useTranslations } from "@/hooks/useTranslations";

const Footer = () => {
    const [year, setYear] = useState<number | null>(null);
    const t = useTranslations();
    useEffect(() => {
        setYear(new Date().getFullYear());
    }, []);

    return (
        <footer className="bg-card text-foreground border-t border-border p-4 text-center">
            <p>&copy; {year || '...'} Jean Hidalgo. {t.Footer.information} </p>
        </footer>
    );
};

export default Footer;