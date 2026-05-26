const mongoose = require("mongoose");

const tripSchema = new mongoose.Schema(
  {
    driver: String,
    vehicle: String,

    from: String,
    to: String,

    distance: Number,
    cost: Number,

    departureDate: String,

    status: {
      type: String,
      default: "Pending",
    },
    userId: {
  type: String,
  required: true,
},
  },
  { timestamps: true }
);

module.exports = mongoose.model("Trip", tripSchema);