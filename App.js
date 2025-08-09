const express= require('express');
const cors= require('cors');
const dotenv=require('dotenv');
const connectDB= require('./config/db');
const fileRouter= require('./routes/file');

dotenv.config();

const app=express();
app.use(cors());
app.use(express.json());

connectDB();

app.use('/', fileRouter);

const PORT=process.env.PORT || 4000;
app.listen(PORT, ()=>{
    console.log("Server started running")
})