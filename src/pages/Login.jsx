// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// export default function Login() {
//   const [role, setRole] = useState("user");
//   const [mobile, setMobile] = useState("");
//   const [otp, setOtp] = useState("");
//   const navigate = useNavigate();

//       const handleLogin = () => {
//     if (!mobile || mobile.length !== 10) {
//       alert("Enter a valid 10-digit mobile number");
//       return;
//     }


//     // For demo, OTP is always 1234
//     if (otp !== "1234") {
//       alert("Enter OTP 1234 for demo");
//       return;
//     }

//     if (role === "admin") {
//       navigate("/admin");
//     } else {
//       navigate("/kyc-options");
//     }
//   };

//   return (
//     <main style={{ padding: "60px 20px", background: "#f5f9fc", minHeight: "80vh", display: "flex", justifyContent: "center", alignItems: "center" }}>
//       <div style={{ maxWidth: "400px", width: "100%", background: "#fff", padding: "32px", borderRadius: "12px", boxShadow: "0 4px 16px rgba(0,0,0,0.1)" }}>
//         <h2 style={{ fontSize: "24px", fontWeight: 700, color: "#111827", marginBottom: "24px", textAlign: "center" }}>Login</h2>

//         <div style={{ marginBottom: "16px" }}>
//           <label style={{ display: "block", marginBottom: "4px", fontWeight: 600, color: "#111827" }}>Role</label>
//           <select value={role} onChange={(e) => setRole(e.target.value)} style={{ width: "100%", padding: "10px", borderRadius: "8px", border: "1px solid #d1d5db" }}>
//             <option value="user">User</option>
//             <option value="admin">Admin</option>
//           </select>
//         </div>

//         <div style={{ marginBottom: "16px" }}>
//           <label style={{ display: "block", marginBottom: "4px", fontWeight: 600, color: "#111827" }}>Mobile Number</label>
//           <input type="tel" value={mobile} onChange={(e) => setMobile(e.target.value)} placeholder="Enter 10-digit number" style={{ width: "100%", padding: "10px", borderRadius: "8px", border: "1px solid #d1d5db" }} />
//         </div>

//         <div style={{ marginBottom: "24px" }}>
//           <label style={{ display: "block", marginBottom: "4px", fontWeight: 600, color: "#111827" }}>OTP</label>
//           <input type="text" value={otp} onChange={(e) => setOtp(e.target.value)} placeholder="1234 (demo)" style={{ width: "100%", padding: "10px", borderRadius: "8px", border: "1px solid #d1d5db" }} />
//         </div>

//         <button onClick={handleLogin} style={{ width: "100%", padding: "12px", background: "#3b82f6", color: "#fff", borderRadius: "8px", fontWeight: 600 }}>
//           Login
//         </button>
//       </div>
//     </main>
//   );
// }






// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { FiPhone, FiLock, FiUser } from "react-icons/fi";

// export default function Login() {
//   const navigate = useNavigate();
//   const [role, setRole] = useState("user");
//   const [mobile, setMobile] = useState("");
//   const [otp, setOtp] = useState("");
//   const [step, setStep] = useState(1);

//   const handleSendOtp = () => {
//     if (mobile.length !== 10) {
//       alert("Enter a valid 10-digit mobile number");
//       return;
//     }
//     setStep(2);
//     alert("✅ OTP sent (use 1234 for demo)");
//   };

//   const handleVerifyOtp = () => {
//     if (otp !== "1234") {
//       alert("Invalid OTP");
//       return;
//     }
//     localStorage.setItem("user", JSON.stringify({ role, mobile }));
//     if (role === "admin") navigate("/admin");
//     else navigate("/kyc-options");
//   };

//   return (
//     <div className="min-h-screen bg-gray-100 flex flex-col">
//       {/* Top Navbar */}
//       <div className="flex justify-between items-center px-6 py-4 bg-gray-900 text-white">
//         <h1 className="text-lg font-bold">Fast KYC Demo</h1>
//         <div className="space-x-6">
//           <button onClick={() => navigate("/login")} className="hover:underline">
//             Login
//           </button>
//           <button onClick={() => navigate("/signup")} className="hover:underline">
//             Signup
//           </button>
//         </div>
//       </div>

//       {/* Centered Card */}
//       <div className="flex-1 flex items-center justify-center px-4">
//         <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">
//           <h2 className="text-2xl font-bold text-center mb-6">Login</h2>

//           {/* Role Selector */}
//           <div className="mb-4">
//             <label className="block text-gray-700 mb-1">Role</label>
//             <div className="flex items-center border rounded-lg px-3">
//               <FiUser className="text-gray-400 mr-2" />
//               <select
//                 value={role}
//                 onChange={(e) => setRole(e.target.value)}
//                 className="w-full py-2 outline-none"
//               >
//                 <option value="user">User</option>
//                 <option value="admin">Admin</option>
//               </select>
//             </div>
//           </div>

