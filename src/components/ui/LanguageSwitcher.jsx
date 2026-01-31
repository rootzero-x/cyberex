// src/components/ui/LanguageSwitcher.jsx
import React from 'react';
import { useI18n } from '../../i18n/I18nProvider';

const LanguageSwitcher = () => {
    const { currentLang, setLang } = useI18n();

    const languages = [
        { code: 'uz', label: 'UZ' },
        { code: 'en', label: 'EN' },
        { code: 'ru', label: 'RU' }
    ];

    return (
        <div className="flex items-center gap-1 bg-gray-200 dark:bg-white/5 rounded-lg p-1 border border-gray-300 dark:border-white/10">
            {languages.map((lang) => (
                <button
                    key={lang.code}
                    onClick={() => setLang(lang.code)}
                    className={`px-3 py-1 text-xs font-bold uppercase tracking-wider rounded transition-all duration-300 ${currentLang === lang.code
                        ? 'bg-cyber-primary text-black'
                        : 'text-gray-400 hover:text-white'
                        }`}
                >
                    {lang.label}
                </button>
            ))}
        </div>
    );
};

export default LanguageSwitcher;
