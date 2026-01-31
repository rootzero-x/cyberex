// src/components/academy/CourseDetail.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, BookOpen, CheckCircle, Lock, RotateCcw } from 'lucide-react';
import { useI18n } from '../../i18n/I18nProvider';

const CourseDetail = ({ course, progress, onBack, onModuleClick, onResetProgress }) => {
    const { t } = useI18n();

    if (!course) return null;

    const completionPercent = (progress.completedModules.length / course.modules.length) * 100;

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex items-center justify-between">
                <button
                    onClick={onBack}
                    className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors group"
                >
                    <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                    <span className="font-medium">{t('academy.backToAcademy')}</span>
                </button>

                {progress.completedModules.length > 0 && (
                    <button
                        onClick={onResetProgress}
                        className="flex items-center gap-2 text-red-400/70 hover:text-red-400 transition-colors text-sm"
                    >
                        <RotateCcw size={16} />
                        <span>{t('academy.resetProgress')}</span>
                    </button>
                )}
            </div>

            {/* Course Info */}
            <div className="glass-panel p-8 md:p-12">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-8">
                    <div className="flex-1">
                        <h1 className="text-4xl md:text-5xl font-display font-bold text-gray-900 dark:text-white mb-4">
                            {course.title}
                        </h1>
                        <p className="text-xl text-gray-600 dark:text-gray-400 mb-6">
                            {course.description}
                        </p>
                        <div className="flex flex-wrap gap-2">
                            {course.tags?.map((tag, i) => (
                                <span key={i} className="px-3 py-1 bg-cyber-primary/10 border border-cyber-primary/30 rounded-full text-cyber-primary text-xs font-bold uppercase tracking-wider">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Progress Panel */}
                    <div className="md:w-72 bg-gray-100 dark:bg-black/30 rounded-xl p-6 border border-gray-300 dark:border-white/10">
                        <h3 className="font-bold text-gray-900 dark:text-white mb-4 uppercase tracking-wider text-sm">{t('academy.completion')}</h3>
                        <div className="space-y-4">
                            <div className="relative">
                                <svg className="w-32 h-32 mx-auto transform -rotate-90">
                                    <circle
                                        cx="64"
                                        cy="64"
                                        r="56"
                                        stroke="currentColor"
                                        strokeWidth="8"
                                        fill="none"
                                        className="text-gray-300 dark:text-white/10"
                                    />
                                    <circle
                                        cx="64"
                                        cy="64"
                                        r="56"
                                        stroke="currentColor"
                                        strokeWidth="8"
                                        fill="none"
                                        strokeDasharray={`${2 * Math.PI * 56}`}
                                        strokeDashoffset={`${2 * Math.PI * 56 * (1 - completionPercent / 100)}`}
                                        className={`${progress.isCompleted ? 'text-green-500' : 'text-cyber-primary'} transition-all duration-500`}
                                        strokeLinecap="round"
                                    />
                                </svg>
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <span className={`text-3xl font-bold ${progress.isCompleted ? 'text-green-500' : 'text-gray-900 dark:text-white'}`}>
                                        {Math.round(completionPercent)}%
                                    </span>
                                </div>
                            </div>
                            <div className="text-center text-sm text-gray-600 dark:text-gray-400">
                                {progress.completedModules.length} / {course.modules.length} {t('academy.modules')}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Key Outcomes */}
                {course.outcomes && (
                    <div className="mt-8">
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">{t('academy.keyOutcomes')}</h3>
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {course.outcomes.map((outcome, i) => (
                                <li key={i} className="flex items-start gap-3 text-gray-700 dark:text-gray-300">
                                    <CheckCircle size={20} className="text-cyber-primary flex-shrink-0 mt-0.5" />
                                    <span>{outcome}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>

            {/* Modules List */}
            <div className="space-y-4">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">{t('academy.courseModules')}</h2>
                {course.modules.map((module, index) => {
                    const isCompleted = progress.completedModules.includes(module.id);
                    const isLocked = index > 0 && !progress.completedModules.includes(course.modules[index - 1].id);

                    return (
                        <motion.div
                            key={module.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                            onClick={() => !isLocked && onModuleClick(module)}
                            className={`glass-panel p-6 flex items-center gap-6 ${isLocked
                                ? 'opacity-50 cursor-not-allowed'
                                : 'cursor-pointer hover:border-cyber-primary/50 hover:bg-white/[0.03] transition-all'
                                }`}
                        >
                            <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center font-bold ${isCompleted
                                ? 'bg-green-500 text-black'
                                : isLocked
                                    ? 'bg-gray-200 dark:bg-white/5 text-gray-600'
                                    : 'bg-cyber-primary/20 text-cyber-primary border-2 border-cyber-primary'
                                }`}>
                                {isCompleted ? <CheckCircle size={24} /> : isLocked ? <Lock size={20} /> : index + 1}
                            </div>

                            <div className="flex-1">
                                <h3 className={`text-lg font-bold mb-1 ${isLocked ? 'text-gray-600' : 'text-gray-900 dark:text-white'}`}>
                                    {module.title}
                                </h3>
                                <p className="text-sm text-gray-600 dark:text-gray-500">
                                    {isLocked ? t('academy.unlockMessage') : module.description}
                                </p>
                            </div>

                            <div className="flex items-center gap-2">
                                {isCompleted && (
                                    <span className="px-3 py-1 bg-green-500/10 border border-green-500/30 text-green-400 text-xs font-bold uppercase tracking-wider rounded-full">
                                        {t('academy.completed')}
                                    </span>
                                )}
                                {isLocked && (
                                    <span className="px-3 py-1 bg-gray-100 dark:bg-white/5 border border-gray-300 dark:border-white/10 text-gray-600 text-xs font-bold uppercase tracking-wider rounded-full">
                                        {t('academy.locked')}
                                    </span>
                                )}
                                {!isCompleted && !isLocked && (
                                    <BookOpen size={20} className="text-cyber-primary" />
                                )}
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
};

export default CourseDetail;
