import React, { useEffect, useState } from "react";
import "./SignUp.css";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const SignUp = () => {
  const [inputValue, setInputValue] = useState({
    userName: "",
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState({});
  const [success, setSuccess] = useState("");
  const navigate= useNavigate()
  const passwordShow = () => {
    setShowPassword(!showPassword);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setInputValue((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    let newErrors = {};

    if (!inputValue.userName.trim()) {
      newErrors.username = "Username is required";
    }

    if (!inputValue.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(inputValue.email)) {
      newErrors.email = "Invalid email format";
    }

    if (!inputValue.password) {
      newErrors.password = "Password is required";
    } else if (inputValue.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    return newErrors;
  };

  const Base_Url = "https://typescript-auth-d8zb.onrender.com/api/users";

  const handleSubmit = async (e) => {
    e.preventDefault(); 

    const validationErrors = validate();
    setError(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      try {
        const res = await axios.post(`${Base_Url}/signup`, inputValue, {
          headers: {
            "Content-Type": "application/json",
          },
        });

        console.log( res.data);
        setInputValue({ userName: "", email: "", password: "" });
           setTimeout(() => {
          navigate("/login");
        }, 1000);
      } catch (error) {
        console.error("Signup failed:", error);
      
      }
    }
  };

  useEffect(() => {
    const validateErrors = validate();
    setError(validateErrors);
  }, [inputValue]);

  return (
    <div className="mainBody">
      <div className="section1"></div>
      <div className="section2">
        <h1>Sign Up</h1>
        <p>Please fill in the form to create an account!</p>

        <form className="textsection" onSubmit={handleSubmit}>
          <div className="firstInput">
            <label>Username</label>
            <input
              type="text"
              name="userName"
              className={error.username ? "error-input" : ""}
              value={inputValue.userName}
              placeholder="Enter your username"
              onChange={handleChange}
            />
            {error.username && <p className="error-text">{error.username}</p>}
          </div>

          <div className="secondInput">
            <label>Email</label>
            <input
              type="email"
              name="email"
              className={error.email ? "error-input" : ""}
              value={inputValue.email}
              placeholder="Email"
              onChange={handleChange}
            />
            {error.email && <p className="error-text">{error.email}</p>}
          </div>

          <div className="thirdInput">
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
                placeholder="Enter Password"
                name="password"
                value={inputValue.password}
                className={error.password ? "error-input" : ""}
                onChange={handleChange}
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
            {error.password && <p className="error-text">{error.password}</p>}
          </div>

          <div className="btn">
            <button type="submit">Sign Up</button>
          </div>

          {success && <p className="success-text">{success}</p>}
        </form>
      </div>
    </div>
  );
};

export default SignUp;
