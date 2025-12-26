import React from 'react';
import { motion } from 'framer-motion';


interface GasSlideProps {
    totalGasUsed: string;
}

export const GasSlide: React.FC<GasSlideProps> = ({ totalGasUsed }) => {
    // Assuming gas price average of ~10 gwei for rough estimation if needed, 
    // but better to just show raw usage if we don't have total cost in native token easily available without more math.
    // Actually, totalGasUsed is typically just the unit amount, not value. 
    // Let's just show it as "Units of Fuel" for now.

    return (
        <motion.div
            initial={{ x: 300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -300, opacity: 0 }}
            className="flex flex-col items-center justify-center h-full text-center p-4 md:p-6 bg-black text-white relative font-cyber"
        >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#330000_0%,#000000_60%)]"></div>

            <div className="relative z-10 w-full max-w-md border-y-2 border-red-500/50 py-8 md:py-10 bg-black/80 px-4">
                <h2 className="text-3xl md:text-4xl font-black mb-6 md:mb-8 text-red-500 uppercase tracking-tighter animate-[pulse_3s_infinite]">
                    System Usage
                </h2>

                <div className="mb-6 md:mb-8 relative">
                    <p className="text-xs md:text-sm text-red-400 font-mono uppercase tracking-[0.3em] mb-4 border-b border-red-900/50 pb-2 mx-4 md:mx-10 break-words">
                        Gas Units Burned
                    </p>
                    <p className="text-4xl md:text-5xl font-mono font-bold text-white break-all drop-shadow-[0_0_10px_#ff0000] relative px-2">
                        <span className="absolute inset-0 text-red-500 opacity-50 blur-[2px] animate-pulse">{parseInt(totalGasUsed).toLocaleString()}</span>
                        <span className="relative z-10">{parseInt(totalGasUsed).toLocaleString()}</span>
                    </p>
                </div>

                <p className="text-[10px] md:text-xs text-red-700 font-mono uppercase mt-6 md:mt-8 animate-[glitch_1s_infinite]">
                    WARNING: HIGH ENERGY CONSUMPTION
                </p>
            </div>
        </motion.div>
    );
};
