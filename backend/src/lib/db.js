import mongoose from "mongoose"

export async function connetDB() {
    try {
        const mongoUri = process.env.MONGO_URL
        if(!mongoUri) {
            throw new Error('mongo uri is required')
        }

        const conn = await mongoose.connect(mongoUri) //conntecting to databse
        console.log("MongoDB connected", conn.connection.host)

    } catch(err) {
        console.log("DB connection error", err.message)
        process.exit(1) //failure
    }
}