import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Lock, Globe, Cpu, Zap, Eye } from 'lucide-react';

const features = [
    {
        icon: <Cpu />,
        title: 'AI Threat Detection',
        description: 'Neural networks analyze traffic patterns in real-time to identify zero-day vulnerabilities before they exploit your systems.'
    },
    {
        icon: <Globe />,
        title: 'Global Network Shield',
        description: 'Distributed edge protection across 50 data centers ensuring low-latency security for international operations.'
    },
    {
        icon: <Lock />,
        title: 'Quantum Encryption',
        description: 'Future-proof data protection utilizing post-quantum cryptography standards for maximum confidentiality.'
    },
    {
        icon: <Eye />,
        title: '24/7 Deep Oversight',
        description: 'Continuous monitoring by our automated sentinels and human security experts for unparalleled vigilance.'
    },
    {
        icon: <Zap />,
        title: 'Instant Mitigation',
        description: 'Automated response protocols neutralize detected threats within milliseconds of identification.'
    },
    {
        icon: <Shield />,
        title: 'Compliance Automation',
        description: 'Real-time auditing and reporting to ensure complete adherence to SOC2, GDPR, and ISO standards.'
    }
];

const FeaturesSection = () => {
    return (
        <section id="features" className="py-24 relative overflow-hidden bg-white dark:bg-transparent">
            {/* Background Decorative */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-cyber-primary/5 blur-[100px] -z-10" />
            <div className="absolute bottom-0 left-0 w-1/3 h-full bg-cyber-secondary/5 blur-[100px] -z-10" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-display font-bold mb-4 text-gray-900 dark:text-white"
                    >
                        ARMORED <span className="text-cyber-primary">INTELLIGENCE</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto"
                    >
                        Deploying military-grade defensive capabilities to your digital infrastructure.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="glass-panel p-8 group hover:bg-white dark:hover:bg-white/10 transition-colors duration-500 relative overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-cyber-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                            <div className="relative z-10">
                                <div className="w-12 h-12 bg-gray-100 dark:bg-white/5 rounded-lg flex items-center justify-center text-cyber-primary mb-6 group-hover:scale-110 transition-transform duration-300 border border-gray-200 dark:border-white/10">
                                    {React.cloneElement(feature.icon, { size: 24 })}
                                </div>

                                <h3 className="text-xl font-bold mb-3 font-display text-gray-900 dark:text-white group-hover:text-cyber-primary transition-colors">
                                    {feature.title}
                                </h3>

                                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed group-hover:text-gray-700 dark:group-hover:text-gray-300 transition-colors">
                                    {feature.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeaturesSection;
