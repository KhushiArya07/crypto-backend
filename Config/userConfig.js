const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://user_07:user_07@cluster0.ndownf8.mongodb.net/?appName=Cluster0",
      {
        useNewUrlParser: true,
        useUnifiedTopology: true,
      }
    );

    console.log("MongoDB Atlas Connected Successfully");
  } catch (error) {
    console.error("MongoDB Atlas Connection Failed:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
