import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Login() {
  const navigate = useNavigate();

  const [login, setLogin] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setLogin({ ...login, [e.target.name]: e.target.value });
  };

  const handleLogin = () => {
    API.post("/auth/login", login)
      .then((res) => {
        const role = res.data.role;

        if (role === "ADMIN") {
          navigate("/admin-dashboard");
        } else {
          navigate("/customer-dashboard");
        }
      })
      .catch((err) => {
        console.error(err);
        alert("Invalid Login");
      });
  };

  return (
    <div className="container mt-5">
      <h2>Login</h2>

      <input
        name="email"
        placeholder="Enter Email"
        className="form-control mb-2"
        onChange={handleChange}
      />

      <input
        type="password"
        name="password"
        placeholder="Enter Password"
        className="form-control mb-2"
        onChange={handleChange}
      />

      <button className="btn btn-primary" onClick={handleLogin}>
        Login
      </button>

      <p
        onClick={() => navigate("/signup")}
        style={{ cursor: "pointer", marginTop: "10px", color: "blue" }}
      >
        Don't have an account? Signup
      </p>
    </div>
  );
}

export default Login;