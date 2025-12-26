import React from 'react';
import { motion } from 'framer-motion';
import PlatformImage from '../../assets/logo.png';

interface IntroSlideProps {
    onNext: () => void;
    address: string;
}

export const IntroSlide: React.FC<IntroSlideProps> = ({ onNext, address }) => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center h-full text-center p-4 md:p-6 bg-black text-white relative overflow-hidden"
        >
            <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_50%,rgba(0,0,0,0.5)_50%),linear-gradient(to_right,rgba(0,255,255,0.05)_50%,transparent_50%)] bg-[size:10px_10px] bg-fixed"></div>
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-neon-pink to-neon-blue shadow-[0_0_20px_#fff]"></div>

            <div className="relative z-10 w-full max-w-lg p-6 md:p-10 bg-black/80 backdrop-blur-sm mx-4 flex flex-col items-center shadow-lg rounded-xl">
                <img src={PlatformImage} alt="Platform Logo" className="w-32 h-32 md:w-48 md:h-48 mb-6 drop-shadow-[0_0_20px_rgba(255,255,255,0.6)] object-contain" />
                <h1 className="text-3xl md:text-5xl font-black mb-4 md:mb-6 uppercase tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-neon-pink to-white drop-shadow-[0_0_10px_rgba(255,0,255,0.8)] leading-tight">
                    System Access<br />Granted
                </h1>
                <p className="mb-2 text-neon-blue font-mono text-xs md:text-sm tracking-[0.3em] uppercase">User Identity</p>
                <div className="bg-neon-blue/10 border border-neon-blue/30 p-3 md:p-4 mb-8 md:mb-10 rounded overflow-hidden">
                    <p className="font-mono text-base md:text-xl text-white truncate px-2">{address}</p>
                </div>

                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={onNext}
                    className="group relative w-full md:w-auto px-6 md:px-10 py-3 md:py-4 bg-transparent border-2 border-white text-white font-bold uppercase tracking-widest overflow-hidden hover:bg-white hover:text-black transition-colors"
                >
                    <span className="relative z-10 text-sm md:text-base">Load Sequence</span>
                    <div className="absolute inset-0 bg-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                </motion.button>
            </div>
        </motion.div>
    );
};
