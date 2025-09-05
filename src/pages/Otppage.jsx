import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function OTPPage() {
  const [otp, setOTP] = useState("");
  const navigate = useNavigate();
  const correctOTP = "1234";

  const handleVerify = () => {
    const userType = sessionStorage.getItem("userType");
    if (otp === correctOTP) {
      if (userType === "user") navigate("/me");
      else if (userType === "admin") navigate("/admin");
      else alert("Unknown user type");
    } else {
      alert("Incorrect OTP");
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: "50px auto", padding: 20, border: "1px solid #ccc", borderRadius: 8 }}>
      <h2>Enter OTP</h2>
      <p>For testing, use <strong>1234</strong></p>
      <input
        type="text"
        value={otp}
        onChange={(e) => setOTP(e.target.value)}
        placeholder="Enter OTP"
        style={{ width: "100%", padding: 8, margin: "12px 0" }}
      />
      <button onClick={handleVerify} style={{ width: "100%", padding: 10 }}>
        Verify OTP
      </button>
    </div>
  );
}
