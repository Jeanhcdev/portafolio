// src/components/ThemeSwitcher.tsx
"use client";

import { useState, useEffect } from 'react';
import { useTheme } from 'next-themes';
import { Moon, Sun } from 'lucide-react';

export const ThemeSwitcher = () => {
    const [mounted, setMounted] = useState(false);
    const { setTheme, resolvedTheme } = useTheme();

    useEffect(() => {
        setMounted(true);
    }, []);

    
    if (!mounted) {
        return (
        <button className="p-2 rounded-full w-[40px] h-[40px]" aria-label="Cargando tema..." disabled />
        );
    }

    return (
        <button
        className="p-1.5 rounded-full transition-all duration-300 bg-[#0F172A] dark:bg-white hover:shadow-md hover:dark:shadow-amber-400/50 hover:shadow-[#0F172A]/50  "
        aria-label="Toggle Theme"
        onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
        >
        {resolvedTheme === "dark" 
        ? <Sun className="text-amber-400"/> 
        : <Moon className="text-white"/>}
        </button>
    );
};