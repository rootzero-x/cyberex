// src/pages/Terms/TermsPage.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { useI18n } from '../../i18n/I18nProvider';

const TermsPage = () => {
    const { t } = useI18n();

    const sections = [
        { id: 'acceptance', title: t('terms.acceptance.title'), content: t('terms.acceptance.content') },
        { id: 'use', title: t('terms.use.title'), content: t('terms.use.content') },
        { id: 'security', title: t('terms.security.title'), content: t('terms.security.content') },
        { id: 'liability', title: t('terms.liability.title'), content: t('terms.liability.content') },
        { id: 'termination', title: t('terms.termination.title'), content: t('terms.termination.content') },
        { id: 'governing', title: t('terms.governing.title'), content: t('terms.governing.content') }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-50 dark:from-cyber-black dark:via-cyber-dark dark:to-cyber-black">
            {/* Hero */}
            <div className="relative overflow-hidden border-b border-gray-200 dark:border-white/5">
                <div className="absolute inset-0 bg-cyber-grid opacity-10" />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center"
                    >
                        <h1 className="text-5xl md:text-6xl font-display font-bold text-gray-900 dark:text-white mb-6">
                            {t('terms.title')}
                        </h1>
                        <p className="text-xl text-gray-600 dark:text-gray-400">
                            {t('terms.subtitle')}
                        </p>
                    </motion.div>
                </div>
            </div>

            {/* Content */}
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="space-y-8">
                    {sections.map((section, i) => (
                        <motion.div
                            key={section.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            id={section.id}
                            className="glass-panel p-8"
                        >
                            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{section.title}</h2>
                            <p className="text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-line">
                                {section.content}
                            </p>
                        </motion.div>
                    ))}
                </div>

                {/* Contact Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="mt-12 glass-panel p-8 text-center"
                >
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">{t('terms.contact.title')}</h3>
                    <p className="text-gray-700 dark:text-gray-400 mb-4">{t('terms.contact.content')}</p>
                    <a href="mailto:legal@cyberex.uz" className="text-cyber-primary hover:underline font-medium">
                        legal@cyberex.uz
                    </a>
                </motion.div>
            </div>
        </div>
    );
};

export default TermsPage;
