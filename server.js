import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/connectDB.js";
import connectCloudinary from "./config/cloudinary.js";

dotenv.config()

const port = process.env.PORT || 8000;

const app = express();

// middilewares
app.use(express.json())
app.use(cors())

// api endpoints

connectDB();
connectCloudinary();

app.listen(port, ()=>{
  console.log('server started on PORT:', port)
})