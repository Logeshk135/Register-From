import { useState, useEffect } from "react";
import bgImage from "./assets/bgImage.jpg";

function App() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [isValid, setIsValid] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    validateField(name, value);
  };

  const validateField = (name, value) => {
    let error = "";

    if (name === "name" && value.trim() === "") {
      error = "Name is required";
    }

    if (name === "email") {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        error = "Invalid email address";
      }
    }

    if (name === "password" && value.length < 6) {
      error = "Password must be at least 6 characters";
    }

    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  useEffect(() => {
    const noErrors = Object.values(errors).every((e) => e === "");
    const filled = Object.values(form).every((f) => f !== "");
    setIsValid(noErrors && filled);
  }, [errors, form]);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Registration Successful");
    setForm({ name: "", email: "", password: "" });
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        fontFamily: "Arial",
      }}
    >

      {/* Glass Card */}
      <form
        onSubmit={handleSubmit}
        style={{
          width: "360px",
          padding: "30px",
          borderRadius: "15px",
          background: "rgba(255,255,255,0.15)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
          color: "black",
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: "20px", fontWeight: "bold" }}>
          Registration
        </h2>

        {/* Name */}
        <div style={{ marginBottom: "15px" }}>
          <label>Name</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            style={inputStyle}
          />
          {errors.name && <Error msg={errors.name} />}
        </div>

        {/* Email */}
        <div style={{ marginBottom: "15px" }}>
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            style={inputStyle}
          />
          {errors.email && <Error msg={errors.email} />}
        </div>

        {/* Password */}
        <div style={{ marginBottom: "20px", position: "relative" }}>
          <label>Password</label>

          <input
            type={showPassword ? "text" : "password"}
            name="password"
            value={form.password}
            onChange={handleChange}
            style={{
              ...inputStyle,
              paddingRight: "70px",
            }}
          />

          {/* Show / Hide Button */}
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            style={{
              position: "absolute",
              right: "10px",
              top: "42px",
              background: "transparent",
              border: "none",
              color: "black",
              fontSize: "12px",
              fontWeight: "bold",
              cursor: "pointer",
              letterSpacing: "0.5px",
            }}
          >
            {showPassword ? "HIDE" : "SHOW"}
          </button>

          {errors.password && <Error msg={errors.password} />}
        </div>


        {/* Submit */}
        <button
          type="submit"
          disabled={!isValid}
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "8px",
            border: "none",
            position: "relative",
            zIndex: 1,            
            background: isValid
              ? "linear-gradient(135deg,#667eea,#764ba2)"
              : "rgba(255,255,255,0.3)",
            color: "#fff",
            cursor: isValid ? "pointer" : "not-allowed",
            fontSize: "16px",
          }}
        >
          Register
        </button>
      </form>
    </div>
  );
}

/* Reusable styles */
const inputStyle = {
  width: "100%",
  padding: "10px",
  marginTop: "5px",
  borderRadius: "8px",
  border: "none",
  outline: "none",
  background: "rgba(255,255,255,0.25)",
  color: "#fff",
};

function Error({ msg }) {
  return <div style={{ color: "#ff4d4d", fontSize: "13px" }}>{msg}</div>;
}

export default App;
