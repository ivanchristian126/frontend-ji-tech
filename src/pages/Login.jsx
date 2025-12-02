// login
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [message, setMessage] = useState(""); // untuk tampilkan pesan
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    fetch("http://localhost:8080/signIn", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    })
      .then((res) => res.json())
      .then((data) => {
        setLoading(false);

        if (data.success) {
          setMessage("Login berhasil!");


          localStorage.setItem("user", JSON.stringify(data.data));

          navigate("/dashboard");
        } else {
          setMessage(data.message || "Login gagal");
        }
      })
      .catch((err) => {
        setLoading(false);
        setMessage("Terjadi kesalahan server");
        console.error(err);
      });
  };

  return (
    <div>
      <h2>Login</h2>

      {message && <p>{message}</p>} {/* tampilkan pesan */}

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Username"
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit" disabled={loading}>
          {loading ? "Loading..." : "Login"}
        </button>
      </form>
    </div>
  );
}