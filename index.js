const express = require("express");
const cors = require("cors");
const connectDB = require("./Config/userConfig");
const userRouter = require("./Routes/userRoutes");
const cron = require("node-cron");
const axios = require("axios");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api", userRouter);

connectDB();

cron.schedule("0 * * * *", async () => {
  try {

    const res = await axios.post("http://localhost:8000/api/history");
    console.log("History snapshot stored successfully:", res.status);
  } catch (error) {
    console.error("Error while storing history:", error.message);
  }
});

app.listen(8000, () => {
  console.log("Server is running on port 8000");
});
