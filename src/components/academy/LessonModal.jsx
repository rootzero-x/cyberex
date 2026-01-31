// src/components/academy/LessonModal.jsx
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, CheckSquare, BrainCircuit, Terminal, CheckCircle, ChevronRight, AlertTriangle } from 'lucide-react';
import Modal from '../ui/Modal';
import { useI18n } from '../../i18n/I18nProvider';

const TabButton = ({ active, onClick, icon: Icon, label }) => (
    <button
        onClick={onClick}
        className={`flex items-center space-x-2 px-4 py-3 border-b-2 transition-colors ${active
            ? 'border-cyber-primary text-cyber-primary'
            : 'border-transparent text-gray-600 dark:text-gray-500 hover:text-gray-900 dark:hover:text-white'
            }`}
    >
        <Icon size={18} />
        <span className="font-bold uppercase text-sm tracking-wider">{label}</span>
    </button>
);

const LessonModal = ({ isOpen, onClose, module, onComplete, isCompleted, canGoNext, onNext }) => {
    const { t } = useI18n();
    const [activeTab, setActiveTab] = useState('lesson');
    const [checklist, setChecklist] = useState([]);
    const [quizAnswers, setQuizAnswers] = useState({});
    const [quizSubmitted, setQuizSubmitted] = useState(false);
    const [quizPassed, setQuizPassed] = useState(false);

    useEffect(() => {
        if (module) {
            setActiveTab('lesson');
            setChecklist([]);
            setQuizAnswers({});
            setQuizSubmitted(false);
            setQuizPassed(false);
        }
    }, [module]);

    if (!module) return null;

    const { content } = module;
    const checklistDone = checklist.length === content.checklist.length;
    const isReadyToComplete = checklistDone && quizPassed;

    const handleQuizSubmit = () => {
        setQuizSubmitted(true);
        let correctCount = 0;
        content.quiz?.forEach((q, i) => {
            if (quizAnswers[i] === q.answer) correctCount++;
        });
        const scorePercent = (correctCount / content.quiz.length) * 100;
        const passed = scorePercent >= 70;
        setQuizPassed(passed);
    };

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title={module.title}
            maxWidth="max-w-4xl"
        >
            <div className="flex border-b border-gray-200 dark:border-white/10 mb-6 overflow-x-auto">
                <TabButton active={activeTab === 'lesson'} onClick={() => setActiveTab('lesson')} icon={BookOpen} label={t('lesson.tabs.lesson')} />
                <TabButton active={activeTab === 'checklist'} onClick={() => setActiveTab('checklist')} icon={CheckSquare} label={t('lesson.tabs.checklist')} />
                <TabButton active={activeTab === 'quiz'} onClick={() => setActiveTab('quiz')} icon={BrainCircuit} label={t('lesson.tabs.quiz')} />
                <TabButton active={activeTab === 'lab'} onClick={() => setActiveTab('lab')} icon={Terminal} label={t('lesson.tabs.lab')} />
            </div>

            <div className="min-h-[400px]">
                <AnimatePresence mode="wait">
                    {activeTab === 'lesson' && (
                        <motion.div
                            key="lesson"
                            initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }}
                            className="space-y-8"
                        >
                            <div className="prose prose-invert max-w-none">
                                <h3 className="text-cyber-green">{t('lesson.summary')}</h3>
                                <p>{content.summary}</p>

                                <h4>{t('lesson.keyConcepts')}</h4>
                                <ul>
                                    {content.keyConcepts?.map((c, i) => <li key={i}>{c}</li>)}
                                </ul>

                                <h4>{t('lesson.steps')}</h4>
                                <ol>
                                    {content.steps?.map((s, i) => <li key={i}>{s}</li>)}
                                </ol>

                                <h4>{t('lesson.commonMistakes')}</h4>
                                <ul className="text-red-400">
                                    {content.commonMistakes?.map((m, i) => <li key={i}>{m}</li>)}
                                </ul>
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'checklist' && (
                        <motion.div
                            key="checklist"
                            initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }}
                        >
                            <h4 className="text-lg font-bold mb-4">{t('lesson.verificationChecklist')}</h4>
                            <div className="space-y-3">
                                {content.checklist?.map((item, i) => (
                                    <label key={i} className="flex items-center space-x-3 p-4 bg-gray-100 dark:bg-white/5 rounded-lg cursor-pointer hover:bg-gray-200 dark:hover:bg-white/10 transition-colors">
                                        <input
                                            type="checkbox"
                                            checked={checklist.includes(i)}
                                            onChange={(e) => {
                                                if (e.target.checked) setChecklist([...checklist, i]);
                                                else setChecklist(checklist.filter(c => c !== i));
                                            }}
                                            className="w-5 h-5 accent-cyber-primary rounded bg-white dark:bg-black border border-gray-300 dark:border-white/20"
                                        />
                                        <span className={checklist.includes(i) ? "text-gray-500 line-through" : "text-gray-900 dark:text-white"}>{item}</span>
                                    </label>
                                ))}
                            </div>
                            {checklistDone && (
                                <div className="mt-6 p-4 bg-green-500/10 border border-green-500/30 rounded-lg text-green-400 text-sm flex items-center gap-2">
                                    <CheckCircle size={16} /> {t('lesson.checklistDone')} {t('academy.completed').toLowerCase()}!
                                </div>
                            )}
                        </motion.div>
                    )}

                    {activeTab === 'quiz' && (
                        <motion.div
                            key="quiz"
                            initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }}
                        >
                            <h4 className="text-lg font-bold mb-6">{t('lesson.knowledgeCheck')}</h4>
                            <div className="space-y-8">
                                {content.quiz?.map((q, i) => {
                                    const userAnswer = quizAnswers[i];
                                    const isCorrect = userAnswer === q.answer;

                                    return (
                                        <div key={i} className="bg-gray-100 dark:bg-white/5 p-6 rounded-lg">
                                            <p className="font-bold mb-4 text-gray-900 dark:text-white">{i + 1}. {q.question}</p>
                                            <div className="space-y-2">
                                                {q.options.map((opt, optIndex) => (
                                                    <button
                                                        key={optIndex}
                                                        disabled={quizSubmitted}
                                                        onClick={() => setQuizAnswers({ ...quizAnswers, [i]: optIndex })}
                                                        className={`w-full text-left p-3 rounded transition-colors ${quizSubmitted
                                                            ? (optIndex === q.answer
                                                                ? 'bg-green-500/20 border border-green-500 text-green-400'
                                                                : (userAnswer === optIndex ? 'bg-red-500/20 border border-red-500 text-red-400' : 'bg-gray-100 dark:bg-black/20 text-gray-600 dark:text-gray-500'))
                                                            : (userAnswer === optIndex ? 'bg-cyber-primary text-black font-bold' : 'bg-gray-100 dark:bg-black/20 hover:bg-gray-200 dark:hover:bg-white/10')
                                                            }`}
                                                    >
                                                        {opt}
                                                    </button>
                                                ))}
                                            </div>
                                            {quizSubmitted && (
                                                <div className={`mt-4 text-sm p-3 rounded ${isCorrect ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'}`}>
                                                    <span className="font-bold">{isCorrect ? t('lesson.correct') : t('lesson.incorrect')}</span> {q.explanation}
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                            {!quizSubmitted && Object.keys(quizAnswers).length === content.quiz?.length && (
                                <button
                                    onClick={handleQuizSubmit}
                                    className="mt-8 w-full py-3 bg-cyber-primary text-black font-bold uppercase tracking-wider rounded hover:shadow-neon-blue transition-all"
                                >
                                    {t('lesson.submitAnswers')}
                                </button>
                            )}
                            {quizSubmitted && (
                                <div className={`mt-6 p-4 rounded-lg border ${quizPassed
                                    ? 'bg-green-500/10 border-green-500/30 text-green-400'
                                    : 'bg-red-500/10 border-red-500/30 text-red-400'
                                    }`}>
                                    <p className="font-bold flex items-center gap-2">
                                        {quizPassed ? <CheckCircle size={18} /> : <AlertTriangle size={18} />}
                                        {quizPassed ? t('lesson.quizPassed') : t('lesson.quizFailed')}
                                    </p>
                                    {!quizPassed && (
                                        <p className="text-sm mt-2">{t('lesson.reviewMaterial')}</p>
                                    )}
                                </div>
                            )}
                        </motion.div>
                    )}

                    {activeTab === 'lab' && (
                        <motion.div
                            key="lab"
                            initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }}
                        >
                            <div className="bg-gray-900 dark:bg-black/50 border border-cyber-primary/30 p-6 rounded-xl relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-4 opacity-20">
                                    <Terminal size={64} />
                                </div>
                                <h4 className="text-xl font-display font-bold text-cyber-primary mb-2">{content.labTask?.title}</h4>
                                <p className="text-gray-700 dark:text-gray-300 mb-6">{content.labTask?.description}</p>

                                <div className="bg-black p-4 rounded border border-gray-300 dark:border-white/10 font-mono text-sm text-green-400 mb-6">
                                    <span className="text-gray-500">$ </span>{content.labTask?.task}
                                </div>

                                <div className="text-xs text-gray-500 italic">
                                    Note: Complete the checklist and pass the quiz to finish this module.
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-200 dark:border-white/10 flex justify-between items-center">
                <div className="text-sm text-gray-600 dark:text-gray-500">
                    {isCompleted ? (
                        <span className="text-green-500 flex items-center gap-1">
                            <CheckCircle size={14} /> {t('academy.completed')}
                        </span>
                    ) : (
                        <span>
                            {checklistDone ? '✓ ' + t('lesson.checklistDone') : '○ ' + t('lesson.checklistDone')} | {quizPassed ? '✓ ' + t('lesson.tabs.quiz') : '○ ' + t('lesson.tabs.quiz')}
                        </span>
                    )}
                </div>

                <div className="flex space-x-4">
                    {!isCompleted && (
                        <button
                            onClick={onComplete}
                            disabled={!isReadyToComplete}
                            className={`px-6 py-2 rounded font-bold uppercase border border-transparent transition-all ${isReadyToComplete
                                ? 'bg-cyber-primary text-black hover:shadow-neon-blue'
                                : 'bg-gray-200 dark:bg-white/5 text-gray-500 cursor-not-allowed'
                                }`}
                            title={!isReadyToComplete ? 'Complete checklist and pass quiz to unlock' : ''}
                        >
                            {t('lesson.markComplete')}
                        </button>
                    )}
                    {isCompleted && canGoNext && (
                        <button
                            onClick={onNext}
                            className="px-6 py-2 rounded font-bold uppercase bg-cyber-secondary text-white hover:bg-cyber-secondary/80 flex items-center gap-2"
                        >
                            {t('lesson.nextModule')} <ChevronRight size={16} />
                        </button>
                    )}
                </div>
            </div>
        </Modal>
    );
};

export default LessonModal;
