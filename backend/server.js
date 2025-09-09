import express from "express"
import dotenv from "dotenv"
import connect from "./connectDB.js"
import userRouter from "./routes/userRouter.js"
import tastRouter from "./routes/taskRouter.js"

import cors from 'cors'

dotenv.config()
const app = express()
app.use(express.json())
app.use(cors());

app.use("/api/users",userRouter);      
app.use("/api/tasks",tastRouter);

connect()
app.listen(process.env.PORT,()=>{
    console.log("server started")
})