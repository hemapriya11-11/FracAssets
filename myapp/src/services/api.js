const BASE_URL = "http://localhost:5000/api";

// -------------------------
// Helper: Handle Response
// -------------------------
const handleResponse = async (res) => {
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || "Something went wrong");
  }
  return res.json();
};

// -------------------------
// 🔐 LOGIN
// POST /api/login
// -------------------------
export const loginUser = async (email, password) => {
  const res = await fetch(`${BASE_URL}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });

  return handleResponse(res);
};

// -------------------------
// 📊 GET ASSETS
// GET /api/assets
// -------------------------
export const getAssets = async (token) => {
  const res = await fetch(`${BASE_URL}/assets`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return handleResponse(res);
};

// -------------------------
// 📁 GET PORTFOLIO
// GET /api/portfolio
// -------------------------
export const getPortfolio = async (token) => {
  const res = await fetch(`${BASE_URL}/portfolio`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return handleResponse(res);
};

// -------------------------
// 🪙 INVEST
// POST /api/invest
// -------------------------
export const investInAsset = async (token, assetId, amount) => {
  const res = await fetch(`${BASE_URL}/invest`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ assetId, amount }),
  });

  return handleResponse(res);
};
