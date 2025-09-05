// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// export default function Signup() {
//   const navigate = useNavigate();
//   const [role, setRole] = useState("user"); // user or admin
//   const [name, setName] = useState("");
//   const [mobile, setMobile] = useState("");

//   const handleSignup = () => {
//     if (!name || mobile.length !== 10) {
//       alert("Please fill all fields properly (10-digit mobile).");
//       return;
//     }

//     // Save user/admin in localStorage for demo
//     localStorage.setItem(
//       "user",
//       JSON.stringify({ role, name, mobile })
//     );

//     alert("✅ Signup successful. Please login now.");
//     navigate("/login");
//   };

//   return (
//     <main className="p-6 max-w-sm mx-auto text-center">
//       <h2 className="text-2xl font-bold mb-4">Signup</h2>

//       <select
//         value={role}
//         onChange={(e) => setRole(e.target.value)}
//         className="mb-4"
//       >
//         <option value="user">User</option>
//         <option value="admin">Admin</option>
//       </select>

//       <input
//         type="text"
//         placeholder="Full Name"
//         className="mb-4"
//         value={name}
//         onChange={(e) => setName(e.target.value)}
//       />
//       <input
//         type="tel"
//         placeholder="Mobile number"
//         className="mb-4"
//         value={mobile}
//         onChange={(e) => setMobile(e.target.value)}
//       />

//       <button className="btn" onClick={handleSignup}>
//         Signup
//       </button>
//     </main>
//   );
// }

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const navigate = useNavigate();

  const handleSignup = () => {
    if (!name || mobile.length !== 10) {
      alert("Fill all fields properly");
      return;
    }
    localStorage.setItem("user", JSON.stringify({ name, mobile }));
    alert("✅ Signup successful. You can now login.");
    navigate("/login");
  };

  return (
    <main style={{ padding: "60px 20px", background: "#f5f9fc", minHeight: "80vh", display: "flex", justifyContent: "center", alignItems: "center" }}>
      <div style={{ maxWidth: "400px", width: "100%", background: "#fff", padding: "32px", borderRadius: "12px", boxShadow: "0 4px 16px rgba(0,0,0,0.1)" }}>
        <h2 style={{ fontSize: "24px", fontWeight: 700, color: "#111827", marginBottom: "24px", textAlign: "center" }}>Signup</h2>

        <div style={{ marginBottom: "16px" }}>
          <label style={{ display: "block", marginBottom: "4px", fontWeight: 600, color: "#111827" }}>Full Name</label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter full name" style={{ width: "100%", padding: "10px", borderRadius: "8px", border: "1px solid #d1d5db" }} />
        </div>

        <div style={{ marginBottom: "24px" }}>
          <label style={{ display: "block", marginBottom: "4px", fontWeight: 600, color: "#111827" }}>Mobile Number</label>
          <input type="tel" value={mobile} onChange={(e) => setMobile(e.target.value)} placeholder="Enter 10-digit number" style={{ width: "100%", padding: "10px", borderRadius: "8px", border: "1px solid #d1d5db" }} />
        </div>

        <button onClick={handleSignup} style={{ width: "100%", padding: "12px", background: "#22c55e", color: "#fff", borderRadius: "8px", fontWeight: 600 }}>
          Signup
        </button>
      </div>
    </main>
  );
}
