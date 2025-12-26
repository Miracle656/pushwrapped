import React from 'react';
import { motion } from 'framer-motion';
import type { WrappedData } from '../../utils/api';
import { MintNFT } from '../MintNFT';

interface SummarySlideProps {
    data: WrappedData;
    onRestart: () => void;
}

export const SummarySlide: React.FC<SummarySlideProps> = ({ data, onRestart }) => {
    return (
        <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex flex-col items-center justify-center h-full text-center p-4 md:p-6 text-white relative font-cyber overflow-y-auto"
        >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#220033_0%,#000000_100%)]"></div>

            <div className="relative z-10 border-4 border-double border-neon-purple p-6 md:p-8 max-w-sm w-full bg-black/50 backdrop-blur shadow-[0_0_50px_rgba(191,0,255,0.3)] mx-4 my-8">
                <p className="text-neon-pink text-xs md:text-sm uppercase tracking-[0.5em] mb-4">Identity Established</p>

                <div className="mb-8 md:mb-12 relative py-8 md:py-10">
                    <div className="absolute inset-0 bg-neon-purple/20 blur-[60px] rounded-full animate-pulse"></div>
                    <h1 className="text-4xl md:text-6xl font-black text-white drop-shadow-[0_0_15px_#bf00ff] uppercase relative z-10">
                        {data.rank}
                    </h1>
                </div>

                <div className="mb-6 w-full">
                    <MintNFT data={data} />
                </div>

                <motion.button
                    whileHover={{ scale: 1.05, textShadow: "0 0 8px rgb(255,255,255)" }}
                    whileTap={{ scale: 0.95 }}
                    onClick={onRestart}
                    className="w-full px-6 md:px-8 py-3 border border-neon-blue text-neon-blue hover:bg-neon-blue hover:text-black uppercase font-bold tracking-widest transition-all text-sm md:text-base mt-4"
                >
                    Re-Initialize
                </motion.button>
            </div>
        </motion.div>
    );
};
