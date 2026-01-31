// src/pages/Academy/components/ModuleModal.jsx
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, Lock } from 'lucide-react';

const ModuleModal = ({ isOpen, onClose, module, onComplete, isCompleted }) => {
    if (!isOpen || !module) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
                <motion.div
                    initial={{ scale: 0.95, opacity: 0, y: 20 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.95, opacity: 0, y: 20 }}
                    className="bg-cyber-black border border-white/10 rounded-xl w-full max-w-3xl overflow-hidden flex flex-col max-h-[90vh] shadow-[0_0_50px_rgba(0,0,0,0.5)]"
                >
                    {/* Header */}
                    <div className="flex items-center justify-between p-6 border-b border-white/10 bg-white/5">
                        <div>
                            <span className="text-xs text-cyber-primary font-mono uppercase tracking-wider">Module Interface</span>
                            <h3 className="text-2xl font-bold font-display text-white mt-1">{module.title}</h3>
                        </div>
                        <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors text-gray-400 hover:text-white">
                            <X size={24} />
                        </button>
                    </div>

                    {/* Content */}
                    <div className="p-8 overflow-y-auto flex-1 prose prose-invert prose-lg max-w-none">
                        <div dangerouslySetInnerHTML={{ __html: module.content }} />
                    </div>

                    {/* Footer */}
                    <div className="p-6 border-t border-white/10 bg-black/40 flex justify-between items-center">
                        <div className="text-sm text-gray-500">
                            Estimated Time: <span className="text-white">{module.estimatedTime}</span>
                        </div>
                        <button
                            onClick={() => {
                                onComplete();
                                onClose();
                            }}
                            className={`px-8 py-3 rounded font-bold uppercase tracking-wider flex items-center space-x-2 transition-all duration-300 ${isCompleted
                                    ? 'bg-green-500/10 text-green-500 hover:bg-green-500/20'
                                    : 'bg-cyber-primary text-black hover:shadow-neon-blue'
                                }`}
                        >
                            {isCompleted ? (
                                <>
                                    <CheckCircle size={20} />
                                    <span>Completed</span>
                                </>
                            ) : (
                                <span>Mark Complete</span>
                            )}
                        </button>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
};

export default ModuleModal;
