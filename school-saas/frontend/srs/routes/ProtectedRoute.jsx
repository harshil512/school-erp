import React from "react";
import { Navigate } from "react-router-dom";
import { getUser } from "../utils/decodeToken";

function ProtectedRoute({ children, role }) {
  const user = getUser();

  //  Not logged in
  if (!user) {
    return <Navigate to="/" replace />;
  }

  //  Role not match
  if (role && user.role !== role) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}

export default ProtectedRoute;