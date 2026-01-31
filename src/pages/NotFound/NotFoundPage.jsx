// src/pages/NotFound/NotFoundPage.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import { useI18n } from '../../i18n/I18nProvider';

const NotFoundPage = () => {
    const { t } = useI18n();

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-50 via-white to-gray-50 dark:from-cyber-black dark:via-cyber-dark dark:to-cyber-black">
            <div className="text-center px-4">
                <h1 className="text-9xl font-display font-bold text-cyber-primary mb-4">
                    {t('notFound.title')}
                </h1>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                    {t('notFound.subtitle')}
                </h2>
                <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-md mx-auto">
                    {t('notFound.message')}
                </p>
                <Link
                    to="/"
                    className="cyber-button inline-flex items-center gap-2"
                >
                    <Home size={18} />
                    {t('notFound.home')}
                </Link>
            </div>
        </div>
    );
};

export default NotFoundPage;
