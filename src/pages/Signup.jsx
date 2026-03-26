import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Signup() {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
    role: "CUSTOMER"
  });

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const signup = () => {
    API.post("/auth/signup", user)
      .then(() => {
        alert("Signup Success");
        navigate("/");
      })
      .catch((err) => {
        console.error(err);
        alert("Signup Failed");
      });
  };

  return (
    <div className="container mt-5">
      <h2>Signup</h2>

      <input
        name="name"
        className="form-control mb-2"
        placeholder="Enter Name"
        onChange={handleChange}
      />

      <input
        name="email"
        className="form-control mb-2"
        placeholder="Enter Email"
        onChange={handleChange}
      />

      <input
        type="password"
        name="password"
        className="form-control mb-2"
        placeholder="Enter Password"
        onChange={handleChange}
      />

      <button className="btn btn-success" onClick={signup}>
        Signup
      </button>

      <p
        onClick={() => navigate("/")}
        style={{ cursor: "pointer", marginTop: "10px", color: "blue" }}
      >
        Already have an account? Login
      </p>
    </div>
  );
}

export default Signup;