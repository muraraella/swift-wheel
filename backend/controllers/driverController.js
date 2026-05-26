const Driver = require("../models/Driver");

// GET ONLY USER DATA
const getDrivers = async (req, res) => {
  const drivers = await Driver.find({
    userId: req.userId,
  });

  res.json(drivers);
};

// CREATE
const createDriver = async (req, res) => {
  try {
    const driver = await Driver.create(req.body);
    res.status(201).json(driver);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// UPDATE
const updateDriver = async (req, res) => {
  try {
    const driver = await Driver.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(driver);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE
const deleteDriver = async (req, res) => {
  try {
    await Driver.findByIdAndDelete(req.params.id);
    res.json({ message: "Driver deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  getDrivers,
  createDriver,
  updateDriver,
  deleteDriver,
};