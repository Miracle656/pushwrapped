import React, { useState } from 'react';
import { usePushChainClient, usePushWalletContext, PushUniversalAccountButton, PushUI } from '@pushchain/ui-kit';
import type { WrappedData } from '../utils/api';
import ABI from '../utils/PushWrappedNFT.json';
import { ethers } from 'ethers';
import { Toast } from './Toast';

const CONTRACT_ADDRESS = '0xdC4E2A350CD75cd7991371a9b14216d63E70abcA';

interface MintNFTProps {
    data: WrappedData;
}

export const MintNFT: React.FC<MintNFTProps> = ({ data }) => {
    const { connectionStatus } = usePushWalletContext();
    const { pushChainClient } = usePushChainClient();
    const walletContext = usePushWalletContext() as any;

    // Prioritize universal account (0x) for consistent ownership check with Wrapped Data
    const account = (pushChainClient as any)?.universal?.account
        || walletContext?.wallets?.find((w: any) => w.address && w.address.startsWith('0x'))?.address
        || walletContext?.account
        || walletContext?.universalAccount?.address
        || walletContext?.address;
    const [isLoading, setIsLoading] = useState(false);
    const [txHash, setTxHash] = useState('');
    const [toast, setToast] = useState<{ msg: string, type: 'success' | 'error' } | null>(null);

    const isOwner = account && data.address && (account.toLowerCase() === data.address.toLowerCase());

    const handleMint = async () => {
        if (!pushChainClient) return;
        setIsLoading(true);

        try {
            const metadata = {
                name: "PUSH WRAPPED 2025",
                description: `Push Protocol Wrapped Stats for ${data.address}`,
                attributes: [
                    { trait_type: "Rank", value: data.rank },
                    { trait_type: "Transactions", value: data.totalTransactions },
                    { trait_type: "Active Days", value: data.activeDays }
                ]
            };
            const tokenURI = "data:application/json;base64," + btoa(JSON.stringify(metadata));

            const iface = new ethers.Interface(ABI);
            const txData = iface.encodeFunctionData("mint", [tokenURI]);

            const tx = await pushChainClient.universal.sendTransaction({
                to: CONTRACT_ADDRESS,
                value: BigInt(0),
                data: txData as any,
            });

            setTxHash(tx.hash);
            await tx.wait();
            setToast({ msg: "Mint Successful!", type: 'success' });
        } catch (e) {
            console.error(e);
            setToast({ msg: "Mint Failed. Check Console.", type: 'error' });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex flex-col items-center gap-4 mt-8 p-6 bg-white/5 rounded-xl border border-white/10 w-full max-w-sm mx-auto">
            <h3 className="text-xl font-bold text-neon-pink">Mint Your Stats</h3>
            <PushUniversalAccountButton />

            {connectionStatus === PushUI.CONSTANTS.CONNECTION.STATUS.CONNECTED && (
                <>
                    {isOwner ? (
                        <button onClick={handleMint} disabled={isLoading} className="bg-neon-blue text-black px-6 py-2 rounded-full font-bold hover:bg-white transition-colors cursor-pointer disabled:opacity-50">
                            {isLoading ? "Minting..." : "Mint as NFT"}
                        </button>
                    ) : (
                        <p className="text-red-500 font-mono text-sm">You can only mint your own wrapped.</p>
                    )}

                    {txHash && (
                        <a href={`https://scan.testnet.push.org/tx/${txHash}`} target="_blank" className="text-sm underline text-gray-400">View Transaction</a>
                    )}
                </>
            )}
            {toast && <Toast message={toast.msg} type={toast.type} onClose={() => setToast(null)} />}
        </div>
    );
};
