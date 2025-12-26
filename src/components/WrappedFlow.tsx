import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { IntroSlide } from './slides/IntroSlide';
import { ActivitySlide } from './slides/ActivitySlide';
import { GasSlide } from './slides/GasSlide';
import { TokensSlide } from './slides/TokensSlide';
import { NftSlide } from './slides/NftSlide';
import { TimeSlide } from './slides/TimeSlide';
import { MethodSlide } from './slides/MethodSlide';
import { SummarySlide } from './slides/SummarySlide';
import { SnowEffect } from './SnowEffect';
import type { WrappedData } from '../utils/api';

interface WrappedFlowProps {
    data: WrappedData;
    onRestart: () => void;
}

export const WrappedFlow: React.FC<WrappedFlowProps> = ({ data, onRestart }) => {
    const [currentSlide, setCurrentSlide] = useState(0);

    const handlePrev = (e?: React.MouseEvent) => {
        e?.stopPropagation();
        setCurrentSlide((prev) => Math.max(prev - 1, 0));
    };

    const handleNext = (e?: React.MouseEvent) => {
        e?.stopPropagation();
        setCurrentSlide((prev) => Math.min(prev + 1, slides.length - 1));
    };

    const slides = [
        <IntroSlide key="intro" address={data.address} onNext={() => handleNext()} />,
        <ActivitySlide key="activity" txCount={data.totalTransactions} firstTxDate={data.firstTransactionDate} />,
        <TimeSlide key="time" peakHour={data.peakHour} />,
        <MethodSlide key="method" interactionTypes={data.interactionTypes} />,
        <GasSlide key="gas" totalGasUsed={data.totalGasUsed} />,
        <TokensSlide key="tokens" tokens={data.topTokens} />,
        <NftSlide key="nft" nftCount={data.nftCount} />,
        <SummarySlide key="summary" rank={data.rank} onRestart={onRestart} />
    ];

    return (
        <div className="fixed inset-0 w-full h-[100dvh] bg-black overflow-hidden touch-manipulation">
            <SnowEffect />
            <AnimatePresence mode="wait">
                <div key={currentSlide} className="w-full h-full max-w-2xl mx-auto relative bg-black shadow-2xl">
                    {slides[currentSlide]}

                    {/* Navigation Controls */}
                    <div className="absolute inset-0 z-20 pointer-events-none flex items-center justify-between px-2 md:px-4">
                        {/* Prev Button */}
                        {currentSlide > 0 && (
                            <button
                                onClick={handlePrev}
                                className="pointer-events-auto p-2 md:p-3 rounded-full bg-black/50 border border-white/20 text-white hover:bg-white/10 hover:border-white/50 transition-all backdrop-blur-sm group"
                                aria-label="Previous Slide"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 md:w-8 md:h-8 group-hover:-translate-x-1 transition-transform">
                                    <polyline points="15 18 9 12 15 6"></polyline>
                                </svg>
                            </button>
                        )}

                        {/* Spacer if no prev button */}
                        {currentSlide === 0 && <div></div>}

                        {/* Next Button (Valid on all slides except the last, provided strict flow isn't required) */}
                        {currentSlide < slides.length - 1 && (
                            <button
                                onClick={handleNext}
                                className="pointer-events-auto p-2 md:p-3 rounded-full bg-black/50 border border-white/20 text-white hover:bg-white/10 hover:border-white/50 transition-all backdrop-blur-sm group"
                                aria-label="Next Slide"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 md:w-8 md:h-8 group-hover:translate-x-1 transition-transform">
                                    <polyline points="9 18 15 12 9 6"></polyline>
                                </svg>
                            </button>
                        )}
                    </div>
                </div>
            </AnimatePresence>

            {/* Progress Indicators */}
            <div className="absolute top-4 md:top-8 left-0 right-0 max-w-2xl mx-auto px-4 md:px-8 flex justify-center space-x-2 z-50 pointer-events-none">
                {slides.map((_, idx) => (
                    <div
                        key={idx}
                        className={`h-1 flex-1 rounded-full transition-colors duration-300 ${idx <= currentSlide ? 'bg-neon-pink shadow-[0_0_8px_#ff00ff]' : 'bg-white/20'
                            }`}
                    />
                ))}
            </div>
        </div>
    );
};
