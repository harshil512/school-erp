import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "../pages/auth/Login";
import Dashboard from "../pages/dashboard/Dashboard";
import Students from "../pages/students/Students";
import FeesReport from "../pages/reports/FeesReport";
import Attendance from "../pages/reports/Attendance";

import ProtectedRoute from "./ProtectedRoute";
import MainLayout from "../layout/MainLayout"; // 👈 IMPORTANT

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public */}
        <Route path="/" element={<Login />} />

        {/* Protected Layout */}
        <Route
          element={
            <ProtectedRoute>
              <MainLayout />
            </ProtectedRoute>
          }
        >
          {/* Dashboard */}
          <Route path="/dashboard" element={<Dashboard />} />

          {/* Students */}
          <Route
            path="/students"
            element={
              <ProtectedRoute role="admin">
                <Students />
              </ProtectedRoute>
            }
          />

          {/* 🔥 REPORTS GROUP (CLEAN WAY) */}
          <Route path="/reports">
            <Route
              path="fees"
              element={
                <ProtectedRoute role="admin">
                  <FeesReport />
                </ProtectedRoute>
              }
            />
            <Route
              path="attendance"
              element={
                <ProtectedRoute role="admin">
                  <Attendance />
                </ProtectedRoute>
              }
            />
          </Route>
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;