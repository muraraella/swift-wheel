const Vehicle = require("../models/Vehicle");


// GET ONLY USER DATA
const getVehicles = async (req, res) => {
  const vehicles = await Vehicle.find({
    userId: req.userId,
  });

  res.json(vehicles);
};


// CREATE VEHICLE
const createVehicle = async (req, res) => {
  try {
    const vehicle = await Vehicle.create(req.body);

    res.status(201).json(vehicle);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};



// DELETE VEHICLE
const deleteVehicle = async (req, res) => {
  try {
    await Vehicle.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Vehicle deleted",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getVehicles,
  createVehicle,
  deleteVehicle,
};