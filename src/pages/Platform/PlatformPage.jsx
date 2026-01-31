// src/pages/Platform/PlatformPage.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Database, Network, Terminal } from 'lucide-react';
import { useI18n } from '../../i18n/I18nProvider';

const PlatformPage = () => {
    const { t } = useI18n();

    const capabilities = [
        { icon: Cpu, title: t('platform.cap1.title'), desc: t('platform.cap1.desc') },
        { icon: Database, title: t('platform.cap2.title'), desc: t('platform.cap2.desc') },
        { icon: Network, title: t('platform.cap3.title'), desc: t('platform.cap3.desc') },
        { icon: Terminal, title: t('platform.cap4.title'), desc: t('platform.cap4.desc') }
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
                            {t('platform.title')}
                        </h1>
                        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
                            {t('platform.subtitle')}
                        </p>
                    </motion.div>
                </div>
            </div>

            {/* Capabilities */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {capabilities.map((cap, i) => {
                        const Icon = cap.icon;
                        return (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: i * 0.1 }}
                                className="glass-panel p-8 hover:border-cyber-primary/50 transition-all group"
                            >
                                <div className="flex items-start gap-4">
                                    <div className="p-3 bg-cyber-primary/10 rounded-lg group-hover:bg-cyber-primary/20 transition-colors">
                                        <Icon className="w-8 h-8 text-cyber-primary" />
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{cap.title}</h3>
                                        <p className="text-gray-600 dark:text-gray-400">{cap.desc}</p>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default PlatformPage;
