// src/pages/Security/SecurityPage.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Lock, Eye, Zap, CheckCircle } from 'lucide-react';
import { useI18n } from '../../i18n/I18nProvider';

const SecurityPage = () => {
    const { t } = useI18n();

    const features = [
        { icon: Shield, title: t('security.feature1.title'), desc: t('security.feature1.desc') },
        { icon: Lock, title: t('security.feature2.title'), desc: t('security.feature2.desc') },
        { icon: Eye, title: t('security.feature3.title'), desc: t('security.feature3.desc') },
        { icon: Zap, title: t('security.feature4.title'), desc: t('security.feature4.desc') }
    ];

    const stats = [
        { value: '99.99%', label: t('security.stat1') },
        { value: '<1ms', label: t('security.stat2') },
        { value: '24/7', label: t('security.stat3') },
        { value: '256-bit', label: t('security.stat4') }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-50 dark:from-cyber-black dark:via-cyber-dark dark:to-cyber-black">
            {/* Hero Section */}
            <div className="relative overflow-hidden border-b border-gray-200 dark:border-white/5 bg-gradient-to-r from-gray-100 via-gray-50 to-gray-100 dark:from-cyber-black dark:via-cyan-950/10 dark:to-cyber-black">
                <div className="absolute inset-0 bg-cyber-grid opacity-10" />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center"
                    >
                        <Shield className="w-20 h-20 mx-auto mb-6 text-cyber-primary" />
                        <h1 className="text-5xl md:text-6xl font-display font-bold text-gray-900 dark:text-white mb-6">
                            {t('security.title')}
                        </h1>
                        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                            {t('security.subtitle')}
                        </p>
                    </motion.div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
                    {stats.map((stat, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="glass-panel p-6 text-center"
                        >
                            <div className="text-3xl md:text-4xl font-bold text-cyber-primary mb-2">{stat.value}</div>
                            <div className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</div>
                        </motion.div>
                    ))}
                </div>

                {/* Features */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {features.map((feature, i) => {
                        const Icon = feature.icon;
                        return (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="glass-panel p-8 hover:border-cyber-primary/50 transition-all"
                            >
                                <Icon className="w-12 h-12 text-cyber-primary mb-4" />
                                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">{feature.title}</h3>
                                <p className="text-gray-600 dark:text-gray-400">{feature.desc}</p>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default SecurityPage;
