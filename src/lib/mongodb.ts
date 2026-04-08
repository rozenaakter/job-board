import mongoose from "mongoose";

const MONGODB_URL = process.env.MONGODB_URL!;
let cached = (global as any).mongodb || {connection:null, promise:null};
export async function connectDB() {
  if (cached.connection) return cached.connection
  cached.promise = mongoose.connect(MONGODB_URL)
  cached.connection = await cached.promise
  return cached.connection 

}
