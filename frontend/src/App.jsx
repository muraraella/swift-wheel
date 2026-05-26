import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Vehicles from "./pages/Vehicles";
import Drivers from "./pages/Drivers";
import Trips from "./pages/Trips";
import Report from "./pages/Report";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Login />} />

        <Route
          path="/register"
          element={<Register />}
        />


<Route path="/report" element={<Report />} />

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />
        <Route path="/trips" element={<Trips />} />
        <Route
  path="/vehicles"
  element={<Vehicles />}
/>
<Route
  path="/drivers"
  element={<Drivers />}
/>

      </Routes>

    </BrowserRouter>
  );
}

export default App;