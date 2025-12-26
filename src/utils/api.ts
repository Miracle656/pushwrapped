import { ethers } from 'ethers';

const API_BASE = '/api/v2';

export interface WrappedData {
  address: string;
  totalTransactions: number;
  totalGasUsed: string;
  firstTransactionDate: string | null;
  lastTransactionDate: string | null;
  topTokens: { symbol: string; balance: string; decimals: string }[];
  activeDays: number; // Simplified proxy for now
  nftCount: number;
  peakHour: number; // 0-23
  interactionTypes: {
    transfers: number;
    contracts: number;
  };
  rank: 'The Ghost' | 'The Tourist' | 'The Resident' | 'The Native';
}



export const fetchWrappedData = async (address: string): Promise<WrappedData> => {
  if (!ethers.isAddress(address)) {
    throw new Error('Invalid address');
  }

  try {
    // 1. Get Address Counters
    const countersRes = await fetch(`${API_BASE}/addresses/${address}/counters`);
    const countersData = await countersRes.json();

    // 1b. Get Native Balance
    let addressInfo = null;
    try {
      const addrRes = await fetch(`${API_BASE}/addresses/${address}`);
      if (addrRes.ok) addressInfo = await addrRes.json();
    } catch (e) {
      console.warn("Address info fetch failed", e);
    }

    // 2. Get Token Balances (Top Tokens & NFTs)
    // Note: Some BlockScout instances separate NFTs. We'll check the main endpoint for now 
    // and rely on type filtering if available, or just count known NFT standards if exposed.
    // For this specific API, we often check /addresses/{hash}/nft for a dedicated list.
    const tokensRes = await fetch(`${API_BASE}/addresses/${address}/token-balances`);
    const tokensData = await tokensRes.json();

    // Try fetching NFTs specifically
    let nftCount = 0;
    try {
      const nftRes = await fetch(`${API_BASE}/addresses/${address}/nft?type=ERC-721,ERC-1155,ERC-404`);
      const nftData = await nftRes.json();
      nftCount = (nftData.items || []).length;
    } catch (e) {
      console.warn("NFT fetch failed, defaulting to 0", e);
    }

    // 3. Get Transactions (History Analysis)
    // Removing 'filter=from' as it causes 422 on some BlockScout versions. We will filter client-side.
    // Removing 'limit' parameter as it causes 422 on this network. 
    // We will work with the default page size returned by the API (usually 10 or 50).
    let txs: any[] = [];
    try {
      const txsRes = await fetch(`${API_BASE}/addresses/${address}/transactions`);
      if (!txsRes.ok) throw new Error(`Tx fetch failed: ${txsRes.status}`);
      const txsData = await txsRes.json();
      txs = txsData.items || [];
    } catch (e) {
      console.error("Failed to fetch detailed transactions, skipping analysis", e);
    }

    const totalTransactions = Number(countersData.transactions_count || 0);
    const totalGasUsed = countersData.gas_usage_count || '0';

    let firstTransactionDate = null;
    let lastTransactionDate = null;

    // Analysis Variables
    let earlyBirdCount = 0;
    let nightOwlCount = 0;
    let transferCount = 0;
    let contractCount = 0;

    const hourCounts = new Array(24).fill(0);
    const dayCounts = new Array(7).fill(0);

    if (txs.length > 0) {
      lastTransactionDate = txs[0].timestamp;
      firstTransactionDate = txs[txs.length - 1].timestamp;

      txs.forEach((tx: any) => {
        // REMOVED FILTER: We now analyze ALL transactions involving this address (Incoming & Outgoing)
        // to ensure Contract Accounts or mostly-receiving users get data.

        const timestamp = tx.timestamp;
        if (timestamp) {
          const date = new Date(timestamp);
          const hour = date.getHours();
          hourCounts[hour]++;
          dayCounts[date.getDay()]++;

          // Time Analysis
          if (hour >= 5 && hour < 12) {
            earlyBirdCount++;
          } else if (hour >= 20 || hour < 4) {
            nightOwlCount++;
          }
        }

        // Interaction Analysis
        // We refine the definition:
        // "Value Transfers" = Native Coin Transfers (input is 0x) OR Standard Token Transfers
        // "Smart Contracts" = Everything else (Swaps, Mints, Approvals, Custom Logic)

        const rawInput = tx.raw_input || tx.input || '0x';
        const methodId = rawInput.slice(0, 10); // 0x + 4 bytes (8 chars)

        // Standard ERC20 Transfer Signatures
        const isTokenTransfer =
          methodId === '0xa9059cbb' || // transfer(address,uint256)
          methodId === '0x23b872dd';   // transferFrom(address,address,uint256)

        const isNativeTransfer = rawInput === '0x' && tx.value !== "0";

        // If it's a native transfer OR token transfer, we count it as "Value"
        // Even if incoming.
        if (isNativeTransfer || isTokenTransfer) {
          transferCount++;
        } else {
          // If input is empty '0x' but value is 0, is it a transfer? usually yes (0 value tx).
          // But if it has input data, it's a contract interaction.
          if (rawInput !== '0x') {
            contractCount++;
          } else {
            transferCount++; // 0 value transfer?
          }
        }
      });
    }

    const peakHour = hourCounts.indexOf(Math.max(...hourCounts));

    // Process Tokens (ERC-20 only for this list)
    // Process Tokens (ERC-20 + Native)
    let topTokensList = (tokensData || [])
      .filter((t: any) => t.token.type === 'ERC-20')
      .map((t: any) => ({
        symbol: t.token.symbol,
        balance: t.value,
        decimals: t.token.decimals
      }));

    // Inject Native PUSH
    if (addressInfo && addressInfo.coin_balance && addressInfo.coin_balance !== "0") {
      topTokensList.unshift({
        symbol: "PUSH",
        balance: addressInfo.coin_balance,
        decimals: "18"
      });
    }

    const topTokens = topTokensList.slice(0, 3);

    // Determine Rank
    let rank: WrappedData['rank'] = 'The Ghost';
    if (totalTransactions > 100) rank = 'The Native';
    else if (totalTransactions > 20) rank = 'The Resident';
    else if (totalTransactions > 0) rank = 'The Tourist';

    return {
      address,
      totalTransactions,
      totalGasUsed,
      firstTransactionDate,
      lastTransactionDate,
      topTokens,
      activeDays: totalTransactions > 0 ? 1 : 0,
      nftCount,
      peakHour,
      interactionTypes: {
        transfers: transferCount,
        contracts: contractCount
      },
      rank
    };
  } catch (error) {
    console.error('Failed to fetch wrapped data:', error);
    throw error;
  }
};
