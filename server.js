
import dns from "node:dns";
dns.setServers(["1.1.1.1", "8.8.8.8"]);

import express, { json } from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./database/db.js";

dotenv.config();

const app = express()

const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get("/",  (req, res) =>{
    res.json({
        message: "Welcome To Backend Task"
    });    
});

connectDB();

app.listen(port,()=>{
    console.log(`App is running ${port}`);
    
})



