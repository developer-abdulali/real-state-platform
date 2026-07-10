import dotenv from "dotenv"
import mongoose from "mongoose"

dotenv.config()

const ConnectDB =async()=>{
    try {
        await mongoose.connect(process.env.MONGODB_URI)
        console.log("MongoDB connected Successfully")
    } catch (error) {
        console.log("MongoDB connection failed",error)
    }
}

export default ConnectDB