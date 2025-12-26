import { useState, useEffect } from 'react';
import { PushUniversalAccountButton, usePushWalletContext, usePushChainClient } from '@pushchain/ui-kit';
import './App.css';
import { fetchWrappedData, type WrappedData } from './utils/api';
import { WrappedFlow } from './components/WrappedFlow';
import { SnowEffect } from './components/SnowEffect';
import PlatformImage from './assets/logo.png';

function App() {
  const [address, setAddress] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const walletContext = usePushWalletContext() as any;
  const { pushChainClient } = usePushChainClient();

  useEffect(() => {
    // Debug logging
    console.log("App.tsx Context:", walletContext);

    // Prioritize the universal account which maps to the Push EOA (0x...)
    // This handles Solana/external wallets correctly by getting the derived Push Address.
    const addr = (pushChainClient as any)?.universal?.account
      || walletContext?.wallets?.find((w: any) => w.address && w.address.startsWith('0x'))?.address
      || walletContext?.account
      || walletContext?.universalAccount?.address
      || walletContext?.address;

    if (addr && typeof addr === 'string') {
      setAddress(addr);
    }
  }, [walletContext, pushChainClient]);

  const [data, setData] = useState<WrappedData | null>(null);

  const handleStart = async () => {
    if (!address) return;
    setLoading(true);
    setError(null);
    try {
      const wrappedData = await fetchWrappedData(address);
      setData(wrappedData);
    } catch (err) {
      setError('Failed to fetch data. Please check the address and try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleKeypress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleStart();
    }
  };

  if (data) {
    return <WrappedFlow data={data} onRestart={() => { setData(null); setAddress(''); }} />;
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-black text-white p-4 font-cyber relative overflow-hidden">
      <SnowEffect />
      {/* Cyber Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:16px_16px] md:bg-[size:24px_24px]"></div>

      {/* Glow effects - adjusted for mobile */}
      <div className="absolute top-1/4 left-1/4 w-48 h-48 md:w-96 md:h-96 bg-neon-purple/20 rounded-full blur-[60px] md:blur-[100px]"></div>
      <div className="absolute bottom-1/4 right-1/4 w-48 h-48 md:w-96 md:h-96 bg-neon-blue/20 rounded-full blur-[60px] md:blur-[100px]"></div>

      <div className="w-full max-w-[90%] md:max-w-md text-center space-y-6 md:space-y-8 relative z-10 p-6 md:p-8 bg-black/50 backdrop-blur-md rounded-2xl shadow-[0_0_30px_rgba(191,0,255,0.15)] md:shadow-[0_0_50px_rgba(191,0,255,0.2)]">
        <div className="flex flex-col items-center justify-center">
          <div className="flex items-center justify-center">
            <img src={PlatformImage} alt="P" className="h-12 md:h-20 w-auto drop-shadow-[0_0_20px_rgba(255,255,255,0.6)] object-contain mr-[1px]" />
            <h1 className="text-4xl md:text-6xl font-black bg-clip-text text-transparent bg-gradient-to-r from-neon-pink via-neon-purple to-neon-blue drop-shadow-[0_0_10px_rgba(255,0,255,0.5)] leading-none">
              USH
            </h1>
          </div>
          <h1 className="text-4xl md:text-6xl font-black bg-clip-text text-transparent bg-gradient-to-r from-neon-pink via-neon-purple to-neon-blue drop-shadow-[0_0_10px_rgba(255,0,255,0.5)] mt-1 md:mt-2">
            WRAPPED
          </h1>
          <p className="mt-4 md:mt-6 text-neon-blue text-sm md:text-lg tracking-widest font-mono uppercase">
            // STATUS: 2025_INITIATED
          </p>
        </div>

        <div className="space-y-4 md:space-y-6">
          <div className="flex justify-center mb-4">
            <PushUniversalAccountButton />
          </div>
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-neon-pink to-neon-blue rounded-lg blur opacity-25 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
            <input
              type="text"
              placeholder="0x..."
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              onKeyDown={handleKeypress}
              className="relative w-full px-4 py-3 md:px-6 md:py-4 bg-black border border-white/20 rounded-lg text-white text-center font-mono placeholder-white/30 focus:outline-none focus:border-neon-blue focus:shadow-[0_0_20px_rgba(0,255,255,0.3)] transition-all text-sm md:text-lg"
            />
          </div>

          <button
            onClick={handleStart}
            disabled={loading || !address}
            className={`w-full py-3 md:py-4 rounded-lg font-bold text-lg md:text-xl tracking-wider uppercase transition-all duration-300 ${loading || !address
              ? 'bg-gray-900 text-gray-600 border border-gray-800 cursor-not-allowed'
              : 'bg-neon-purple hover:bg-neon-pink text-black shadow-[0_0_20px_rgba(191,0,255,0.5)] hover:shadow-[0_0_40px_rgba(255,0,255,0.7)] hover:scale-[1.02]'
              }`}
          >
            {loading ? (
              <span className="animate-pulse">Scanning Chains...</span>
            ) : (
              'Initialize'
            )}
          </button>

          {error && (
            <p className="text-red-500 font-mono text-xs md:text-sm mt-2 p-2 border border-red-500/50 bg-red-500/10 rounded break-words">
              [ERROR]: {error}
            </p>
          )}
        </div>

        <div className="pt-4 md:pt-8 text-[8px] md:text-[10px] text-white/40 font-mono uppercase tracking-[0.2em]">
          Powered by Push Donut API x BlockScout
        </div>
      </div>
    </div>
  );
}

export default App;
