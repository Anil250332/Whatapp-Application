import mongoose from "mongoose";
import env from "../config/env.js";
import logger from "../config/logger.js";

export default async function connectDB() {
    try {
        await mongoose.connect(env.MONGODB_URI);
        logger.info("Connected to MongoDB");
    } catch (error) {
        logger.error("Error connecting to MongoDB", error);
        process.exit(1);
    }
}