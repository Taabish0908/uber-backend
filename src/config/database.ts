import mongoose, { ConnectOptions } from "mongoose";

const connectToMongoDB = async () => {
  try {
    const { DB_NAME, MONGO_DB_URI_DEV } = process.env;
    const options: ConnectOptions = {
      dbName: DB_NAME,
    };
    const MONGO_DB_URI_TO_USE =
    await mongoose.connect(MONGO_DB_URI_DEV!, options);
  } catch (error: unknown) {
    if (error instanceof Error) {
      throw new Error(error.message || "Database connection failed");
    }

    console.error("Unknown error during MongoDB connection");
    throw new Error("Unknown error connecting to MongoDB");
  }
};
export default connectToMongoDB;
