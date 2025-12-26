import React from 'react';
import { motion } from 'framer-motion';

interface ActivitySlideProps {
    txCount: number;
    firstTxDate: string | null;
}

export const ActivitySlide: React.FC<ActivitySlideProps> = ({ txCount, firstTxDate }) => {
    return (
        <motion.div
            initial={{ x: 300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -300, opacity: 0 }}
            className="flex flex-col items-center justify-center h-full text-center p-4 md:p-6 bg-black text-white relative font-cyber"
        >
            <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(0,255,255,0.05)_25%,rgba(0,255,255,0.05)_50%,transparent_50%,transparent_75%,rgba(0,255,255,0.05)_75%,rgba(0,255,255,0.05)_100%)] bg-[size:20px_20px]"></div>

            <div className="relative z-10 w-full max-w-md px-4">
                <h2 className="text-3xl md:text-4xl font-bold mb-8 md:mb-10 text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple drop-shadow-[0_0_5px_rgba(0,255,255,0.5)] uppercase tracking-widest">
                    Activity Logs
                </h2>

                <div className="mb-8 md:mb-12 p-6 md:p-8 border border-white/20 bg-white/5 backdrop-blur-md relative overflow-hidden group hover:border-neon-pink/50 transition-colors">
                    <div className="absolute top-0 right-0 p-2 opacity-50 text-[8px] md:text-[10px] text-neon-pink font-mono uppercase">
            // TX_COUNT_TOTAL
                    </div>
                    <p className="text-lg md:text-xl text-gray-400 mb-2 font-mono uppercase tracking-wider">Transactions Executed</p>
                    <p className="text-6xl md:text-8xl font-black text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]">
                        {txCount}
                    </p>
                    {/* Scanline effect */}
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-neon-blue/5 to-transparent h-full w-full pointer-events-none animate-[scan_2s_linear_infinite]"></div>
                </div>

                {firstTxDate && (
                    <div className="bg-black border border-neon-blue/30 p-3 md:p-4 rounded-none shadow-[4px_4px_0_rgba(0,255,255,0.2)]">
                        <p className="text-neon-blue font-mono text-[10px] md:text-xs uppercase mb-1">Genesis Interaction</p>
                        <p className="text-lg md:text-2xl font-bold tracking-widest break-words">
                            {new Date(firstTxDate).toLocaleDateString()}
                        </p>
                    </div>
                )}
            </div>
        </motion.div>
    );
};
