const mongoose = require("mongoose");

const driverSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    licenseNumber: { type: String, required: true },
    assignedVehicle: { type: String, required: true },
    userId: {
  type: String,
  required: true,
},
  },
  { timestamps: true }
);

module.exports = mongoose.model("Driver", driverSchema);