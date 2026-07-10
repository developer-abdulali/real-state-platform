import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import connectDB from "./config/ConnectDB.js";
import http from "http";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Connnect DB
connectDB();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes

app.get("/", (req, res) => {
  res.send("API is running...");
});

const server = http.createServer(app);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
