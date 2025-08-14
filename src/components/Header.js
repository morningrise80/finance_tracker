import React from "react";
import { useAuth } from "../context/AuthContext";

export const Header = () => {
  const { user, logout } = useAuth();
  return (
    <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
      <h1>Finance Tracker</h1>
      {user && (
        <div>
          <span style={{ marginRight: 12 }}>Hi, {user.name || user.email}</span>
          <button onClick={logout} className="btn">Logout</button>
        </div>
      )}
    </div>
  );
};
