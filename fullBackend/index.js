import express from 'express'
import dotenv from 'dotenv'
import cors from "cors"



import routes from './routes/routes.js'
import user from './routes/userRoutes.js'
import { connectDB } from './database/db.js'


const app = express()
dotenv.config()


//database
connectDB()

//routing
app.use(cors())
app.use(express.json())// to make data readable 
app.use("/api",routes)
app.use("/api",user)

const PORT = process.env.PORT

app.listen(PORT,()=>{
    console.log(`server is running on PORT ${PORT}`);
})

