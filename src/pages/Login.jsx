import React, { useState } from "react";
import "./Login.css";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [inputLogin, setInputLogin] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const passwordShow = () => {
    setShowPassword(!showPassword);
  };

  const Base_Url = "https://typescript-auth-d8zb.onrender.com/api/users";

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!inputLogin.email || !inputLogin.password) {
      setError("Email and password are required");
      return;
    }

    try {
      const res = await axios.post(`${Base_Url}/login`, inputLogin, {
        headers: { "Content-Type": "application/json" },
      });

      console.log("Login success:", res.data);

      setSuccess("Login successful!");
      setInputLogin({ email: "", password: "" });

      
      setTimeout(() => {
        navigate("/dashboard");
      }, 1000);
    } catch (err) {
      console.error("Login failed:", err.response?.data || err.message);
      setError(err.response?.data?.message || "Invalid credentials");
    }
  };

  return (
    <div className="mainBody">
      <div className="Login">
        <div className="welcomeSection">
          <img src="src/assets/curve.png" alt="" />
          <h1>Log In</h1>
        </div>

        <form onSubmit={handleLogin}>
          <div className="input1">
            <label>Email</label>
            <input
              type="email"
              placeholder="Email"
              value={inputLogin.email}
              onChange={(e) =>
                setInputLogin({ ...inputLogin, email: e.target.value })
              }
            />
          </div>

          <div className="input2">
            <label>Password</label>
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                width: "100%",
                backgroundColor: "azure",
              }}
            >
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={inputLogin.password}
                onChange={(e) =>
                  setInputLogin({ ...inputLogin, password: e.target.value })
                }
              />
              {showPassword ? (
                <FaRegEye
                  style={{ width: "40px", cursor: "pointer" }}
                  onClick={passwordShow}
                />
              ) : (
                <FaRegEyeSlash
                  style={{ width: "40px", cursor: "pointer" }}
                  onClick={passwordShow}
                />
              )}
            </div>
             {error && <p className="error-text">{error}</p>}
               {success && <p className="success-text">{success}</p>}
          </div>

          <div className="btn">
            <button type="submit">Log In</button>
          </div>

        
         
        </form>
      </div>
    </div>
  );
};

export default Login;
