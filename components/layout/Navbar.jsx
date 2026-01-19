const Navbar = ({ isAdmin, onLogout }) => {
  return (
    <nav
      style={{
        height: "60px",
        background: "#1e293b",
        color: "white",
        display: "flex",
        alignItems: "center",
        padding: "0 20px",
      }}
    >
      <h2>Dashboard</h2>

      <div style={{ marginLeft: "auto" }}>
        {isAdmin && <span style={{ marginRight: "15px" }}>Admin</span>}
        <button
          onClick={onLogout}
          style={{ background: "red", color: "white" }}
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
