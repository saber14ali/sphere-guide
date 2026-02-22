"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";
import { Globe } from "lucide-react";

export default function LanguageSwitcher() {
    const { language, toggleLanguage, t } = useLanguage();

    return (
        <button
            onClick={toggleLanguage}
            className={`
        flex items-center gap-2 px-3 py-1.5 rounded-full 
        transition-all duration-300
        border border-gray-200 hover:border-primary/40
        ${language === 'en' ? 'font-sans' : 'font-cairo'}
      `}
            aria-label={t.common.language}
        >
            <Globe className="w-4 h-4 text-gray-500" />
            <span className="text-sm font-medium text-gray-700">
                {language === "ar" ? "English" : "العربية"}
            </span>
        </button>
    );
}
