import dns from "dns";
import mongoose from "mongoose";

// Force Google DNS — Reliance ISP blocks MongoDB's SRV lookups
dns.setServers(["8.8.8.8", "8.8.4.4"]);

export async function connectDB(uri: string): Promise<void> {
  try {
    await mongoose.connect(uri, { dbName: "hash" });
    console.log("[db] connected to MongoDB");
  } catch (err) {
    console.error("[db] connection failed", err);
    process.exit(1);
  }
}
