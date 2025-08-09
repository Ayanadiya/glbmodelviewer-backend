const mongoose=require('mongoose');
const dotenv= require('dotenv');
dotenv.config();
const mongodbURI=process.env.MONGODB_URI


const connectDB= async () =>{
    try {
        await mongoose.connect(mongodbURI);
        console.log("Database connected")
    } catch (error) {
        console.log('Database connection error,', error.message)
    }
}

module.exports= connectDB;