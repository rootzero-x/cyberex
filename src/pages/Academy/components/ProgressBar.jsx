// src/pages/Academy/components/ProgressBar.jsx
import React from 'react';
import { motion } from 'framer-motion';

const ProgressBar = ({ progress }) => {
    return (
        <div className="h-2 w-full bg-gray-200 dark:bg-black/50 rounded-full overflow-hidden border border-gray-300 dark:border-white/5">
            <motion.div
                className="h-full bg-cyber-primary shadow-[0_0_10px_rgba(0,240,255,0.5)]"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
            />
        </div>
    );
};

export default ProgressBar;
