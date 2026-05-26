import { useEffect, useState } from "react";

import API from "../services/api";

import DashboardLayout from "../layouts/DashboardLayout";

function Vehicles() {
  const [vehicles, setVehicles] = useState([]);

  const [formData, setFormData] = useState({
    plateNumber: "",
    model: "",
    type: "",
    year: "",
  });

  const fetchVehicles = async () => {
    try {
      const res = await API.get("/vehicles");

      setVehicles(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchVehicles();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/vehicles", formData);

      fetchVehicles();

      setFormData({
        plateNumber: "",
        model: "",
        type: "",
        year: "",
      });
    } catch (error) {
      console.log(error);
    }
  };

  const deleteVehicle = async (id) => {
    try {
      await API.delete(`/vehicles/${id}`);

      fetchVehicles();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <DashboardLayout>

      <div className="flex justify-between items-center mb-8">

        <h1 className="text-4xl font-bold text-purple-500">
          Vehicles
        </h1>

      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-[#1a1a2e] p-6 rounded-2xl border border-purple-800 mb-10 grid grid-cols-4 gap-4"
      >

        <input
          type="text"
          name="plateNumber"
          placeholder="Plate Number"
          value={formData.plateNumber}
          onChange={handleChange}
          className="bg-[#111827] border border-gray-700 rounded-xl px-4 py-3 outline-none focus:border-purple-500"
        />

        <input
          type="text"
          name="model"
          placeholder="Model"
          value={formData.model}
          onChange={handleChange}
          className="bg-[#111827] border border-gray-700 rounded-xl px-4 py-3 outline-none focus:border-purple-500"
        />

        <input
          type="text"
          name="type"
          placeholder="Type"
          value={formData.type}
          onChange={handleChange}
          className="bg-[#111827] border border-gray-700 rounded-xl px-4 py-3 outline-none focus:border-purple-500"
        />

        <input
          type="number"
          name="year"
          placeholder="Year"
          value={formData.year}
          onChange={handleChange}
          className="bg-[#111827] border border-gray-700 rounded-xl px-4 py-3 outline-none focus:border-purple-500"
        />

        <button
          className="col-span-4 bg-purple-600 hover:bg-purple-700 py-3 rounded-xl font-semibold transition"
        >
          Add Vehicle
        </button>

      </form>

      <div className="bg-[#1a1a2e] rounded-2xl border border-purple-800 overflow-hidden">

        <table className="w-full">

          <thead className="bg-[#22223b]">

            <tr>

              <th className="text-left p-4">
                Plate
              </th>

              <th className="text-left p-4">
                Model
              </th>

              <th className="text-left p-4">
                Type
              </th>

              <th className="text-left p-4">
                Year
              </th>

              <th className="text-left p-4">
                Action
              </th>

            </tr>

          </thead>

          <tbody>

            {vehicles.map((vehicle) => (
              <tr
                key={vehicle._id}
                className="border-t border-gray-800"
              >

                <td className="p-4">
                  {vehicle.plateNumber}
                </td>

                <td className="p-4">
                  {vehicle.model}
                </td>

                <td className="p-4">
                  {vehicle.type}
                </td>

                <td className="p-4">
                  {vehicle.year}
                </td>

                <td className="p-4">

                  <button
                    onClick={() =>
                      deleteVehicle(vehicle._id)
                    }
                    className="bg-slate-600 hover:bg-slate-500 px-4 py-2 rounded-lg"
                  >
                    Delete
                  </button>

                </td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </DashboardLayout>
  );
}

export default Vehicles;