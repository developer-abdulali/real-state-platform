import dotenv from "dotenv";
import mongoose from "mongoose";

dotenv.config();

let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

const ConnectDB = async () => {
  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    cached.promise = mongoose.connect(process.env.MONGODB_URI).then((m) => m);
  }

  try {
    cached.conn = await cached.promise;
    console.log("MongoDB connected Successfully");
    return cached.conn;
  } catch (error) {
    cached.promise = null;
    console.log("MongoDB connection failed", error);
    throw error;
  }
};

export default ConnectDB;
