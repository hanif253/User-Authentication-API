const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db"); 

dotenv.config();
const app = express();
app.use(express.json());


connectDB();

const authRoutes = require("./routes/auth.routes"); 
app.use("/api/auth", authRoutes);

app.listen(process.env.PORT || 5000, () => {
  console.log("Server running...");
});
