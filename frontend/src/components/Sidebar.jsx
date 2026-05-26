import { Link, useNavigate } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();

    navigate("/");
  };

  return (
    <div className="w-64 min-h-screen bg-[#141427] border-r border-purple-900 p-6">

      <h1 className="text-3xl font-bold text-purple-500 mb-10">
        SwiftWheels
      </h1>

      <div className="flex flex-col gap-4">

        <Link
          to="/dashboard"
          className="flex items-center gap-3 bg-purple-600 px-4 py-3 rounded-xl hover:bg-purple-700 transition"
        >


          Dashboard
        </Link>

        <Link
          to="/vehicles"
          className="flex items-center gap-3 text-gray-300 hover:bg-[#1f1f35] px-4 py-3 rounded-xl transition"
        >
        

          Vehicles
        </Link>
        <Link
  to="/drivers"
  className="flex items-center gap-3 text-gray-300 hover:bg-[#1f1f35] px-4 py-3 rounded-xl transition"
>


  Drivers
</Link>
<Link
  to="/trips"
  className="flex items-center gap-3 text-gray-300 hover:bg-[#1f1f35] px-4 py-3 rounded-xl transition"
>
  Trips
</Link>
<Link
  to="/report"
  className="flex items-center gap-3 text-gray-300 hover:bg-[#1f1f35] px-4 py-3 rounded-xl transition"
>
  Report
</Link>

        <button
          onClick={logout}
          className="flex items-center gap-3 text-red-400 hover:bg-[#1f1f35] px-4 py-3 rounded-xl transition mt-10"
        >
    

          Logout
        </button>

      </div>
    </div>
  );
}

export default Sidebar;