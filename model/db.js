import mongoose from "mongoose";
import dotenv from "dotenv";

const connectDB = async (res, req) =>{
    try {
        await mongoose.connect(process.env.MONGO_DB_CONNECTION_STRING);
        console.log("MongoDB Connected");
        
    } catch (error) {
        console.error("DataBase connection failed");
        console.error(error.message);
        process.exit(1);
    }
}

export default connectDB;