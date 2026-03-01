import express from "express"
import mongoose from "mongoose"
import dotenv from "dotenv"
import {router} from "./routes/user.js"

dotenv.config()
const app = express()

app.use(express.json())

mongoose.connect(process.env.MONGO_URI as string) 
.then( ()=>{
    console.log("connected to mongoDB")
})
.catch((error) =>{
    console.log("connection error",error)
})

app.use("/users",router)

const port =8000;
app.listen(port,()=>{console.log("server running on port 8000")})