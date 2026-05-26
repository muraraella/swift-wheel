import DashboardLayout from "../layouts/DashboardLayout";

function Dashboard() {
  const user = JSON.parse(
    localStorage.getItem("user")
  );

  return (
    <DashboardLayout>

      <h1 className="text-4xl font-bold text-purple-500">
        Dashboard
      </h1>

      <p className="text-gray-400 mt-2">
        Welcome back, {user?.name}
      </p>

      <div className="grid grid-cols-3 gap-6 mt-10">

        <div className="bg-[#1a1a2e] p-6 rounded-2xl border border-purple-800">
          <h2 className="text-gray-400">
            Total Vehicles
          </h2>

          <p className="text-4xl font-bold mt-4">
            12
          </p>
        </div>

        <div className="bg-[#1a1a2e] p-6 rounded-2xl border border-purple-800">
          <h2 className="text-gray-400">
            Active Vehicles
          </h2>

          <p className="text-4xl font-bold mt-4">
            8
          </p>
        </div>

        <div className="bg-[#1a1a2e] p-6 rounded-2xl border border-purple-800">
          <h2 className="text-gray-400">
            Drivers
          </h2>

          <p className="text-4xl font-bold mt-4">
            5
          </p>
        </div>

      </div>

    </DashboardLayout>
  );
}

export default Dashboard;