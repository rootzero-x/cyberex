// src/components/HeroSection.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nProvider';
import HeroNetworkCanvas from './hero/HeroNetworkCanvas';

const HeroSection = () => {
    const { t } = useI18n();

    return (
        <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
            {/* 3D Network Canvas Animation */}
            <HeroNetworkCanvas />

            {/* Animated Background */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-white/90 dark:bg-cyber-black/90 z-10" />
                <div className="absolute inset-0 bg-cyber-grid bg-[length:50px_50px] opacity-20 animate-[pulse_4s_ease-in-out_infinite]" />

                {/* Animated Orbs */}
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.3, 0.5, 0.3],
                        rotate: [0, 90, 0]
                    }}
                    transition={{ duration: 10, repeat: Infinity }}
                    className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyber-primary/20 rounded-full blur-[100px]"
                />
                <motion.div
                    animate={{
                        scale: [1, 1.5, 1],
                        opacity: [0.2, 0.4, 0.2],
                        rotate: [0, -90, 0]
                    }}
                    transition={{ duration: 15, repeat: Infinity, delay: 2 }}
                    className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-cyber-secondary/20 rounded-full blur-[120px]"
                />
            </div>

            <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="inline-flex items-center space-x-2 bg-gray-100 dark:bg-white/5 backdrop-blur-sm border border-gray-300 dark:border-white/10 px-4 py-2 rounded-full mb-8"
                >
                    <span className="w-2 h-2 rounded-full bg-cyber-green animate-pulse" />
                    <span className="text-sm text-gray-700 dark:text-gray-300 uppercase tracking-widest font-medium">System Secure • Threat Level: Low</span>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-5xl md:text-7xl font-display font-bold text-gray-900 dark:text-white leading-tight mb-8"
                >
                    {t('home.hero.title')} <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-primary to-cyber-secondary">{t('home.hero.titleHighlight')}</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="max-w-3xl mx-auto text-xl text-gray-600 dark:text-gray-400 mb-12 leading-relaxed"
                >
                    {t('home.hero.subtitle')}
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6"
                >
                    <Link to="/platform" className="cyber-button w-full sm:w-auto group inline-flex items-center justify-center">
                        <span className="relative z-10 flex items-center justify-center space-x-2">
                            <span>{t('home.hero.cta')}</span>
                            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </span>
                    </Link>

                    <Link to="/security" className="cyber-button-outline w-full sm:w-auto group inline-flex items-center justify-center">
                        <span className="flex items-center justify-center space-x-2">
                            <ShieldCheck className="w-5 h-5" />
                            <span>{t('home.hero.learnMore')}</span>
                        </span>
                    </Link>
                </motion.div>
            </div>
        </section>
    );
};

export default HeroSection;
