// src/components/auth/Signup.jsx
import React, { useState, useRef, useEffect } from "react";
import { useDispatch } from "react-redux";
import { signup } from "../../redux/authslice";
import "./Auth.css";

export default function Signup({ onClose }) {
  const dispatch = useDispatch();
  const dialogRef = useRef(null);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (dialogRef.current) {
      dialogRef.current.showModal();
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(signup({ email, password }));
    handleClose();
  };

  const handleClose = () => {
    if (dialogRef.current) {
      dialogRef.current.close();
    }
    onClose();
  };

  return (
    <dialog ref={dialogRef} className="auth-dialog">
      <h2>Signup</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Signup</button>
      </form>
      <button onClick={handleClose} className="close-btn">
        Close
      </button>
    </dialog>
  );
}
