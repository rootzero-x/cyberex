import React from 'react';
import { motion } from 'framer-motion';
import { Lock, UserCheck, EyeOff, FileKey, Server, Shield } from 'lucide-react';

const principles = [
    {
        icon: <UserCheck />,
        title: 'Zero Trust Architecture',
        desc: 'Never trust, always verify. Every access request is fully authenticated, authorized, and encrypted before granting access.'
    },
    {
        icon: <EyeOff />,
        title: 'Privacy by Design',
        desc: 'Data privacy is embedded into every layer of our architecture, ensuring compliance with global regulations like GDPR and CCPA.'
    },
    {
        icon: <FileKey />,
        title: 'End-to-End Encryption',
        desc: 'Military-grade encryption for data at rest and in transit, ensuring your information remains unreadable to unauthorized entities.'
    }
];

const SecurityPrinciples = () => {
    return (
        <section className="py-24 bg-white dark:bg-black text-gray-900 dark:text-white relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <motion.h2
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="text-4xl font-display font-bold mb-6 text-gray-900 dark:text-white"
                        >
                            BUILT ON <span className="text-cyber-green">UNBREAKABLE</span> PRINCIPLES
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-gray-600 dark:text-gray-400 text-lg mb-8 leading-relaxed"
                        >
                            Our security philosophy is rooted in the assumption that no perimeter is safe. We build defense mechanisms that protect your assets from the inside out.
                        </motion.p>

                        <div className="space-y-8">
                            {principles.map((item, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.2 }}
                                    className="flex gap-4"
                                >
                                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-cyber-green/10 flex items-center justify-center text-cyber-green border border-cyber-green/20">
                                        {React.cloneElement(item.icon, { size: 20 })}
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">{item.title}</h3>
                                        <p className="text-gray-600 dark:text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    <div className="relative">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 dark:from-cyber-gray dark:to-black border border-gray-300 dark:border-white/5 rounded-2xl p-8 relative overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-cyber-grid opacity-10" />
                            <div className="absolute center inset-0 flex items-center justify-center">
                                <motion.div
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                                    className="w-64 h-64 border-2 border-dashed border-cyber-green/20 rounded-full"
                                />
                            </div>
                            <div className="absolute center inset-0 flex items-center justify-center">
                                <motion.div
                                    animate={{ rotate: -360 }}
                                    transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                                    className="w-48 h-48 border border-cyber-primary/20 rounded-full"
                                />
                            </div>
                            <div className="absolute inset-0 flex items-center justify-center z-10">
                                <Shield size={64} className="text-gray-700 dark:text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]" />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SecurityPrinciples;
