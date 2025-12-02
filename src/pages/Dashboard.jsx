// dashboard
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

export default function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (!user) {
      navigate("/signIn"); 
    }
  }, [user]);

  if (!user) return null;

  return (
    <div>
      <h1>Dashboard</h1>
      <p>Selamat datang, {user.username}!</p>

      <button
        onClick={() => {
          localStorage.removeItem("user");
          navigate("/");
        }}
      >
        Logout
      </button>
    </div>
  );
}