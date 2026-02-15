// ---------------- USERS ----------------
let users = [
  { id: 1, email: "hemu@gmail.com", password: "123456" },
  { id: 2, email: "test@gmail.com", password: "123456" }
];

// ---------------- ASSETS ----------------
let assets = [
  {
    id: 1,
    name: "Bitcoin",
    symbol: "BTC",
    price: 50000,
    available: 10
  },
  {
    id: 2,
    name: "Ethereum",
    symbol: "ETH",
    price: 3000,
    available: 25
  },
  {
    id: 3,
    name: "Solana",
    symbol: "SOL",
    price: 120,
    available: 100
  },
  {
    id: 4,
    name: "Cardano",
    symbol: "ADA",
    price: 0.75,
    available: 5000
  },
  {
    id: 5,
    name: "Hedera",
    symbol: "HBAR",
    price: 0.12,
    available: 10000
  },
  {
    id: 6,
    name: "Polygon",
    symbol: "MATIC",
    price: 0.90,
    available: 3000
  }
];

// ---------------- PORTFOLIO ----------------
// Portfolio tied to userId
let portfolio = [
  {
    userId: 1,
    assetId: 1,
    assetName: "Bitcoin",
    amount: 0.5,
    investedPrice: 48000,
    currentPrice: 50000,
    status: "confirmed",
    transactionHash: "0xabc123"
  },
  {
    userId: 1,
    assetId: 2,
    assetName: "Ethereum",
    amount: 2,
    investedPrice: 2800,
    currentPrice: 3000,
    status: "confirmed",
    transactionHash: "0xdef456"
  },
  {
    userId: 1,
    assetId: 5,
    assetName: "Hedera",
    amount: 500,
    investedPrice: 0.10,
    currentPrice: 0.12,
    status: "pending",
    transactionHash: "0xghi789"
  }
];

module.exports = { users, assets, portfolio };
