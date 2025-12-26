import React from 'react';
import { motion } from 'framer-motion';
import { formatUnits } from 'ethers';

interface TokensSlideProps {
    tokens: { symbol: string; balance: string; decimals: string }[];
}

export const TokensSlide: React.FC<TokensSlideProps> = ({ tokens }) => {
    return (
        <motion.div
            initial={{ x: 300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -300, opacity: 0 }}
            className="flex flex-col items-center justify-center h-full text-center p-4 md:p-6 bg-black text-white relative font-cyber"
        >
            <div className="absolute inset-0 bg-[linear-gradient(0deg,transparent_24%,rgba(0,255,0,.03)_25%,rgba(0,255,0,.03)_26%,transparent_27%,transparent_74%,rgba(0,255,0,.03)_75%,rgba(0,255,0,.03)_76%,transparent_77%,transparent),linear-gradient(90deg,transparent_24%,rgba(0,255,0,.03)_25%,rgba(0,255,0,.03)_26%,transparent_27%,transparent_74%,rgba(0,255,0,.03)_75%,rgba(0,255,0,.03)_76%,transparent_77%,transparent)] bg-[size:50px_50px]"></div>

            <div className="relative z-10 w-full max-w-sm px-2">
                <h2 className="text-3xl md:text-4xl font-bold mb-6 md:mb-8 text-green-400 uppercase tracking-widest drop-shadow-[0_0_5px_rgba(0,255,0,0.8)]">
                    Assets Found
                </h2>

                <div className="space-y-3 md:space-y-4">
                    {tokens.length === 0 ? (
                        <p className="text-green-500/50 font-mono text-sm">[NO_ASSETS_DETECTED]</p>
                    ) : (
                        tokens.map((token, idx) => (
                            <motion.div
                                key={token.symbol}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.2 }}
                                className="bg-black border border-green-500/30 p-3 md:p-4 flex justify-between items-center group hover:bg-green-500/10 transition-colors relative overflow-hidden"
                            >
                                <div className="absolute left-0 top-0 bottom-0 w-1 bg-green-500 transform scale-y-0 group-hover:scale-y-100 transition-transform"></div>
                                <span className="font-bold text-lg md:text-xl text-green-400 tracking-wider truncate mr-2">{token.symbol}</span>
                                <span className="font-mono text-white text-base md:text-lg drop-shadow-[0_0_3px_rgba(255,255,255,0.5)]">
                                    {parseFloat(formatUnits(token.balance, Number(token.decimals))).toFixed(2)}
                                </span>
                            </motion.div>
                        ))
                    )}
                </div>
            </div>
        </motion.div>
    );
};
