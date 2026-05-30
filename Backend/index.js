import express from "express"
import dotenv from "dotenv"
import {dbConnection} from "./config/db.js"
import authRouter from "./routers/authRoute.js"
import cookieParser from "cookie-parser"
import cors from "cors";
import userRouter from "./routers/UserRoute.js"
import geminiResponse from "./gemini.js"
dotenv.config()

const app = express()
const port = process.env.PORT||5000
app.use(express.json())
app.use(cookieParser())
app.use(cors({
  origin: "http://localhost:5173", // 👈 frontend ka exact URL
  credentials: true                // 👈 allow cookies/tokens
}))
app.use("/api/auth",authRouter)
app.use("/api/user",userRouter)

//gemini test
app.get("/", async (req,res)=>{
    const prompt = req.query.prompt
    const result = await geminiResponse(prompt)
    res.json(result)
})



app.listen(port,()=>{
    console.log(`server started at ${port}`)
}) 

dbConnection()