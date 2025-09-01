import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

export const connectDB = async () => {

    try{
        await mongoose.connect(process.env.MONGO_URI);
     console.log("MONGODN CONNECT SUCCESSFULLY!");      
    }catch(error){
        console.error("Error connecting ro mongoDB",error);
        process.exit(1);//exit with failure
    }
};
