import React, { createContext, useContext, useState } from "react";

const WalletContext = createContext();

export const WalletProvider = ({ children }) => {
  const [connected, setConnected] = useState(false);
  const [walletAddress, setWalletAddress] = useState(null);
  const [balance, setBalance] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const connectWallet = async () => {
    try {
      setLoading(true);
      setError(null);

      // simulate async wallet connection
      await new Promise((resolve) => setTimeout(resolve, 1000));

      setConnected(true);
      setWalletAddress("0x1234...abcd");
      setBalance(1250);
    } catch (err) {
      setError("Failed to connect wallet");
    } finally {
      setLoading(false);
    }
  };

  const disconnectWallet = () => {
    setConnected(false);
    setWalletAddress(null);
    setBalance(0);
    setError(null);
  };

  return (
    <WalletContext.Provider
      value={{
        connected,
        walletAddress,
        balance,
        loading,
        error,
        connectWallet,
        disconnectWallet,
      }}
    >
      {children}
    </WalletContext.Provider>
  );
};

export const useWallet = () => useContext(WalletContext);
