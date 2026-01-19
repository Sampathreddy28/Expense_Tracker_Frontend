import { NavLink } from "react-router-dom";

const Sidebar = () => {
  const role = localStorage.getItem("role");

  const userMenu = [
    { label: "Dashboard", path: "/user/dashboard" },
    { label: "Transactions", path: "/user/transactions" },
    { label: "Analytics", path: "/user/analytics" },
  ];

  const adminMenu = [
    { label: "Dashboard", path: "/admin/dashboard" },
    { label: "Users", path: "/admin/users" },
    { label: "Categories", path: "/admin/categories" },
    { label: "Transactions", path: "/admin/transactions" },
    { label: "Analytics", path: "/admin/analytics" },
  ];

  const menu = role === "ROLE_ADMIN" ? adminMenu : userMenu;

  return (
    <aside
      style={{
        width: "220px",
        padding: "1rem",
        borderRight: "1px solid #ddd",
        background: "#f8fafc",
      }}
    >
      <h3 style={{ marginBottom: "1rem" }}>
        {role === "ROLE_ADMIN" ? "Admin Panel" : "Expense Tracker"}
      </h3>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {menu.map((item) => (
          <li key={item.path} style={{ marginBottom: "10px" }}>
            <NavLink
              to={item.path}
              style={({ isActive }) => ({
                textDecoration: "none",
                fontWeight: isActive ? "bold" : "normal",
                color: isActive ? "#2563eb" : "#111",
              })}
            >
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default Sidebar;
