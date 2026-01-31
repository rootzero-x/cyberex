// src/components/academy/AchievementsPanel.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Award, Shield, Star, Zap, Lock, BookOpen } from 'lucide-react';
import { useI18n } from '../../i18n/I18nProvider';

const AchievementsPanel = ({ earnedBadges = [] }) => {
    const { t } = useI18n();

    const badges = [
        { id: 'first_login', title: t('achievement.initiate'), icon: Shield, desc: t('achievement.initiate.desc') },
        { id: 'first_course_start', title: t('achievement.recruit'), icon: Zap, desc: t('achievement.recruit.desc') },
        { id: 'five_modules', title: t('achievement.scholar'), icon: BookOpen, desc: t('achievement.scholar.desc') },
        { id: 'course_complete', title: t('achievement.graduate'), icon: Award, desc: t('achievement.graduate.desc') },
        { id: 'hard_course', title: t('achievement.elite'), icon: Star, desc: t('achievement.elite.desc') }
    ];

    return (
        <div className="glass-panel p-6">
            <h3 className="text-xl font-bold font-display mb-6 flex items-center gap-2 text-gray-900 dark:text-white">
                <Award className="text-cyber-secondary" /> {t('achievement.title')}
            </h3>

            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {badges.map((badge, i) => {
                    const isUnlocked = earnedBadges.includes(badge.id);
                    const Icon = badge.icon;

                    return (
                        <div
                            key={i}
                            className={`p-4 rounded-lg border text-center relative group ${isUnlocked
                                ? 'bg-cyber-primary/10 border-cyber-primary/50'
                                : 'bg-gray-100 dark:bg-black/40 border-gray-300 dark:border-white/5 opacity-50 grayscale'
                                }`}
                        >
                            <div className={`mx-auto w-12 h-12 rounded-full flex items-center justify-center mb-3 ${isUnlocked ? 'bg-cyber-primary text-black shadow-neon-blue' : 'bg-gray-300 dark:bg-gray-800 text-gray-500'
                                }`}>
                                {isUnlocked ? <Icon size={24} /> : <Lock size={24} />}
                            </div>
                            <h4 className={`font-bold text-sm ${isUnlocked ? 'text-gray-900 dark:text-white' : 'text-gray-500'}`}>{badge.title}</h4>

                            {/* Tooltip */}
                            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2 bg-gray-800 dark:bg-black border border-gray-300 dark:border-white/20 rounded text-xs text-gray-200 dark:text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                                {badge.desc}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default AchievementsPanel;
