import { Link } from "react-router-dom";

const AdminNav = () => (
  <nav className="admin-nav">
    <Link to="/admin">Dashboard</Link>
    <Link to="/admin/analytics">Analytics</Link>
    <Link to="/admin/users">Users</Link>
    <Link to="/admin/categories">Categories</Link>
    <Link to="/admin/transactions">Transactions</Link>
  </nav>
);

export default AdminNav;
