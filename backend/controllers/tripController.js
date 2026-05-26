const Trip = require("../models/Trip");

// GET ONLY USER DATA
const getTrips = async (req, res) => {
  const trips = await Trip.find({
    userId: req.userId,
  });

  res.json(trips);
};

const createTrip = async (req, res) => {
  try {
    const trip = await Trip.create(req.body);
    res.status(201).json(trip);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// GET REPORT BY DATE
const getTripsReport = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;

    const trips = await Trip.find({
      departureDate: {
        $gte: startDate,
        $lte: endDate,
      },
    });

    res.json(trips);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  ...module.exports,
  getTripsReport,
  getTrips, createTrip
};
