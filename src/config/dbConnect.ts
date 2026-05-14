import mongoose from "mongoose";


const URL: string = "mongodb+srv://ankanmal:ankanmal@cluster0.vbhr9pb.mongodb.net/?appName=Cluster0"
export async function dbConnect(): Promise<void> {
    try {
        await mongoose.connect(URL)
        console.log("Db Connected TS")
    } catch (error) {
        console.log("Error While Connecting DB", error)
    }
} 