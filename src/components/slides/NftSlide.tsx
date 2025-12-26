import React from 'react';
import { motion } from 'framer-motion';

interface NftSlideProps {
    nftCount: number;
}

export const NftSlide: React.FC<NftSlideProps> = ({ nftCount }) => {
    return (
        <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="flex flex-col items-center justify-center h-full text-center p-4 md:p-6 bg-black text-white relative font-cyber"
        >
            {/* Hexagonal Grid Background */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)]"></div>

            <div className="relative z-10 w-full max-w-md border border-neon-purple/30 bg-black/80 backdrop-blur-md p-8 md:p-12 shadow-[0_0_60px_rgba(168,85,247,0.15)]">
                {/* Holographic header */}
                <h2 className="text-3xl md:text-5xl font-bold mb-8 uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 animate-[text-shimmer_3s_infinite]">
                    The Gallery
                </h2>

                <div className="relative mb-10">
                    {/* 3D Cube-like visuals for NFTs */}
                    <div className="w-32 h-32 md:w-48 md:h-48 mx-auto relative transform-style-3d animate-[float_6s_ease-in-out_infinite]">
                        <div className="absolute inset-0 border-2 border-neon-purple bg-purple-900/10 rotate-45 transform skew-x-12 translate-x-2 translate-y-2"></div>
                        <div className="absolute inset-0 border-2 border-neon-pink bg-pink-900/10 -rotate-12 translate-x-[-10px] z-10"></div>
                        <div className="absolute inset-0 border-2 border-white/50 bg-white/5 flex items-center justify-center backdrop-blur-sm z-20">
                            <span className="text-6xl md:text-8xl font-black drop-shadow-[0_0_15px_rgba(255,255,255,0.8)]">{nftCount}</span>
                        </div>
                    </div>
                </div>

                <p className="text-neon-purple font-mono text-sm md:text-base uppercase tracking-[0.2em] mb-2">
                    Unique Collectibles
                </p>
                <p className="text-gray-400 text-xs md:text-sm max-w-xs mx-auto">
                    {nftCount > 0
                        ? "Your digital vault is growing. A true patron of the arts."
                        : "The vault is empty. Time to start collecting?"}
                </p>

                {/* Decorative corner elements */}
                <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-neon-pink"></div>
                <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-neon-pink"></div>
                <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-neon-pink"></div>
                <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-neon-pink"></div>
            </div>
        </motion.div>
    );
};
