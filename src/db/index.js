
import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";
import dotenv from "dotenv"

dotenv.config()
const connectDB = async () => {
    try {
        console.log('process.env.MONGODB_URI: ', process.env.MONGODB_URI);
        const connectionInstance = await mongoose.connect(`${process.env.MONGODB_URI}`, { dbName: 'sample-database' })
        console.log(`mongodb connected ${connectionInstance.connection.host}`);
    } catch (error) {
        console.log("mongodb failed connect db databsefile", error);
        process.exit(1);
    }
}

export default connectDB;