import React from 'react';
import { motion } from 'framer-motion';

const stats = [
    { label: 'Threats Blocked', value: '10M+', color: 'text-cyber-primary' },
    { label: 'Uptime Guaranteed', value: '99.99%', color: 'text-cyber-green' },
    { label: 'Enterprise Partners', value: '500+', color: 'text-purple-400' },
    { label: 'Global Servers', value: '50+', color: 'text-blue-400' },
];

const TrustSection = () => {
    return (
        <section className="py-24 bg-gray-50 dark:bg-cyber-black relative border-y border-gray-200 dark:border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="text-center p-6 bg-white dark:bg-white/5 rounded-2xl border border-gray-200 dark:border-white/5 backdrop-blur-sm"
                        >
                            <div className={`text-4xl md:text-5xl font-display font-bold mb-2 ${stat.color}`}>
                                {stat.value}
                            </div>
                            <div className="text-gray-600 dark:text-gray-400 text-sm uppercase tracking-wider font-medium">
                                {stat.label}
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="text-center">
                    <p className="text-gray-500 dark:text-gray-500 text-sm uppercase tracking-widest mb-8">Trusted by Global Defense Leaders</p>
                    <div className="flex flex-wrap justify-center gap-12 opacity-50 grayscale">
                        {/* Placeholder Logos suitable for "fake" generic companies */}
                        {['NEXUS CORP', 'AERO DEFENSE', 'GLOBAL SECURE', 'TITAN SYSTEMS', 'QUANTUM AI'].map((partner, i) => (
                            <div key={i} className="text-xl font-display font-bold text-gray-400">
                                {partner}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TrustSection;
