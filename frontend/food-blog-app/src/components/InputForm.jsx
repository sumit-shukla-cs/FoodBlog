import React, { useState } from "react";
import axios from "axios";

export default function InputForm({ setIsOpen }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignUp, setIsSignUp] = useState(false);
  const [error, setError] = useState("");

  const handleOnSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const endpoint = isSignUp ? "signUp" : "login";

    const payload = isSignUp
      ? { name, phone, email, password } 
      : { email, password };

    try {
      const res = await axios.post(`http://localhost:5000/${endpoint}`, payload);
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      setIsOpen(false);
    } catch (err) {
      setError(err.response?.data?.error || "Something went wrong");
    }
  };

  return (
    <form className="form" onSubmit={handleOnSubmit}>
      <h3>{isSignUp ? "Sign Up" : "Login"}</h3>

      {isSignUp && (
        <>
          <div className="form-control">
        
            <input
              type="text"
              onChange={(e) => setName(e.target.value)}
              required placeholder="Name"
            />
          </div>
          <div className="form-control">
            
            <input
              type="tel"
              pattern="[0-9]{10}"
              onChange={(e) => setPhone(e.target.value)}
              required placeholder="Phone Number"
            />
          </div>
        </>
      )}

      <div className="form-control">
        
        <input
          type="email"
          onChange={(e) => setEmail(e.target.value)}
          required placeholder="Email"
        />
      </div>
      <div className="form-control">
        <input
          type="password"
          onChange={(e) => setPassword(e.target.value)}
          required placeholder="Password"
        />
      </div>

      <button type="submit">{isSignUp ? "Sign Up" : "Login"}</button>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <p onClick={() => setIsSignUp((pre) => !pre)}>
        {isSignUp ? "Already have an account" : "Create new account"}
      </p>
    </form>
  );
}