import React, { useEffect, useState } from 'react';

export const SnowEffect: React.FC = () => {
    const [flakes, setFlakes] = useState<{ id: number; left: number; duration: number; delay: number }[]>([]);

    useEffect(() => {
        const flakeCount = 50;
        const newFlakes = Array.from({ length: flakeCount }).map((_, i) => ({
            id: i,
            left: Math.random() * 100, // 0-100vw
            duration: Math.random() * 5 + 5, // 5-10s
            delay: Math.random() * 5, // 0-5s
        }));
        setFlakes(newFlakes);
    }, []);

    return (
        <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
            <style>
                {`
                @keyframes snowfall {
                    0% { transform: translateY(-10vh) translateX(0); opacity: 0; }
                    10% { opacity: 1; }
                    100% { transform: translateY(110vh) translateX(100px); opacity: 0.3; }
                }
                `}
            </style>
            {flakes.map((flake) => (
                <div
                    key={flake.id}
                    className="absolute top-0 bg-white rounded-full opacity-80"
                    style={{
                        left: `${flake.left}%`,
                        width: '4px',
                        height: '4px',
                        animation: `snowfall ${flake.duration}s linear ${flake.delay}s infinite`,
                        boxShadow: '0 0 5px rgba(255,255,255,0.8)'
                    }}
                />
            ))}
        </div>
    );
};
