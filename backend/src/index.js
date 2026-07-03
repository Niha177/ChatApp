import express from 'express'
import cors from 'cors'
import { clerkMiddleware } from '@clerk/express'
import 'dotenv/config'
import {connetDB} from "./lib/db.js"
import User from "./models/user.model.js"

const app = express()
const PORT = process.env.PORT
const FRONTEND_URL = process.env.FRONTEND_URL

app.use(express.json()) //parse incoming json data from client
app.use(cors({origin: FRONTEND_URL, credentials:true}))
app.use(clerkMiddleware)

app.get("/health", (req,res) => {
   
    res.status(200).json({ok: true})
})

app.listen(PORT,() => {
    connetDB()
    console.log(`Server running port ${PORT}`)
})