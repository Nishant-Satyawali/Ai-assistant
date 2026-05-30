import mongoose  from "mongoose"

export const dbConnection =async ()=>{
    try {
        await mongoose.connect(process.env.MONGODB_URL)
        console.log("DB connected")
    } catch (error) {
        console.log(`DataBase Connection failed !!! + ${error.message}`)   
    }
}  