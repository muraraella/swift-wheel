import { useEffect, useState } from "react";
import API from "../services/api";
import DashboardLayout from "../layouts/DashboardLayout";

function Trips() {
  const [trips, setTrips] = useState([]);
  const [drivers, setDrivers] = useState([]);
  const [vehicles, setVehicles] = useState([]);

  const locations = [
    "Nyabugogo",
    "Kimironko",
    "Remera",
    "Downtown",
    "Batsinda",
  ];

  const [formData, setFormData] = useState({
    driver: "",
    vehicle: "",
    from: "",
    to: "",
    departureDate: "",
    distance: 0,
    cost: 0,
  });

  const distanceMap = {
    "Nyabugogo-Kimironko": 7,
    "Nyabugogo-Remera": 5,
    "Nyabugogo-Downtown": 2,
    "Nyabugogo-Batsinda": 6,
    "Kimironko-Remera": 3,
    "Kimironko-Downtown": 6,
    "Kimironko-Batsinda": 4,
    "Remera-Downtown": 4,
    "Remera-Batsinda": 5,
    "Downtown-Batsinda": 7,
  };

  const fetchTrips = async () => {
    const res = await API.get("/trips");
    setTrips(res.data);
  };

  const fetchDrivers = async () => {
    const res = await API.get("/drivers");
    setDrivers(res.data);
  };

  const fetchVehicles = async () => {
    const res = await API.get("/vehicles");
    setVehicles(res.data);
  };

  useEffect(() => {
    fetchTrips();
    fetchDrivers();
    fetchVehicles();
  }, []);

  const calculateTrip = (from, to) => {
    if (!from || !to) return;

    const key1 = `${from}-${to}`;
    const key2 = `${to}-${from}`;

    const distance =
      distanceMap[key1] || distanceMap[key2] || 0;

    const cost = distance * 500;

    setFormData((prev) => ({
      ...prev,
      distance,
      cost,
    }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    const updated = {
      ...formData,
      [name]: value,
    };

    setFormData(updated);

    if (name === "from" || name === "to") {
      calculateTrip(
        name === "from" ? value : updated.from,
        name === "to" ? value : updated.to
      );
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await API.post("/trips", formData);

    setFormData({
      driver: "",
      vehicle: "",
      from: "",
      to: "",
      departureDate: "",
      distance: 0,
      cost: 0,
    });

    fetchTrips();
  };

  return (
    <DashboardLayout>
      <h1 className="text-4xl font-bold text-purple-500 mb-6">
        Trips
      </h1>

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        className="bg-[#1a1a2e] p-6 rounded-2xl border border-purple-800 grid grid-cols-2 gap-4 mb-10"
      >
        <select name="driver" onChange={handleChange} value={formData.driver} className="p-3 bg-[#111827] text-white rounded-xl">
          <option>Select Driver</option>
          {drivers.map((d) => (
            <option key={d._id} value={d.name}>
              {d.name}
            </option>
          ))}
        </select>

        <select name="vehicle" onChange={handleChange} value={formData.vehicle} className="p-3 bg-[#111827] text-white rounded-xl">
          <option>Select Vehicle</option>
          {vehicles.map((v) => (
            <option key={v._id} value={v.plateNumber}>
              {v.plateNumber}
            </option>
          ))}
        </select>

        <select name="from" onChange={handleChange} value={formData.from} className="p-3 bg-[#111827] text-white rounded-xl">
          <option>From</option>
          {locations.map((l) => (
            <option key={l} value={l}>{l}</option>
          ))}
        </select>

        <select name="to" onChange={handleChange} value={formData.to} className="p-3 bg-[#111827] text-white rounded-xl">
          <option>To</option>
          {locations.map((l) => (
            <option key={l} value={l}>{l}</option>
          ))}
        </select>

        <input type="date" name="departureDate" value={formData.departureDate} onChange={handleChange} className="p-3 bg-[#111827] text-white rounded-xl" />

        <input disabled value={`Distance: ${formData.distance} km`} className="p-3 bg-[#0f0f1a] text-gray-300 rounded-xl" />

        <input disabled value={`Cost: ${formData.cost} RWF`} className="p-3 bg-[#0f0f1a] text-gray-300 rounded-xl" />

        <button className="col-span-2 bg-purple-600 p-3 rounded-xl font-bold">
          Create Trip
        </button>
      </form>

      {/* LIST */}
      <div className="grid gap-6">
        {trips.map((t) => (
          <div key={t._id} className="bg-[#1a1a2e] p-5 rounded-2xl border border-purple-800">
            <h2 className="text-purple-400 font-bold text-xl">
              {t.driver} → {t.vehicle}
            </h2>

            <p className="text-gray-300">
              📍 {t.from} → {t.to}
            </p>

            <p className="text-gray-300">
              📅 {t.departureDate}
            </p>

            <p className="text-gray-300">
              📏 {t.distance} km
            </p>

            <p className="text-gray-300">
              💰 {t.cost} RWF
            </p>

            <span className="bg-yellow-500 text-black px-3 py-1 rounded-full text-sm">
              {t.status}
            </span>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
}

export default Trips;