import { useState } from "react";
import API from "../services/api";
import DashboardLayout from "../layouts/DashboardLayout";

function Report() {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [trips, setTrips] = useState([]);

  const fetchReport = async () => {
    try {
      const res = await API.get(
        `/trips/report?startDate=${startDate}&endDate=${endDate}`
      );

      setTrips(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const totalCost = trips.reduce((sum, t) => sum + (t.cost || 0), 0);

  return (
    <DashboardLayout>
      <h1 className="text-4xl font-bold text-purple-500 mb-6">
        Trips Report
      </h1>

      {/* FILTER SECTION */}
      <div className="bg-[#1a1a2e] p-6 rounded-2xl border border-purple-800 mb-6 grid grid-cols-3 gap-4">
        <input
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          className="p-3 rounded-xl bg-[#111827] text-white"
        />

        <input
          type="date"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
          className="p-3 rounded-xl bg-[#111827] text-white"
        />

        <button
          onClick={fetchReport}
          className="bg-purple-600 rounded-xl font-bold"
        >
          Generate Report
        </button>
      </div>

      {/* SUMMARY */}
      <div className="bg-[#111827] p-4 rounded-xl mb-6 text-white">
        <p>Total Trips: {trips.length}</p>
        <p>Total Revenue: {totalCost} RWF</p>
      </div>

      {/* TABLE */}
      <div className="bg-[#1a1a2e] p-6 rounded-2xl border border-purple-800">
        <table className="w-full text-white">
          <thead>
            <tr className="text-purple-400">
              <th>Driver</th>
              <th>Vehicle</th>
              <th>From</th>
              <th>To</th>
              <th>Date</th>
              <th>Distance</th>
              <th>Cost</th>
            </tr>
          </thead>

          <tbody>
            {trips.map((t) => (
              <tr key={t._id} className="text-center border-t border-gray-700">
                <td>{t.driver}</td>
                <td>{t.vehicle}</td>
                <td>{t.from}</td>
                <td>{t.to}</td>
                <td>{t.departureDate}</td>
                <td>{t.distance} km</td>
                <td>{t.cost} RWF</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
}

export default Report;