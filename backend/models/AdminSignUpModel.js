import mongoose from "mongoose";

const adminSignupSchema = new mongoose.Schema({
  _id: ObjectId,
  name: String, // Admin full name
  email: String, // Unique admin email
  password: String, // Hashed password (never store plain text)
  createdAt: Date, // Auto timestamp
  updatedAt: Date, // Auto timestamp
});

const adminSignup = new mongoose.model('AdminSchema', adminSignupSchema);

export default adminSignup;