import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/employeeDB");
    console.log("MongoDB Connected...");
  } catch (error) {
    console.error("DB connection error", error);
    process.exit(1);
  }
};

export default connectDB;
