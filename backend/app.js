import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import { connectDb } from './config/db.js';
import cors from 'cors'
import stateRoutes from './routes/stateRoutes.js'
import cookieParser from 'cookie-parser'
const app=express();
app.use(express.json());
app.use(cors({
  origin: process.env.SECRET_USER,
  credentials: true
}));
app.use(cookieParser());
app.use("/user",stateRoutes)
async function serverStart(){
  try{
await connectDb();
app.listen(process.env.PORT,()=>{
  console.log("server start")
})
  }catch(error){
    console.log(error);
  }
}
serverStart();