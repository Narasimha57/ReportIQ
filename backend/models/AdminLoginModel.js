import mongoose from "mongoose";

const adminLoginSchema = new mongoose.Schema({
  _id: ObjectId,
  email: String, // Unique admin email
  password: String, // Hashed password (never store plain text)
  createdAt: Date, // Auto timestamp
  updatedAt: Date, // Auto timestamp
});

const adminLoginModel = new mongoose.model('AdminSchema', adminLoginSchema);

export default adminLoginModel;