// src/components/academy/CourseCard.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Clock, Signal } from 'lucide-react';
import { useI18n } from '../../i18n/I18nProvider';

const CourseCard = ({ course, progress, onSelect }) => {
    const { t } = useI18n();
    const completionPercent = (progress.completedModules.length / course.modules.length) * 100;
    const isCompleted = progress.isCompleted;

    const difficultyColors = {
        Easy: 'text-green-400 bg-green-500/10 border-green-500/30',
        Medium: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/30',
        Hard: 'text-red-400 bg-red-500/10 border-red-500/30'
    };

    return (
        <motion.div
            whileHover={{ scale: 1.02 }}
            onClick={onSelect}
            className="relative group cursor-pointer bg-gradient-to-br from-white/90 to-white/80 dark:from-white/5 dark:to-white/[0.02] backdrop-blur-sm border border-gray-300 dark:border-white/10 rounded-xl p-6 overflow-hidden hover:border-cyber-primary/50 transition-all duration-300"
        >
            {/* Glassmorphism background */}
            <div className="absolute inset-0 bg-gradient-to-br from-cyber-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

            {/* Completion badge */}
            {isCompleted && (
                <div className="absolute top-4 right-4 z-10">
                    <div className="bg-cyber-primary text-black rounded-full p-2">
                        <Trophy size={20} />
                    </div>
                </div>
            )}

            <div className="relative z-10">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                    <div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-cyber-primary transition-colors">
                            {course.title}
                        </h3>
                        <span className={`text-xs px-3 py-1 rounded-full border font-bold uppercase tracking-wider ${difficultyColors[course.difficulty]}`}>
                            {course.difficulty}
                        </span>
                    </div>
                </div>

                <p className="text-gray-600 dark:text-gray-400 text-sm mb-6 line-clamp-2">
                    {course.description}
                </p>

                {/* Meta info */}
                <div className="flex items-center gap-4 text-xs text-gray-500 mb-4">
                    <div className="flex items-center gap-1">
                        <Clock size={14} />
                        <span>{course.duration}</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <Signal size={14} />
                        <span>{course.modules.length} {t('academy.modules')}</span>
                    </div>
                </div>

                {/* Progress bar */}
                <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                        <span className="text-gray-500">{t('academy.progress')}</span>
                        <span className={completionPercent === 100 ? 'text-green-400 font-bold' : 'text-gray-400'}>
                            {Math.round(completionPercent)}%
                        </span>
                    </div>
                    <div className="h-2 bg-gray-200 dark:bg-black/50 rounded-full overflow-hidden">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${completionPercent}%` }}
                            transition={{ duration: 0.5 }}
                            className={`h-full rounded-full ${isCompleted ? 'bg-green-500' : 'bg-gradient-to-r from-cyber-primary to-cyber-secondary'}`}
                        />
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default CourseCard;
