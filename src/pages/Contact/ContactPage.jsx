// src/pages/Contact/ContactPage.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { useI18n } from '../../i18n/I18nProvider';

const ContactPage = () => {
    const { t } = useI18n();
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(t('contact.successMessage'));
        setFormData({ name: '', email: '', message: '' });
    };

    const contactInfo = [
        { icon: Mail, label: t('contact.email'), value: 'security@cyberex.uz' },
        { icon: Phone, label: t('contact.phone'), value: '+998 71 123 45 67' },
        { icon: MapPin, label: t('contact.address'), value: 'Tashkent, Uzbekistan' }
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
                            {t('contact.title')}
                        </h1>
                        <p className="text-xl text-gray-600 dark:text-gray-400">
                            {t('contact.subtitle')}
                        </p>
                    </motion.div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="glass-panel p-8"
                    >
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">{t('contact.formTitle')}</h2>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">{t('contact.name')}</label>
                                <input
                                    type="text"
                                    required
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="w-full px-4 py-3 bg-white dark:bg-black/50 border border-gray-300 dark:border-white/10 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:border-cyber-primary transition-colors"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">{t('contact.emailLabel')}</label>
                                <input
                                    type="email"
                                    required
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    className="w-full px-4 py-3 bg-white dark:bg-black/50 border border-gray-300 dark:border-white/10 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:border-cyber-primary transition-colors"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">{t('contact.message')}</label>
                                <textarea
                                    required
                                    rows={5}
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    className="w-full px-4 py-3 bg-white dark:bg-black/50 border border-gray-300 dark:border-white/10 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:border-cyber-primary transition-colors resize-none"
                                />
                            </div>
                            <button
                                type="submit"
                                className="w-full px-6 py-3 bg-cyber-primary text-black font-bold uppercase tracking-wider rounded-lg hover:shadow-neon-blue transition-all flex items-center justify-center gap-2"
                            >
                                <Send size={18} />
                                {t('contact.send')}
                            </button>
                        </form>
                    </motion.div>

                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="space-y-6"
                    >
                        {contactInfo.map((info, i) => {
                            const Icon = info.icon;
                            return (
                                <div key={i} className="glass-panel p-6 flex items-start gap-4">
                                    <div className="p-3 bg-cyber-primary/10 rounded-lg">
                                        <Icon className="w-6 h-6 text-cyber-primary" />
                                    </div>
                                    <div>
                                        <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">{info.label}</h3>
                                        <p className="text-lg text-gray-900 dark:text-white">{info.value}</p>
                                    </div>
                                </div>
                            );
                        })}
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default ContactPage;
