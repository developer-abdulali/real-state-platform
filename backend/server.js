import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import http from "http";
import { Server } from "socket.io";

import connectDB from "./config/connectDB.js";

import adminRouter from "./routes/admin.routes.js";
import authRouter from "./routes/auth.routes.js";
import chatRouter from "./routes/chat.routes.js";
import contactRouter from "./routes/contact.routes.js";
import inquiryRouter from "./routes/inquiry.routes.js";
import propertyRouter from "./routes/property.routes.js";
import userRouter from "./routes/user.routes.js";
import wishlistRouter from "./routes/wishlist.routes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Connnect DB
connectDB();

// Middlewares

const allowedOrigins = [
  "http://localhost:5173",
  "https://real-state-platform.vercel.app",
];

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
  }),
);
app.use(express.json());

// Routes
app.use("/api/auth", authRouter);
app.use("/api/user", userRouter);
app.use("/api/property", propertyRouter);
app.use("/api/inquiry", inquiryRouter);
app.use("/api/wishlist", wishlistRouter);
app.use("/api/contact", contactRouter);
app.use("/api/admin", adminRouter);
app.use("/api/chat", chatRouter);

app.get("/", (req, res) => {
  res.send("API is running...");
});

const server = http.createServer(app);

// Socket io setup
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

io.on("connection", (socket) => {
  socket.on("joinUser", (userId) => {
    if (userId) {
      socket.join(String(userId));
    }
  });

  socket.on("joinChat", (chatId) => {
    if (chatId) {
      socket.join(String(chatId));
    }
  });

  socket.on("sendMessage", (data) => {
    if (data && data.chatId) {
      // Emit to everyone in the chat room
      io.to(String(data.chatId)).emit("receiveMessage", data);

      // Also emit to the recipient's user room if provided
      if (data.recipientId) {
        io.to(String(data.recipientId)).emit("receiveMessage", data);
      }
    }
  });

  socket.on("disconnect", () => {});
});

if (!process.env.VERCEL) {
  server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

export default app;
