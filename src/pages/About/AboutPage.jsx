// src/pages/About/AboutPage.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Target, Award, Users } from 'lucide-react';
import { useI18n } from '../../i18n/I18nProvider';

const AboutPage = () => {
    const { t } = useI18n();

    const values = [
        { icon: Shield, title: t('about.value1.title'), desc: t('about.value1.desc') },
        { icon: Target, title: t('about.value2.title'), desc: t('about.value2.desc') },
        { icon: Award, title: t('about.value3.title'), desc: t('about.value3.desc') },
        { icon: Users, title: t('about.value4.title'), desc: t('about.value4.desc') }
    ];

    const stats = [
        { value: '500+', label: t('about.stat1') },
        { value: '99.99%', label: t('about.stat2') },
        { value: '24/7', label: t('about.stat3') },
        { value: '10+', label: t('about.stat4') }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-50 dark:from-cyber-black dark:via-cyber-dark dark:to-cyber-black">
            {/* Hero Section */}
            <div className="relative overflow-hidden border-b border-gray-200 dark:border-white/5 bg-gradient-to-r from-white via-blue-50 to-white dark:from-cyber-black dark:via-cyan-950/10 dark:to-cyber-black">
                <div className="absolute inset-0 bg-cyber-grid opacity-10" />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center"
                    >
                        <h1 className="text-5xl md:text-6xl font-display font-bold text-gray-900 dark:text-white mb-6">
                            {t('about.title')}
                        </h1>
                        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
                            {t('about.subtitle')}
                        </p>
                    </motion.div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                {/* Mission & Vision */}
                <div className="mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="glass-panel p-8 mb-8"
                    >
                        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">{t('about.mission.title')}</h2>
                        <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                            {t('about.mission.content')}
                        </p>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="glass-panel p-8"
                    >
                        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">{t('about.vision.title')}</h2>
                        <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                            {t('about.vision.content')}
                        </p>
                    </motion.div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
                    {stats.map((stat, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.1 }}
                            className="glass-panel p-6 text-center"
                        >
                            <div className="text-4xl font-bold text-cyber-primary mb-2">{stat.value}</div>
                            <div className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</div>
                        </motion.div>
                    ))}
                </div>

                {/* Values */}
                <h2 className="text-4xl font-bold text-gray-900 dark:text-white text-center mb-12">{t('about.values')}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {values.map((value, i) => {
                        const Icon = value.icon;
                        return (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="glass-panel p-8 hover:border-cyber-primary/50 transition-all"
                            >
                                <Icon className="w-12 h-12 text-cyber-primary mb-4" />
                                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">{value.title}</h3>
                                <p className="text-gray-700 dark:text-gray-400">{value.desc}</p>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default AboutPage;
