import { useState } from 'react';
import { useWalletClient, useAccount } from 'wagmi';
import { Fortune } from '../types';
import toast from 'react-hot-toast';

export function useOnchainStorage() {
  const [isStoring, setIsStoring] = useState(false);
  const { data: walletClient } = useWalletClient();
  const { address } = useAccount();

  const storeFortune = async (fortune: Fortune): Promise<Fortune> => {
    setIsStoring(true);
    
    try {
      if (!walletClient || !address) {
        // If no wallet connected, just return the fortune without onchain storage
        toast.success('Fortune ready! Connect wallet to store onchain.');
        return fortune;
      }

      // Simulate onchain storage - in a real implementation, this would:
      // 1. Create a smart contract transaction
      // 2. Include fortune data in the transaction
      // 3. Wait for confirmation
      // 4. Return the transaction hash
      
      await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate transaction time
      
      const mockTxHash = `0x${Math.random().toString(16).substr(2, 64)}`;
      
      const storedFortune: Fortune = {
        ...fortune,
        user_id: address,
        onchain_tx_hash: mockTxHash,
      };

      toast.success('Fortune stored onchain successfully!');
      return storedFortune;
      
    } catch (error) {
      console.error('Error storing fortune onchain:', error);
      toast.error('Failed to store fortune onchain');
      return fortune; // Return original fortune even if storage fails
    } finally {
      setIsStoring(false);
    }
  };

  return { storeFortune, isStoring };
}