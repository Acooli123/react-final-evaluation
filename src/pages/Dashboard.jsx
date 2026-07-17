import { useNavigate, Link } from "react-router-dom";

function Dashboard() {
  const username = localStorage.getItem("username") || "User";
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("username");
    navigate("/login", { replace: true });
  };

  const appTitle = import.meta.env.VITE_APP_TITLE

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>{appTitle}</h1>
      <p>Welcome, {username}!</p>
      <div>
        <Link to="/profile">Go to Profile</Link> |{" "}
        <button onClick={handleLogout}>Logout</button>
      </div>
    </div>
  );
}

export default Dashboard;
