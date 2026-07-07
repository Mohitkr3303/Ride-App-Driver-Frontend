import "./App.css";
import { Routes, Route } from "react-router-dom";

import DriverHome from "./pages/DriverHome";
import Register from "./pages/Register";
import Login from "./pages/Login";
import VehicleManagement from "./pages/VehicleManagement";
import DriverProfile from "./pages/DriverProfile";
import MyRide from "./pages/MyRide";

import NavBar from "./components/NavBar";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <>
      <NavBar />

      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<DriverHome />} />
          <Route path="/VehicleManagement" element={<VehicleManagement />} />
          <Route path="/driverProfile" element={<DriverProfile />} />
          <Route path="/myRide" element={<MyRide />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;