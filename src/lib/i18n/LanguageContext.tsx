"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { ar, Translations } from "./locales/ar";
import { en } from "./locales/en";

type Language = "ar" | "en";
type Direction = "rtl" | "ltr";

interface LanguageContextType {
    language: Language;
    direction: Direction;
    t: Translations;
    setLanguage: (lang: Language) => void;
    toggleLanguage: () => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
    const [language, setLanguageState] = useState<Language>("ar");

    // Load language from local storage on mount
    useEffect(() => {
        const savedLang = localStorage.getItem("sphere-guide-lang") as Language;
        if (savedLang && (savedLang === "ar" || savedLang === "en")) {
            setLanguageState(savedLang);
        }
    }, []);

    const setLanguage = (lang: Language) => {
        setLanguageState(lang);
        localStorage.setItem("sphere-guide-lang", lang);

        // Update HTML dir and lang attributes
        document.documentElement.lang = lang;
        document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    };

    const toggleLanguage = () => {
        setLanguage(language === "ar" ? "en" : "ar");
    };

    const direction: Direction = language === "ar" ? "rtl" : "ltr";
    const t = language === "ar" ? ar : en;

    // Sync HTML attributes on initial load/change
    useEffect(() => {
        document.documentElement.lang = language;
        document.documentElement.dir = direction;
    }, [language, direction]);

    return (
        <LanguageContext.Provider
            value={{ language, direction, t, setLanguage, toggleLanguage }}
        >
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (context === undefined) {
        throw new Error("useLanguage must be used within a LanguageProvider");
    }
    return context;
}
