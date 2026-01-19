import { useEffect, useState } from "react";
import { securedFetch } from "../../api/api";
import AddTransaction from "./AddTransaction";

const UserDashboard = () => {
  const [balance, setBalance] = useState("Loading...");

  useEffect(() => {
    securedFetch("/api/transactions/balance")
      .then(data => setBalance(`₹${data.balance.toFixed(2)}`))
      .catch(() => setBalance("N/A"));
  }, []);

  return (
    <>
      <div style={{ border: "1px solid green", padding: "15px", marginBottom: "20px" }}>
        <h3>Current Balance</h3>
        <h1>{balance}</h1>
      </div>

      <AddTransaction />
    </>
  );
};

export default UserDashboard;
