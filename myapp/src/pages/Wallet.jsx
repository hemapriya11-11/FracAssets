import React from "react";
import { Link } from "react-router-dom";
import { useWallet } from "../context/WalletContext";

const Wallet = () => {
  const {
    connected,
    walletAddress,
    balance,
    loading,
    error,
    connectWallet,
    disconnectWallet,
  } = useWallet();

  const handleToggle = () => {
    connected ? disconnectWallet() : connectWallet();
  };

  const signTransaction = () => {
    if (!connected) return;
    alert("Transaction signed successfully!");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black text-white px-6 md:px-12 py-10">
      
      {/* Header */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10">
        <div>
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">
            Wallet Management
          </h1>
          <p className="text-gray-400 mt-1 text-sm">
            Connect and manage your blockchain wallet
          </p>
        </div>

        <nav className="flex gap-6 mt-4 md:mt-0 text-sm">
          <Link className="text-gray-400 hover:text-white transition" to="/dashboard">
            Dashboard
          </Link>
          <Link className="text-gray-400 hover:text-white transition" to="/assets">
            Assets
          </Link>
          <Link className="text-gray-400 hover:text-white transition" to="/portfolio">
            Portfolio
          </Link>
          <Link className="text-indigo-400 font-medium" to="/wallet">
            Wallet
          </Link>
        </nav>
      </header>

      {/* Wallet Card */}
      <div className="max-w-xl mx-auto">
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 text-center space-y-6">
          
          {/* Loading */}
          {loading && (
            <p className="text-gray-400 animate-pulse">
              Connecting wallet...
            </p>
          )}

          {/* Error */}
          {!loading && error && (
            <p className="text-red-400">{error}</p>
          )}

          {/* Wallet Info */}
          {!loading && !error && (
            <>
              <div>
                <p className="text-sm text-gray-400 mb-2">
                  Connection Status
                </p>
                <span
                  className={`px-4 py-1.5 rounded-full text-xs font-medium border ${
                    connected
                      ? "bg-green-500/20 text-green-400 border-green-500/30"
                      : "bg-red-500/20 text-red-400 border-red-500/30"
                  }`}
                >
                  {connected ? "Connected" : "Disconnected"}
                </span>
              </div>

              {connected && (
                <div className="space-y-3 text-sm">
                  <div>
                    <p className="text-gray-400">Wallet Address</p>
                    <p className="font-mono text-gray-200 break-all">
                      {walletAddress}
                    </p>
                  </div>

                  <div>
                    <p className="text-gray-400">Available Balance</p>
                    <p className="text-xl font-semibold">
                      ${balance}
                    </p>
                  </div>
                </div>
              )}

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <button
                  onClick={handleToggle}
                  className={`px-6 py-2.5 text-sm font-medium rounded-xl transition ${
                    connected
                      ? "bg-red-600 hover:bg-red-700"
                      : "bg-indigo-600 hover:bg-indigo-700"
                  }`}
                >
                  {connected ? "Disconnect Wallet" : "Connect Wallet"}
                </button>

                {connected && (
                  <button
                    onClick={signTransaction}
                    className="px-6 py-2.5 text-sm font-medium rounded-xl bg-green-600 hover:bg-green-700 transition"
                  >
                    Sign Transaction
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Wallet;
