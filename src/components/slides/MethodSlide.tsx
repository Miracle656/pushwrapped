import React from 'react';
import { motion } from 'framer-motion';

interface MethodSlideProps {
    interactionTypes: {
        transfers: number;
        contracts: number;
    };
}

export const MethodSlide: React.FC<MethodSlideProps> = ({ interactionTypes }) => {
    const total = interactionTypes.transfers + interactionTypes.contracts;
    const transferPercent = total > 0 ? (interactionTypes.transfers / total) * 100 : 0;
    const contractPercent = total > 0 ? (interactionTypes.contracts / total) * 100 : 0;

    return (
        <motion.div
            initial={{ x: -300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 300, opacity: 0 }}
            className="flex flex-col items-center justify-center h-full text-center p-4 md:p-6 bg-black text-white relative font-cyber"
        >
            <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,1)_0%,rgba(20,20,30,1)_100%)]"></div>

            <div className="relative z-10 w-full max-w-lg px-4">
                <h2 className="text-3xl md:text-4xl font-bold mb-10 text-white uppercase tracking-widest border-b border-white/20 pb-4 inline-block">
                    Function Focus
                </h2>

                {/* Stats Bars */}
                <div className="space-y-8 w-full">

                    {/* Transfers */}
                    <div className="group">
                        <div className="flex justify-between text-xs md:text-sm font-mono text-cyan-400 mb-2 uppercase tracking-wider">
                            <span>Value Transfers</span>
                            <span>{Math.round(transferPercent)}%</span>
                        </div>
                        <div className="h-4 md:h-6 bg-gray-800 rounded-full overflow-hidden border border-cyan-900/50">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${transferPercent}%` }}
                                transition={{ duration: 1.5, delay: 0.2 }}
                                className="h-full bg-cyan-500 shadow-[0_0_20px_rgba(6,182,212,0.5)] relative"
                            >
                                <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.2)_25%,rgba(255,255,255,0.2)_50%,transparent_50%,transparent_75%,rgba(255,255,255,0.2)_75%,rgba(255,255,255,0.2)_100%)] bg-[size:10px_10px] opacity-30"></div>
                            </motion.div>
                        </div>
                        <p className="text-left text-[10px] text-gray-500 mt-1 font-mono">{interactionTypes.transfers} Transactions</p>
                    </div>

                    {/* Smart Contracts */}
                    <div className="group">
                        <div className="flex justify-between text-xs md:text-sm font-mono text-pink-400 mb-2 uppercase tracking-wider">
                            <span>Smart Contracts</span>
                            <span>{Math.round(contractPercent)}%</span>
                        </div>
                        <div className="h-4 md:h-6 bg-gray-800 rounded-full overflow-hidden border border-pink-900/50">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${contractPercent}%` }}
                                transition={{ duration: 1.5, delay: 0.4 }}
                                className="h-full bg-pink-500 shadow-[0_0_20px_rgba(236,72,153,0.5)] relative"
                            >
                                <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.2)_25%,rgba(255,255,255,0.2)_50%,transparent_50%,transparent_75%,rgba(255,255,255,0.2)_75%,rgba(255,255,255,0.2)_100%)] bg-[size:10px_10px] opacity-30"></div>
                            </motion.div>
                        </div>
                        <p className="text-left text-[10px] text-gray-500 mt-1 font-mono">{interactionTypes.contracts} Interactions</p>
                    </div>
                </div>

                <div className="mt-8 p-4 border border-white/10 bg-white/5 rounded text-left">
                    <p className="text-xs text-gray-400 font-mono mb-1">// SYSTEM_ANALYSIS</p>
                    <p className="text-sm md:text-base text-white">
                        {contractPercent > transferPercent
                            ? "You prefer complex interactions. A true power user engaging with the ecosystem's logic."
                            : "You keep it simple. Moving value, settling debts, and holding the line."}
                    </p>
                </div>

                <div className="mt-4 text-left space-y-2">
                    <p className="text-[10px] md:text-xs text-gray-500 font-mono">
                        <span className="text-cyan-400">* VALUE TRANSFERS:</span> Native Coins + Token Sends
                    </p>
                    <p className="text-[10px] md:text-xs text-gray-500 font-mono">
                        <span className="text-pink-400">* SMART CONTRACTS:</span> Swaps, Mints, Bridges, & More
                    </p>
                </div>
            </div>
        </motion.div>
    );
};
