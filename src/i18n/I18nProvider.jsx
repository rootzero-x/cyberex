// src/i18n/I18nProvider.jsx
import React, { createContext, useContext, useState, useEffect } from 'react';
import { translations } from './translations';

const I18nContext = createContext();

export const useI18n = () => {
    const context = useContext(I18nContext);
    if (!context) {
        throw new Error('useI18n must be used within I18nProvider');
    }
    return context;
};

export const I18nProvider = ({ children }) => {
    const [currentLang, setCurrentLang] = useState(() => {
        const saved = localStorage.getItem('cyberex_lang_v1');
        return saved || 'en'; // Default to English
    });

    useEffect(() => {
        localStorage.setItem('cyberex_lang_v1', currentLang);
    }, [currentLang]);

    const t = (key, fallback = '') => {
        const translation = translations[currentLang]?.[key];
        if (translation) return translation;

        // Fallback to English if translation not found
        const englishFallback = translations.en?.[key];
        if (englishFallback) return englishFallback;

        // Return fallback or key if nothing found
        return fallback || key;
    };

    const setLang = (lang) => {
        if (['uz', 'en', 'ru'].includes(lang)) {
            setCurrentLang(lang);
        }
    };

    return (
        <I18nContext.Provider value={{ currentLang, setLang, t }}>
            {children}
        </I18nContext.Provider>
    );
};
