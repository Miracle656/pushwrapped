import React from 'react';
import { motion } from 'framer-motion';

interface TimeSlideProps {
    peakHour: number;
}

export const TimeSlide: React.FC<TimeSlideProps> = ({ peakHour }) => {
    // Determine Chrono-Type
    let chronoType = "The Time Traveler";
    let description = "Your activity defies temporal logic.";
    let gradient = "from-gray-500 to-white";

    if (peakHour >= 5 && peakHour < 12) {
        chronoType = "The Early Bird";
        description = "You seize the chain while others sleep.";
        gradient = "from-orange-400 to-yellow-300";
    } else if (peakHour >= 12 && peakHour < 18) {
        chronoType = "The Day Trader";
        description = "High noon is your prime time.";
        gradient = "from-blue-400 to-cyan-300";
    } else if (peakHour >= 18 && peakHour < 24) {
        chronoType = "The Night Owl";
        description = "You thrive in the neon glow of the night.";
        gradient = "from-purple-500 to-indigo-500";
    } else {
        chronoType = "The After-Hours";
        description = "Deep night ops. Maximum privacy.";
        gradient = "from-indigo-900 to-purple-900";
    }

    // Calculate clock hand rotation
    const rotation = (peakHour / 12) * 360; // 12-hour clock face rotation

    return (
        <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -50, opacity: 0 }}
            className="flex flex-col items-center justify-center h-full text-center p-4 md:p-6 bg-black text-white relative font-cyber"
        >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#111_0%,#000_100%)]"></div>

            {/* Clock Visual */}
            <div className="relative mb-10 w-48 h-48 md:w-64 md:h-64 rounded-full border-4 border-white/10 bg-black/50 backdrop-blur shadow-[0_0_50px_rgba(255,255,255,0.05)] flex items-center justify-center">
                {/* Clock Marks */}
                {[...Array(12)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute w-1 h-3 bg-white/20"
                        style={{
                            transform: `rotate(${i * 30}deg) translateY(-80px)`,
                            transformOrigin: 'center center'
                        }}
                    />
                ))}

                {/* Active Hand */}
                <motion.div
                    initial={{ rotate: 0 }}
                    animate={{ rotate: rotation }}
                    transition={{ duration: 1.5, type: "spring" }}
                    className={`absolute w-1 h-[40%] bg-gradient-to-t ${gradient} bottom-[50%] origin-bottom rounded-full shadow-[0_0_15px_rgba(255,255,255,0.5)]`}
                ></motion.div>

                {/* Center Point */}
                <div className="w-4 h-4 bg-white rounded-full z-10 shadow-[0_0_10px_white]"></div>

                {/* Digital Readout */}
                <div className="absolute -bottom-12 font-mono text-neon-blue text-sm tracking-widest">
                    {peakHour.toString().padStart(2, '0')}:00 UTC
                </div>
            </div>

            <div className="relative z-10 w-full max-w-md">
                <h2 className={`text-4xl md:text-5xl font-black mb-4 uppercase tracking-tighter text-transparent bg-clip-text bg-gradient-to-r ${gradient} drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]`}>
                    {chronoType}
                </h2>

                <div className="h-1 w-24 mx-auto bg-white/20 rounded-full mb-6"></div>

                <p className="text-gray-300 font-mono text-sm md:text-base tracking-wider leading-relaxed">
                    {description}
                </p>
            </div>
        </motion.div>
    );
};
