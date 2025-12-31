require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors({
  origin: process.env.FRONTEND_URL
}));

const PORT = process.env.PORT || 4000;

app.get("/", (req, res) => {
  res.send("Backend API running");
});

app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
