const express = require("express");

const {
  getTrips,
  createTrip,
  getTripsReport,
} = require("../controllers/tripController");

const router = express.Router();

router.get("/", getTrips);
router.post("/", createTrip);
router.get("/report", getTripsReport);

module.exports = router;