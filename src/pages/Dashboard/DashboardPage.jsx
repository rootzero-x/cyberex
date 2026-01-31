// src/pages/Dashboard/DashboardPage.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Activity, TrendingUp, AlertTriangle, CheckCircle } from 'lucide-react';
import { useI18n } from '../../i18n/I18nProvider';

const DashboardPage = () => {
    const { t } = useI18n();

    const metrics = [
        { icon: CheckCircle, label: t('dashboard.metric1'), value: '100%', color: 'text-green-500' },
        { icon: Activity, label: t('dashboard.metric2'), value: '45ms', color: 'text-cyber-primary' },
        { icon: TrendingUp, label: t('dashboard.metric3'), value: '2.4M', color: 'text-blue-500' },
        { icon: AlertTriangle, label: t('dashboard.metric4'), value: '0', color: 'text-yellow-500' }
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
                            {t('dashboard.title')}
                        </h1>
                        <p className="text-xl text-gray-600 dark:text-gray-400">
                            {t('dashboard.subtitle')}
                        </p>
                    </motion.div>
                </div>
            </div>

            {/* Metrics Grid */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {metrics.map((metric, i) => {
                        const Icon = metric.icon;
                        return (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="glass-panel p-6"
                            >
                                <div className="flex items-center justify-between mb-4">
                                    <Icon className={`w-8 h-8 ${metric.color}`} />
                                    <span className={`text-2xl font-bold ${metric.color}`}>{metric.value}</span>
                                </div>
                                <div className="text-sm text-gray-600 dark:text-gray-400">{metric.label}</div>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Info Section */}
                <div className="mt-12 glass-panel p-8">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{t('dashboard.overview')}</h2>
                    <p className="text-gray-600 dark:text-gray-400">
                        {t('dashboard.description')}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default DashboardPage;
