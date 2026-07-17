import { useNavigate, Link } from "react-router-dom";

function Profile() {
  const username = localStorage.getItem("username") || "User";
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("username");
    navigate("/login", { replace: true });
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>Profile</h1>
      <p>Username: {username}</p>
      <div>
        <Link to="/dashboard">Go to Dashboard</Link> |{" "}
        <button onClick={handleLogout}>Logout</button>
      </div>
    </div>
  );
}

export default Profile;
