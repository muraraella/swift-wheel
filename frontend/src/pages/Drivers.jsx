import { useEffect, useState } from "react";
import API from "../services/api";
import DashboardLayout from "../layouts/DashboardLayout";

function Drivers() {
  const [drivers, setDrivers] = useState([]);

  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    licenseNumber: "",
    assignedVehicle: "",
  });

  const fetchDrivers = async () => {
    const res = await API.get("/drivers");
    setDrivers(res.data);
  };

  useEffect(() => {
    fetchDrivers();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // CREATE OR UPDATE
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editingId) {
      await API.put(`/drivers/${editingId}`, formData);
    } else {
      await API.post("/drivers", formData);
    }

    setFormData({
      name: "",
      phone: "",
      licenseNumber: "",
      assignedVehicle: "",
    });

    setEditingId(null);
    fetchDrivers();
  };

  // DELETE
  const handleDelete = async (id) => {
    await API.delete(`/drivers/${id}`);
    fetchDrivers();
  };

  // EDIT (fill form)
  const handleEdit = (driver) => {
    setFormData(driver);
    setEditingId(driver._id);
  };

  return (
    <DashboardLayout>
      <h1 className="text-4xl font-bold text-purple-500 mb-6">
        Drivers
      </h1>

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        className="bg-[#1a1a2e] p-6 rounded-2xl border border-purple-800 grid grid-cols-2 gap-4 mb-10"
      >
        <input
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          className="p-3 bg-[#111827] text-white rounded-xl"
        />

        <input
          name="phone"
          placeholder="Phone"
          value={formData.phone}
          onChange={handleChange}
          className="p-3 bg-[#111827] text-white rounded-xl"
        />

        <input
          name="licenseNumber"
          placeholder="License"
          value={formData.licenseNumber}
          onChange={handleChange}
          className="p-3 bg-[#111827] text-white rounded-xl"
        />

        <input
          name="assignedVehicle"
          placeholder="Vehicle"
          value={formData.assignedVehicle}
          onChange={handleChange}
          className="p-3 bg-[#111827] text-white rounded-xl"
        />

        <button className="col-span-2 bg-purple-600 p-3 rounded-xl font-bold">
          {editingId ? "Update Driver" : "Add Driver"}
        </button>
      </form>

      {/* LIST */}
      <div className="grid grid-cols-3 gap-6">
        {drivers.map((d) => (
          <div
            key={d._id}
            className="bg-[#1a1a2e] border border-purple-800 p-5 rounded-2xl"
          >
            <h2 className="text-xl text-purple-400 font-bold">
              {d.name}
            </h2>

            <p className="text-gray-300">📞 {d.phone}</p>
            <p className="text-gray-300">🪪 {d.licenseNumber}</p>
            <p className="text-gray-300">🚘 {d.assignedVehicle}</p>

            <div className="flex gap-3 mt-4">
              <button
                onClick={() => handleEdit(d)}
                className="bg-purple-600 px-3 py-1 rounded-lg"
              >
                Edit
              </button>

              <button
                onClick={() => handleDelete(d._id)}
                className="bg-slate-600 px-3 py-1 rounded-lg"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
}

export default Drivers;