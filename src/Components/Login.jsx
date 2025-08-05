import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login({ setRole }) {
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const navigate = useNavigate();

  //Check session on component mount
  useEffect(() => {
    const storedRole = localStorage.getItem('role');
    if (storedRole === 'admin') {
      navigate('/admin');
    } else if (storedRole === 'user') {
      navigate('/user');
    }
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    // setFormData((prev) => ({
    // ...prev,
    setFormData({
      ...formData,
      [name]: value
    })
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    axios.post("https://lms-backend-7xz6.onrender.com/api/login", formData)
      .then((res) => {
        localStorage.setItem("id", res.data.id);
        localStorage.setItem("name", res.data.name);
        localStorage.setItem('role', res.data.role);
        setRole(res.data.role);
        alert(res.data.message);
        switch (res.data.role) {
          case 'user':
            navigate('/user');
            break;
          case 'admin':
            navigate('/admin');
            break;
        }

        if (res.data.role === "admin") {
          navigate("/admin");
        } else if (res.data.role === "user") {
          navigate("/user");
        } else {
          alert("Unknown role");
        }
      })
      .catch((err) => {
        console.error("Login error:", err);
        alert(
          err.response?.data?.message || "Something went wrong. Please try again."
        );
      });
  };

  const containerStyle = {
    height: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "linear-gradient(to right, #2c3e50, #3498db)"
  };

  const formStyle = {
    padding: "40px",
    borderRadius: "10px",
    backgroundColor: "#fff",
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
    width: "100%",
    maxWidth: "400px"
  };

  const inputStyle = {
    width: "100%",
    padding: "12px",
    margin: "10px 0",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "16px"
  };

  const buttonStyle = {
    width: "100%",
    padding: "12px",
    backgroundColor: "#3498db",
    color: "#fff",
    fontWeight: "bold",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "16px"
  };

  return (
    <div style={containerStyle}>
      <form style={formStyle} onSubmit={handleSubmit}>
        <h2 style={{ textAlign: "center", color: "#2c3e50" }}>Login</h2>
        <input
          type="email"
          name="email"
          placeholder="Enter email"
          value={formData.email}
          onChange={handleChange}
          style={inputStyle}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Enter password"
          value={formData.password}
          onChange={handleChange}
          style={inputStyle}
          required
        />
        <input type="submit" value="Login" style={buttonStyle} />
      </form>
    </div>
  );
}

export default Login;
