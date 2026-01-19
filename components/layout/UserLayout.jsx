import { Outlet, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import { forceLogout } from "../../api/api";

const UserLayout = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    forceLogout();
    navigate("/login", { replace: true });
  };

  return (
    <div style={{ height: "100vh", display: "flex", flexDirection: "column" }}>
      <Navbar onLogout={handleLogout} />

      <div style={{ display: "flex", flex: 1 }}>
        <Sidebar />
        <main style={{ flex: 1, padding: "20px", overflowY: "auto" }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default UserLayout;
