import React from 'react';
import { motion } from 'framer-motion';
import { Activity, ShieldAlert, Wifi, Database, Terminal, Globe, Lock } from 'lucide-react';

const DashboardPreview = () => {
    return (
        <section className="py-24 bg-gray-100 dark:bg-cyber-dark relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-16 text-center">
                    <h2 className="text-3xl md:text-4xl font-display font-bold mb-4 text-gray-900 dark:text-white">LIVE THREAT INTELLIGENCE</h2>
                    <p className="text-gray-600 dark:text-gray-400">Real-time supervision of your entire digital ecosystem.</p>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 50, scale: 0.95 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="rounded-xl bg-white dark:bg-cyber-gray border border-gray-300 dark:border-white/10 p-2 shadow-2xl relative"
                >
                    {/* Window Controls */}
                    <div className="h-8 bg-gray-200 dark:bg-black/40 rounded-t-lg flex items-center px-4 space-x-2 border-b border-gray-300 dark:border-white/5">
                        <div className="w-3 h-3 rounded-full bg-red-500/50" />
                        <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                        <div className="w-3 h-3 rounded-full bg-green-500/50" />
                        <div className="ml-4 text-xs text-gray-500 font-mono">cybernexus_admin_console_v2.4.exe</div>
                    </div>

                    {/* Dashboard Content */}
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 p-4 font-mono text-sm bg-gray-50 dark:bg-black/80 rounded-b-lg h-[600px] overflow-hidden">

                        {/* Left Sidebar */}
                        <div className="lg:col-span-1 space-y-4">
                            <div className="bg-white dark:bg-cyber-black/50 border border-gray-200 dark:border-white/10 p-4 rounded-lg">
                                <div className="text-xs text-cyber-primary mb-2 flex items-center gap-2">
                                    <Activity size={14} className="animate-pulse" /> SYSTEM STATUS
                                </div>
                                <div className="space-y-2">
                                    {['Network: OPTIMAL', 'Firewall: ACTIVE', 'AI Core: ONLINE', 'Encryption: 256-BIT'].map((item, i) => (
                                        <div key={i} className="flex items-center justify-between text-xs text-gray-600 dark:text-gray-400">
                                            <span>{item.split(':')[0]}</span>
                                            <span className="text-cyber-green">{item.split(':')[1]}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="bg-white dark:bg-cyber-black/50 border border-gray-200 dark:border-white/10 p-4 rounded-lg flex-1">
                                <div className="text-xs text-cyber-secondary mb-2 flex items-center gap-2">
                                    <Wifi size={14} /> ACTIVE NODES
                                </div>
                                <div className="space-y-3">
                                    {[1, 2, 3, 4, 5].map((_, i) => (
                                        <div key={i} className="flex items-center gap-3">
                                            <div className="w-2 h-2 bg-cyber-green rounded-full animate-pulse" />
                                            <div className="h-1 bg-gray-200 dark:bg-white/10 flex-1 rounded-full overflow-hidden">
                                                <motion.div
                                                    initial={{ width: '0%' }}
                                                    animate={{ width: `${Math.random() * 60 + 40}%` }}
                                                    transition={{ duration: 2, repeat: Infinity, repeatType: 'reverse' }}
                                                    className="h-full bg-cyber-primary"
                                                />
                                            </div>
                                            <span className="text-xs text-gray-500">ID-{1000 + i}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Main Graph Area */}
                        <div className="lg:col-span-2 flex flex-col gap-4">
                            <div className="bg-white dark:bg-cyber-black/50 border border-gray-200 dark:border-white/10 p-4 rounded-lg flex-1 relative overflow-hidden">
                                <div className="absolute inset-0 grid grid-cols-12 grid-rows-6 gap-0.5 opacity-20 pointer-events-none">
                                    {[...Array(72)].map((_, i) => <div key={i} className="border border-cyber-primary/20" />)}
                                </div>
                                <div className="relative z-10">
                                    <div className="flex justify-between items-center mb-4">
                                        <span className="text-cyber-primary flex items-center gap-2"><Globe size={14} /> GLOBAL THREAT MAP</span>
                                        <span className="text-xs text-red-500 animate-pulse">2 INTRUSIONS BLOCKED</span>
                                    </div>
                                    {/* Fake Map/Graph Visualization */}
                                    <div className="h-64 mt-8 relative flex items-center justify-center">
                                        <motion.div
                                            animate={{ rotate: 360 }}
                                            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                            className="w-48 h-48 border border-cyber-primary/30 rounded-full flex items-center justify-center relative"
                                        >
                                            <div className="w-32 h-32 border border-cyber-secondary/30 rounded-full" />
                                            <div className="absolute top-0 left-1/2 w-full h-full border-t border-cyber-primary/50 rounded-full" />
                                        </motion.div>
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <div className="w-2 h-2 bg-white rounded-full animate-ping" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white dark:bg-cyber-black/50 border border-gray-200 dark:border-white/10 p-4 rounded-lg h-40">
                                <div className="text-xs text-cyber-primary mb-2 flex items-center gap-2">
                                    <Terminal size={14} /> LIVE LOGS
                                </div>
                                <div className="text-xs font-mono space-y-1 overflow-hidden h-full text-gray-600 dark:text-gray-400">
                                    <p>&gt; Initializing security protocols...</p>
                                    <p className="text-cyber-green">&gt; Connection established (Secure/TLS1.3)</p>
                                    <p>&gt; User authentication verified.</p>
                                    <p className="text-yellow-500">&gt; WARNING: Port 8080 probe detected from 192.168.x.x</p>
                                    <p className="text-cyber-primary">&gt; AI Sentry engaged. Threat neutralized.</p>
                                    <p className="animate-pulse">_</p>
                                </div>
                            </div>
                        </div>

                        {/* Right Sidebar */}
                        <div className="lg:col-span-1 space-y-4">
                            <div className="bg-white dark:bg-cyber-black/50 border border-gray-200 dark:border-white/10 p-4 rounded-lg flex-1 h-full">
                                <div className="text-xs text-red-500 mb-4 flex items-center gap-2">
                                    <ShieldAlert size={14} /> THREAT INTEL
                                </div>
                                <div className="space-y-4">
                                    {[
                                        { type: 'DDoS Attack', risk: 'HIGH', status: 'MITIGATED' },
                                        { type: 'SQL Injection', risk: 'Crit', status: 'BLOCKED' },
                                        { type: 'Malware', risk: 'MED', status: 'QUARANTINE' }
                                    ].map((threat, i) => (
                                        <div key={i} className="bg-gray-100 dark:bg-white/5 p-3 rounded border border-gray-200 dark:border-white/5">
                                            <div className="flex justify-between mb-1">
                                                <span className="text-gray-900 dark:text-white text-xs font-bold">{threat.type}</span>
                                                <span className="text-[10px] px-1 bg-red-500/20 text-red-400 rounded">{threat.risk}</span>
                                            </div>
                                            <div className="text-[10px] text-gray-500 flex items-center gap-1">
                                                Status: <span className="text-cyber-primary">{threat.status}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default DashboardPreview;
