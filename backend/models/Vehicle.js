const mongoose = require("mongoose");

const vehicleSchema = new mongoose.Schema(
  {
    plateNumber: {
      type: String,
      required: true,
    },

    model: {
      type: String,
      required: true,
    },

    type: {
      type: String,
      required: true,
    },

    status: {
      type: String,
      default: "Active",
    },

    year: {
      type: Number,
      required: true,
    },
    userId: {
  type: String,
  required: true,
},
  },
  {
    timestamps: true,
  }
  

  
);

module.exports = mongoose.model(
  "Vehicle",
  vehicleSchema
);