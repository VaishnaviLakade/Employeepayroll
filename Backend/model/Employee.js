import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema(
  {
    employeeID: { type: String, required: true, unique: true }, // short human-readable ID
    name: { type: String, required: true },
    salary: { type: Number, required: true },
    faceImage: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.model("Employee", employeeSchema);
