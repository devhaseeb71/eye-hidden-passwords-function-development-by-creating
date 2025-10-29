import React, { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import "./App.css";
function App() {
  const [show, setShow] = useState(false);
  const [password, setPassword] = useState("");

  return (
    <div>
      <input
        type={show ? "text" : "password"}
        placeholder="Enter password"
        value={password}
        className="input-val"
        onChange={(e) => setPassword(e.target.value)}
      />
      <button className="btn" onClick={() => setShow(!show)}>
        {show ? <FaEyeSlash /> : <FaEye />}
      </button>
    </div>
  );
}

export default App;