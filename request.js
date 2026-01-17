
const mongoose = require("mongoose");

const requestSchema = new mongoose.Schema({
  citizenId: {
    type: String,
     required: true
  },

  wasteType: {
    type: String,
    enum: ["plastic", "organic", "metal", "general"],
    required: true
  },

  location: {
    latitude: {
      type: Number,
      required: true
       },
    longitude: {
      type: Number,
      required: true
    }
  },

  status: {
    type: String,
    enum: ["Pending", "Assigned", "Collected"],
    default: "Pending"
  },

  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Request", requestSchema);
