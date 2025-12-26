import React, { useEffect } from 'react';

interface ToastProps {
    message: string;
    type?: 'success' | 'error';
    onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, type = 'success', onClose }) => {
    useEffect(() => {
        const timer = setTimeout(onClose, 3000);
        return () => clearTimeout(timer);
    }, [onClose]);

    return (
        <div className={`fixed top-4 right-4 z-[9999] px-6 py-4 rounded-none border-l-4 shadow-[0_0_30px_rgba(0,0,0,0.8)] ${type === 'success'
                ? 'bg-black/90 border-neon-green text-neon-green shadow-[0_0_10px_rgba(0,255,0,0.3)]'
                : 'bg-black/90 border-red-500 text-red-500 shadow-[0_0_10px_rgba(255,0,0,0.3)]'
            } backdrop-blur-md font-cyber text-sm tracking-wider uppercase flex items-center gap-3 animate-slide-in`}>
            {type === 'success' ? '✅' : '⚠️'}
            <span className="font-bold">{message}</span>
        </div>
    );
};
