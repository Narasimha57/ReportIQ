import mongoose from "mongoose";

const eventTypeSchema = new mongoose.Schema({
  _id: ObjectId("6733fae4ab1c2d98a2bc2222"), //objectId
  eventTitle: "Quarterly Strategy Discussion", //String
  companyName: "Asterix Labs", //String
  companyLogo: "https://example.com/logos/asterix.png",
  eventType: "Board Meeting", //string
  eventDate: ISODate("2025-11-12T00:00:00Z"),
  eventIcon: "briefcase", //string
  description: "A strategic meeting to review quarterly goals and progress.", //string
  content: "",  //string
  createdAt: ISODate("2025-11-12T08:00:00Z"),
  updatedAt: ISODate("2025-11-12T08:00:00Z"),
});

const eventSchema = new mongoose.model("AdminSchema", eventTypeSchema);

export default eventSchema;
