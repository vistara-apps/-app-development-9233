import { useWalletClient } from "wagmi";
import { useCallback } from "react";
import axios from "axios";
import { withPaymentInterceptor, decodeXPaymentResponse } from "x402-axios";
import toast from 'react-hot-toast';

export function usePaymentContext(): {
  createSession: () => Promise<void>;
} {
  const { data: walletClient, isError, isLoading } = useWalletClient();

  const createSession = useCallback(async () => {
    if (!walletClient || !walletClient.account) {
      toast.error("Please connect your wallet");
      throw new Error("please connect your wallet");
    }
    if (isError) {
      toast.error("Wallet not connected");
      throw new Error("wallet not connected");
    }
    if (isLoading) {
      toast.error("Wallet is loading");
      throw new Error("wallet is loading");
    }

    try {
      const baseClient = axios.create({
        baseURL: "https://payments.vistara.dev",
        headers: {
          "Content-Type": "application/json",
        },
      });
      
      const apiClient = withPaymentInterceptor(baseClient, walletClient);
      const response = await apiClient.post("/api/payment", { amount: "$2" });
      
      const paymentResponse = response.config.headers["X-PAYMENT"];
      if (!paymentResponse) {
        toast.error("Payment response is absent");
        throw new Error("payment response is absent");
      }
      
      const decoded = decodeXPaymentResponse(paymentResponse);
      console.log(`decoded payment response: ${JSON.stringify(decoded)}`);
      
      toast.success("Payment successful! Personalization unlocked.");
    } catch (error) {
      console.error('Payment error:', error);
      toast.error("Payment failed. Please try again.");
      throw error;
    }
  }, [walletClient, isError, isLoading]);

  return { createSession };
}