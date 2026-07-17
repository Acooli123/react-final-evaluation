import { Routes, Route, Link } from "react-router-dom";
import Counter from "./components/Counter";
import ProductCatalog from "./components/ProductCatalog";
import StudentManagement from "./components/StudentManagement";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <>
      <nav style={{ textAlign: "center", marginTop: "10px" }}>
        <Link to="/" style={{ margin: "0 5px" }}>Home</Link>
        <Link to="/dashboard" style={{ margin: "0 5px" }}>Dashboard</Link>
        <Link to="/profile" style={{ margin: "0 5px" }}>Profile</Link>
      </nav>
      <Routes>
        <Route path="/" element={<><Counter /><ProductCatalog /><StudentManagement /></>} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;