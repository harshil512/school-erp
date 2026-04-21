import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { getUser } from "../../utils/decodeToken";
import menuConfig from "../../config/menuConfig";

function Sidebar() {
  const user = getUser();
  const location = useLocation();
  const [openMenu, setOpenMenu] = useState(null);

  const toggleMenu = (index) => {
    setOpenMenu(openMenu === index ? null : index);
  };

  return (
    <div
      style={{
        width: "230px",
        height: "100vh",
        background: "#111",
        color: "#fff",
        padding: "20px"
      }}
    >
      <h2 style={{ marginBottom: "30px" }}>🎓 School SaaS</h2>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {menuConfig.map((item, index) => {
          // 🔐 Role check
          if (!item.roles.includes(user?.role)) return null;

          const isActive = location.pathname === item.path;

          // 🔥 If has children (dropdown)
          if (item.children) {
            return (
              <li key={index} style={{ marginBottom: "10px" }}>
                <div
                  onClick={() => toggleMenu(index)}
                  style={{
                    cursor: "pointer",
                    display: "flex",
                    justifyContent: "space-between"
                  }}
                >
                  <span>{item.icon} {item.name}</span>
                  <span>{openMenu === index ? "▲" : "▼"}</span>
                </div>

                {/* Dropdown */}
                {openMenu === index && (
                  <ul style={{ marginTop: "10px", paddingLeft: "15px" }}>
                    {item.children.map((child, i) => {
                      const activeChild = location.pathname === child.path;

                      return (
                        <li key={i} style={{ marginBottom: "8px" }}>
                          <Link
                            to={child.path}
                            style={{
                              color: activeChild ? "#4CAF50" : "#ccc",
                              textDecoration: "none"
                            }}
                          >
                            ➤ {child.name}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </li>
            );
          }

          // 🔹 Normal menu
          return (
            <li key={index} style={{ marginBottom: "15px" }}>
              <Link
                to={item.path}
                style={{
                  color: isActive ? "#4CAF50" : "#fff",
                  textDecoration: "none"
                }}
              >
                {item.icon} {item.name}
              </Link>
            </li>
          );
        })}
      </ul>

      {/* User */}
      <div style={{ position: "absolute", bottom: "20px" }}>
        👤 {user?.role}
      </div>
    </div>
  );
}

export default Sidebar;