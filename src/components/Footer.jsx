// src/components/Footer.jsx
import React from 'react';
import { Shield, Twitter, Linkedin, Github } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nProvider';

const Footer = () => {
    const { t } = useI18n();

    return (
        <footer className="bg-gray-100 dark:bg-black border-t border-gray-200 dark:border-white/10 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    <div className="col-span-1 md:col-span-1">
                        <Link to="/" className="flex items-center space-x-2 mb-6 group">
                            <Shield className="w-8 h-8 text-gray-900 dark:text-white group-hover:text-cyber-primary transition-colors" />
                            <span className="font-display font-bold text-xl tracking-wider text-gray-900 dark:text-white">
                                CYBER<span className="text-cyber-green">EX</span>
                                <span className="text-sm text-gray-500">. uz</span>
                            </span>
                        </Link>
                        <p className="text-gray-600 dark:text-gray-500 text-sm mb-6">
                            {t('footer.tagline')}
                        </p>
                        <div className="flex space-x-4">
                            {[Twitter, Linkedin, Github].map((Icon, i) => (
                                <a key={i} href="#" className="text-gray-500 hover:text-cyber-primary dark:hover:text-white transition-colors" aria-label={`Social link ${i + 1}`}>
                                    <Icon size={20} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {[
                        {
                            title: t('footer.platform'),
                            links: [
                                { label: t('footer.capabilities'), path: '/platform' },
                                { label: t('footer.dashboard'), path: '/dashboard' },
                                { label: t('footer.security'), path: '/security' },
                                { label: t('footer.integrations'), path: '/platform' }
                            ]
                        },
                        {
                            title: t('footer.resources'),
                            links: [
                                { label: t('footer.academy'), path: '/academy' },
                                { label: t('footer.about'), path: '/about' },
                                { label: t('footer.contact'), path: '/contact' }
                            ]
                        },
                        {
                            title: t('footer.legal'),
                            links: [
                                { label: t('footer.privacy'), path: '/privacy' },
                                { label: t('footer.terms'), path: '/terms' },
                                { label: t('footer.cookie'), path: '/privacy' },
                                { label: t('footer.compliance'), path: '/security' }
                            ]
                        }
                    ].map((col, i) => (
                        <div key={i}>
                            <h4 className="font-bold text-gray-900 dark:text-white mb-6 uppercase tracking-wider text-sm">{col.title}</h4>
                            <ul className="space-y-4">
                                {col.links.map((link, j) => (
                                    <li key={j}>
                                        <Link to={link.path} className="text-gray-600 dark:text-gray-500 hover:text-cyber-primary text-sm transition-colors">
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="border-t border-gray-200 dark:border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-600 dark:text-gray-600">
                    <p>{t('footer.copyright')}</p>
                    <p className="mt-2 md:mt-0 font-mono">
                        {t('footer.systemStatus')} <span className="text-cyber-green">{t('footer.operational')}</span>
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
