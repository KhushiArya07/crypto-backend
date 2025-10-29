const axios = require("axios");
const CurrentData = require("../Model/CurrentDataModel");
const HistoryData = require("../Model/HistoryDataModel");




//  1. GET /api/coins - Fetch live data from CoinGecko
const getCoins = async (req, res) => {
  try {
    const response = await axios.get(
      "https://api.coingecko.com/api/v3/coins/markets",
      {
        params: {
          vs_currency: "usd",
          order: "market_cap_desc",
          per_page: 10,
          page: 1,
        },
      }
    );

    const coins = response.data.map((coin) => ({
      coinId: coin.id,
      name: coin.name,
      symbol: coin.symbol.toUpperCase(),
      price: coin.current_price,
      marketCap: coin.market_cap,
      change24h: coin.price_change_percentage_24h,
      lastUpdated: coin.last_updated,
    }));

    // Overwrite Current Data collection
    await CurrentData.deleteMany({});
    await CurrentData.insertMany(coins);

    res.json(coins);
  } catch (error) {
    console.error("Error fetching coins:", error.message);
    res.status(500).json({ error: "Failed to fetch data" });
  }
};

// 🔹 2. POST /api/history - Store current prices in HistoryData
const storeHistory = async (req, res) => {
  try {
    const currentData = await CurrentData.find();
    if (!currentData.length)
      return res.status(404).json({ message: "No current data found" });

    await HistoryData.insertMany(currentData);

    res.json({ message: "History snapshot stored successfully" });
  } catch (error) {
    console.error("Error storing history:", error.message);
    res.status(500).json({ error: "Failed to store history data" });
  }
};

// 🔹 3. GET /api/history/:coinId - Get historical data for a coin
const getHistoryByCoin = async (req, res) => {
  try {
    const { coinId } = req.params;
    const history = await HistoryData.find({ coinId }).sort({ timestamp: 1 });

    if (!history.length)
      return res.status(404).json({ message: "No history found for this coin" });

    res.json(history);
  } catch (error) {
    console.error("Error fetching history:", error.message);
    res.status(500).json({ error: "Failed to fetch history data" });
  }
};

module.exports = { getCoins, storeHistory, getHistoryByCoin };