//           {/* Step 1: Mobile */}
//           {step === 1 && (
//             <>
//               <div className="mb-4">
//                 <label className="block text-gray-700 mb-1">Mobile Number</label>
//                 <div className="flex items-center border rounded-lg px-3">
//                   <FiPhone className="text-gray-400 mr-2" />
//                   <input
//                     type="tel"
//                     placeholder="Enter 10-digit number"
//                     value={mobile}
//                     onChange={(e) => setMobile(e.target.value)}
//                     className="w-full py-2 outline-none"
//                   />
//                 </div>
//               </div>
//               <button
//                 onClick={handleSendOtp}
//                 className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition"
//               >
//                 Send OTP
//               </button>
//             </>
//           )}

//           {/* Step 2: OTP */}
//           {step === 2 && (
//             <>
//               <div className="mb-4">
//                 <label className="block text-gray-700 mb-1">Enter OTP</label>
//                 <div className="flex items-center border rounded-lg px-3">
//                   <FiLock className="text-gray-400 mr-2" />
//                   <input
//                     type="text"
//                     placeholder="1234 (demo)"
//                     value={otp}
//                     onChange={(e) => setOtp(e.target.value)}
//                     className="w-full py-2 outline-none"
//                   />
//                 </div>
//               </div>
//               <button
//                 onClick={handleVerifyOtp}
//                 className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition"
//               >
//                 Login
//               </button>
//               <button
//                 onClick={() => setStep(1)}
//                 className="w-full mt-3 bg-gray-200 text-gray-700 py-2 rounded-lg font-medium hover:bg-gray-300 transition"
//               >
//                 Back
//               </button>
//             </>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }



import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiPhone, FiLock, FiUser } from "react-icons/fi";

export default function Login() {
  const navigate = useNavigate();
  const [role, setRole] = useState("user");
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState(1);

  const handleSendOtp = () => {
    if (mobile.length !== 10) {
      alert("Enter a valid 10-digit mobile number");
      return;
    }
    setStep(2);
    alert("✅ OTP sent (use 1234 for demo)");
  };

  const handleVerifyOtp = () => {
    if (otp !== "1234") {
      alert("Invalid OTP");
      return;
    }
    localStorage.setItem("user", JSON.stringify({ role, mobile }));
    if (role === "admin") navigate("/admin");
    else navigate("/kyc-options");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Navbar */}
      <div className="flex justify-between items-center px-6 py-4 bg-white shadow-md">
        <h1 className="text-lg font-bold text-green-600">Fast KYC Demo</h1>
        <div className="space-x-6">
          <button
            onClick={() => navigate("/login")}
            className="text-gray-600 hover:text-green-600 transition"
          >
            Login
          </button>
          <button
            onClick={() => navigate("/signup")}
            className="text-gray-600 hover:text-green-600 transition"
          >
            Signup
          </button>
        </div>
      </div>

      {/* Card */}
      <div className="flex-1 flex items-center justify-center px-4">
        <div className="bg-white border border-gray-200 shadow-lg rounded-2xl p-8 w-full max-w-md">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
            Welcome Back
          </h2>
          <p className="text-center text-gray-500 mb-6">
            Login to continue your KYC process
          </p>

          {/* Role */}
          <div className="mb-4">
            <label className="block text-gray-700 mb-1 font-medium">Role</label>
            <div className="flex items-center border rounded-lg px-3 bg-gray-50">
              <FiUser className="text-gray-400 mr-2" />
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full py-2 outline-none bg-transparent"
              >
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
            </div>
          </div>

          {/* Step 1 */}
          {step === 1 && (
            <>
              <div className="mb-4">
                <label className="block text-gray-700 mb-1 font-medium">
                  Mobile Number
                </label>
                <div className="flex items-center border rounded-lg px-3 bg-gray-50">
                  <FiPhone className="text-gray-400 mr-2" />
                  <input
                    type="tel"
                    placeholder="Enter 10-digit number"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    className="w-full py-2 outline-none bg-transparent"
                  />
                </div>
              </div>
              <button
                onClick={handleSendOtp}
                className="w-full bg-green-600 text-white py-2 rounded-lg font-semibold hover:bg-green-700 transition"
              >
                Send OTP
              </button>
            </>
          )}

          {/* Step 2 */}
          {step === 2 && (
            <>
              <div className="mb-4">
                <label className="block text-gray-700 mb-1 font-medium">
                  Enter OTP
                </label>
                <div className="flex items-center border rounded-lg px-3 bg-gray-50">
                  <FiLock className="text-gray-400 mr-2" />
                  <input
                    type="text"
                    placeholder="1234 (demo)"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    className="w-full py-2 outline-none bg-transparent"
                  />
                </div>
              </div>
              <button
                onClick={handleVerifyOtp}
                className="w-full bg-green-600 text-white py-2 rounded-lg font-semibold hover:bg-green-700 transition"
              >
                Login
              </button>
              <button
                onClick={() => setStep(1)}
                className="w-full mt-3 bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
              >
                Back
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
