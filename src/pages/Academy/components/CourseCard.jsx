// src/pages/Academy/components/CourseCard.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Play, CheckCircle, Lock, Trophy } from 'lucide-react';
import ProgressBar from './ProgressBar';

const CourseCard = ({ course, progress, onSelect, isLocked }) => {
    const completedCount = progress?.completedModules?.length || 0;
    const totalModules = course.modules.length;
    const percent = Math.round((completedCount / totalModules) * 100);
    const isCompleted = percent === 100;

    return (
        <motion.div
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`relative group rounded-xl p-6 border transition-all duration-300 overflow-hidden flex flex-col h-full ${isLocked
                    ? 'bg-black/40 border-white/5 opacity-70 cursor-not-allowed'
                    : 'glass-panel hover:border-cyber-primary/50'
                }`}
        >
            {/* Status Badge */}
            <div className="flex justify-between items-start mb-6">
                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${course.level === 'Easy' ? 'bg-green-500/20 text-green-400' :
                        course.level === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' :
                            'bg-red-500/20 text-red-400'
                    }`}>
                    {course.level}
                </span>
                {isCompleted ? (
                    <Trophy className="text-yellow-500 w-6 h-6 animate-pulse" />
                ) : (
                    <span className="text-xs text-gray-500 font-mono">{course.duration}</span>
                )}
            </div>

            <h3 className="text-2xl font-bold font-display mb-3 text-white group-hover:text-cyber-primary transition-colors">
                {course.title}
            </h3>
            <p className="text-gray-400 text-sm mb-6 flex-grow">
                {course.description}
            </p>

            <div className="mt-auto space-y-4">
                <div className="flex justify-between text-xs text-gray-500 font-mono uppercase">
                    <span>Progress</span>
                    <span>{percent}%</span>
                </div>
                <ProgressBar progress={percent} />

                <button
                    onClick={() => !isLocked && onSelect(course)}
                    disabled={isLocked}
                    className={`w-full py-3 rounded font-bold uppercase tracking-wider flex items-center justify-center space-x-2 transition-all duration-300 ${isLocked
                            ? 'bg-white/5 text-gray-500'
                            : isCompleted
                                ? 'bg-green-500 text-black hover:shadow-[0_0_20px_rgba(34,197,94,0.4)]'
                                : 'bg-cyber-primary text-black hover:shadow-neon-blue'
                        }`}
                >
                    {isLocked ? (
                        <>
                            <Lock size={16} />
                            <span>Locked</span>
                        </>
                    ) : isCompleted ? (
                        <>
                            <CheckCircle size={18} />
                            <span>Review Course</span>
                        </>
                    ) : (
                        <>
                            <Play size={18} />
                            <span>Continue Protocol</span>
                        </>
                    )}
                </button>
            </div>
        </motion.div>
    );
};

export default CourseCard;
