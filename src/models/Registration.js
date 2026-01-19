import mongoose from "mongoose";

const registrationSchema = new mongoose.Schema({
  userName: String,
  email: String,
  eventId: String
});

export default mongoose.model("Registration", registrationSchema);
