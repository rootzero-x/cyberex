// src/pages/Academy/AcademyPage.jsx
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, BookOpen, Award, ArrowLeft } from 'lucide-react';
import { useI18n } from '../../i18n/I18nProvider';
import { coursesData } from './data/coursesData';
import CourseCard from '../../components/academy/CourseCard';
import CourseDetail from '../../components/academy/CourseDetail';
import LessonModal from '../../components/academy/LessonModal';
import CertificateModal from './components/CertificateModal';
import AchievementsPanel from '../../components/academy/AchievementsPanel';

const AcademyPage = () => {
    const { t } = useI18n();
    const [view, setView] = useState('list'); // 'list' | 'detail'
    const [selectedCourse, setSelectedCourse] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterDifficulty, setFilterDifficulty] = useState('all');
    const [selectedModule, setSelectedModule] = useState(null);
    const [showCertificate, setShowCertificate] = useState(false);

    // Progress state from localStorage
    const [progress, setProgress] = useState(() => {
        const saved = localStorage.getItem('cyberex_academy_progress');
        return saved ? JSON.parse(saved) : {};
    });

    const [earnedBadges, setEarnedBadges] = useState([]);

    useEffect(() => {
        localStorage.setItem('cyberex_academy_progress', JSON.stringify(progress));
        // Update badges based on progress
        updateBadges();
    }, [progress]);

    const updateBadges = () => {
        const badges = ['first_login'];
        const allModulesCompleted = Object.values(progress).reduce((acc, p) => acc + (p.completedModules?.length || 0), 0);
        if (allModulesCompleted > 0) badges.push('first_course_start');
        if (allModulesCompleted >= 5) badges.push('five_modules');

        const completedCourses = Object.values(progress).filter(p => p.isCompleted);
        if (completedCourses.length > 0) badges.push('course_complete');

        const hardCourseCompleted = completedCourses.some(p => {
            const course = coursesData.find(c => c.id === p.courseId);
            return course?.difficulty === 'Hard';
        });
        if (hardCourseCompleted) badges.push('hard_course');

        setEarnedBadges(badges);
    };

    const handleCourseSelect = (course) => {
        setSelectedCourse(course);
        setView('detail');
    };

    const handleBackToList = () => {
        setView('list');
        setSelectedCourse(null);
    };

    const handleModuleClick = (module) => {
        setSelectedModule(module);
    };

    const handleModuleComplete = (moduleId) => {
        if (!selectedCourse) return;

        const courseProgress = progress[selectedCourse.id] || { completedModules: [], isCompleted: false };

        if (!courseProgress.completedModules.includes(moduleId)) {
            const updatedCompleted = [...courseProgress.completedModules, moduleId];
            const isFullyCompleted = updatedCompleted.length === selectedCourse.modules.length;

            setProgress({
                ...progress,
                [selectedCourse.id]: {
                    ...courseProgress,
                    completedModules: updatedCompleted,
                    isCompleted: isFullyCompleted
                }
            });

            if (isFullyCompleted) {
                setShowCertificate(true);
            }
        }
        setSelectedModule(null);
    };

    const filteredCourses = coursesData.filter(course => {
        const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            course.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
            course.tags?.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));

        const matchesDifficulty = filterDifficulty === 'all' || course.difficulty === filterDifficulty;

        return matchesSearch && matchesDifficulty;
    });

    const currentProgress = selectedCourse ? (progress[selectedCourse.id] || { completedModules: [], isCompleted: false }) : null;

    return (
        <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-50 dark:from-cyber-black dark:via-cyber-dark dark:to-cyber-black">
            {/* Hero Section */}
            <div className="relative overflow-hidden border-b border-gray-200 dark:border-white/5 bg-gradient-to-r from-gray-100 via-gray-50 to-gray-100 dark:from-cyber-black dark:via-cyan-950/10 dark:to-cyber-black">
                <div className="absolute inset-0 bg-cyber-grid opacity-10" />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 relative">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center"
                    >
                        <BookOpen className="w-16 h-16 md:w-20 md:h-20 mx-auto mb-6 text-cyber-primary" />
                        <h1 className="text-4xl md:text-6xl font-display font-bold mb-4 tracking-tight">
                            <span className="text-gray-900 dark:text-white">{t('academy.title')}</span>
                        </h1>
                        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                            {t('academy.subtitle')}
                        </p>
                    </motion.div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {view === 'list' ? (
                    <>
                        {/* Search & Filters */}
                        <div className="mb-12 grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="relative">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
                                <input
                                    type="text"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    placeholder={t('academy.searchPlaceholder')}
                                    className="w-full pl-12 pr-4 py-4 bg-white dark:bg-white/5 border border-gray-300 dark:border-white/10 rounded-lg text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:border-cyber-primary transition-colors"
                                />
                            </div>
                        </div>

                        {/* Achievements */}
                        <AchievementsPanel earnedBadges={earnedBadges} />

                        {/* Course Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
                            {filteredCourses.length > 0 ? (
                                filteredCourses.map((course) => {
                                    const courseProgress = progress[course.id] || { completedModules: [], isCompleted: false };
                                    return (
                                        <CourseCard
                                            key={course.id}
                                            course={course}
                                            progress={courseProgress}
                                            onSelect={() => handleCourseSelect(course)}
                                        />
                                    );
                                })
                            ) : (
                                <div className="col-span-full text-center py-20">
                                    <p className="text-gray-500 text-lg mb-4">{t('academy.noResults')}</p>
                                    <button
                                        onClick={() => { setSearchTerm(''); setFilterDifficulty('all'); }}
                                        className="text-cyber-primary hover:underline"
                                    >
                                        {t('academy.clearFilters')}
                                    </button>
                                </div>
                            )}
                        </div>
                    </>
                ) : (
                    <CourseDetail
                        course={selectedCourse}
                        progress={currentProgress}
                        onBack={handleBackToList}
                        onModuleClick={handleModuleClick}
                        onResetProgress={() => {
                            const newProgress = { ...progress };
                            delete newProgress[selectedCourse.id];
                            setProgress(newProgress);
                        }}
                    />
                )}
            </div>

            {/* Lesson Modal */}
            {selectedModule && (
                <LessonModal
                    isOpen={!!selectedModule}
                    onClose={() => setSelectedModule(null)}
                    module={selectedModule}
                    onComplete={() => handleModuleComplete(selectedModule.id)}
                    isCompleted={currentProgress?.completedModules.includes(selectedModule.id)}
                    canGoNext={true}
                    onNext={() => {
                        const currentIndex = selectedCourse.modules.findIndex(m => m.id === selectedModule.id);
                        if (currentIndex < selectedCourse.modules.length - 1) {
                            setSelectedModule(selectedCourse.modules[currentIndex + 1]);
                        } else {
                            setSelectedModule(null);
                        }
                    }}
                />
            )}

            {/* Certificate Modal */}
            {showCertificate && selectedCourse && (
                <CertificateModal
                    isOpen={showCertificate}
                    onClose={() => setShowCertificate(false)}
                    userName="Operative"
                    courseName={selectedCourse.title}
                    date={new Date().toLocaleDateString()}
                />
            )}
        </div>
    );
};

export default AcademyPage;
