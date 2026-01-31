// src/components/Navbar.jsx
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Menu, X, ChevronRight } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useI18n } from '../i18n/I18nProvider';
import ThemeToggle from './ui/ThemeToggle';
import LanguageSwitcher from './ui/LanguageSwitcher';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();
    const { t } = useI18n();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile menu on route change
    useEffect(() => {
        setIsMobileMenuOpen(false);
    }, [location]);

    const navLinks = [
        { name: t('nav.platform'), path: '/platform' },
        { name: t('nav.security'), path: '/security' },
        { name: t('nav.dashboard'), path: '/dashboard' },
        { name: t('nav.academy'), path: '/academy' }
    ];

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
                    ? 'bg-white/80 dark:bg-cyber-black/80 backdrop-blur-lg border-b border-gray-200 dark:border-white/5'
                    : 'bg-transparent'
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    <Link to="/" className="flex items-center space-x-2 group">
                        <Shield className="w-8 h-8 text-cyber-primary group-hover:rotate-12 transition-transform duration-300" />
                        <span className="font-display font-bold text-xl tracking-wider text-gray-900 dark:text-white">
                            CYBER<span className="text-cyber-primary">EX</span>
                            <span className="text-sm text-gray-500 dark:text-gray-500 ml-1">.uz</span>
                        </span>
                    </Link>

                    <div className="hidden lg:flex items-center space-x-6">
                        {navLinks.map((item) => (
                            <NavLink
                                key={item.name}
                                to={item.path}
                                className={({ isActive }) =>
                                    `text-sm font-medium transition-colors ${isActive
                                        ? 'text-cyber-primary'
                                        : 'text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white'
                                    }`
                                }
                            >
                                {item.name}
                            </NavLink>
                        ))}

                        <div className="flex items-center gap-3 ml-4 pl-4 border-l border-gray-200 dark:border-white/10">
                            <LanguageSwitcher />
                            <ThemeToggle />
                            <Link
                                to="/contact"
                                className="px-6 py-2 border border-cyber-primary/30 text-cyber-primary text-sm font-bold uppercase tracking-wider hover:bg-cyber-primary hover:text-cyber-black transition-all duration-300 rounded"
                            >
                                {t('nav.accessPortal')}
                            </Link>
                        </div>
                    </div>

                    <div className="lg:hidden flex items-center gap-3">
                        <ThemeToggle />
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="text-gray-900 dark:text-white hover:text-cyber-primary"
                            aria-label="Toggle mobile menu"
                        >
                            {isMobileMenuOpen ? <X /> : <Menu />}
                        </button>
                    </div>
                </div>
            </div>

            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="lg:hidden bg-white/95 dark:bg-cyber-black/95 backdrop-blur-xl border-b border-gray-200 dark:border-white/10 overflow-hidden"
                    >
                        <div className="px-4 pt-2 pb-8 space-y-4">
                            {navLinks.map((item) => (
                                <NavLink
                                    key={item.name}
                                    to={item.path}
                                    className={({ isActive }) =>
                                        `block text-lg font-medium hover:text-cyber-primary ${isActive
                                            ? 'text-cyber-primary'
                                            : 'text-gray-700 dark:text-gray-300'
                                        }`
                                    }
                                >
                                    <div className="flex items-center justify-between">
                                        {item.name}
                                        <ChevronRight className="w-4 h-4 opacity-50" />
                                    </div>
                                </NavLink>
                            ))}
                            <div className="pt-4 space-y-3">
                                <LanguageSwitcher />
                                <Link
                                    to="/contact"
                                    className="block w-full text-center px-6 py-3 bg-cyber-primary text-cyber-black font-bold uppercase tracking-wider rounded"
                                >
                                    {t('nav.accessPortal')}
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
};

export default Navbar;
