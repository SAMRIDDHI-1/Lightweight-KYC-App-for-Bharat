
// import React from "react";
// import { Link } from "react-router-dom";

// export default function Home() {
//   return (
//     <section style={{ padding: "40px 20px", textAlign: "center", minHeight: "80vh", background: "#f5f9fc" }}>
//       <div style={{
//         maxWidth: "480px",
//         margin: "0 auto",
//         padding: "30px",
//         background: "#fff",
//         borderRadius: "12px",
//         boxShadow: "0 8px 24px rgba(0,0,0,0.1)"
//       }}>
//         <h1 style={{ fontSize: "32px", fontWeight: "700", marginBottom: "16px", color: "#111827" }}>
//           Fast KYC for Bharat — Demo
//         </h1>
//         <p style={{ color: "#6b7280", marginBottom: "24px" }}>
//           Works offline, low bandwidth, clear guidance in local languages.
//         </p>
//         <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
//           <Link to="/login" style={{
//             padding: "12px 0",
//             background: "#22c55e",
//             color: "#fff",
//             borderRadius: "8px",
//             fontWeight: 600,
//             textDecoration: "none"
//           }}>Login</Link>
//           <Link to="/signup" style={{
//             padding: "12px 0",
//             background: "#3b82f6",
//             color: "#fff",
//             borderRadius: "8px",
//             fontWeight: 600,
//             textDecoration: "none"
//           }}>Signup</Link>
//         </div>
//       </div>
//     </section>
//   );
// }

import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section style={{ padding: "60px 20px", background: "#f5f9fc", minHeight: "80vh" }}>
      <div style={{ maxWidth: "800px", margin: "0 auto", textAlign: "center" }}>
        <div style={{ background: "#fff", padding: "32px", borderRadius: "12px", boxShadow: "0 4px 16px rgba(0,0,0,0.1)" }}>
          <h1 style={{ fontSize: "32px", fontWeight: 700, color: "#000", marginBottom: "16px" }}>
            Fast KYC for Bharat — Demo
          </h1>
          <p style={{ fontSize: "16px", color: "#000", marginBottom: "24px" }}>
            Works offline, low bandwidth, clear guidance in local languages.
          </p>

          <div style={{ display: "flex", justifyContent: "center", gap: "12px", flexWrap: "wrap" }}>
            <Link to="/login" style={{ padding: "12px 20px", background: "#3b82f6", color: "#fff", borderRadius: "8px", fontWeight: 600, textDecoration: "none" }}>
              Login
            </Link>
            <Link to="/signup" style={{ padding: "12px 20px", background: "#22c55e", color: "#fff", borderRadius: "8px", fontWeight: 600, textDecoration: "none" }}>
              Signup
            </Link>
          </div>
        </div>

        <div style={{ background: "#fff", padding: "24px", borderRadius: "12px", boxShadow: "0 4px 16px rgba(0,0,0,0.1)", marginTop: "32px" }}>
          <h2 style={{ fontSize: "24px", fontWeight: 700, color: "#000", marginBottom: "16px" }}>How it works</h2>
          <div style={{ display: "grid", gap: "12px", gridTemplateColumns: "1fr", textAlign: "center" }}>
            <div style={{ padding: "16px", borderRadius: "10px", background: "#f0f9ff" }}>
              <h3 style={{ fontSize: "18px", fontWeight: 600, color: "#000" }}>Capture</h3>
              <p style={{ color: "#000" }}>Document photo & selfie using device camera or upload a file.</p>
            </div>
            <div style={{ padding: "16px", borderRadius: "10px", background: "#f0fdf4" }}>
              <h3 style={{ fontSize: "18px", fontWeight: 600, color: "#000" }}>Offline Queue</h3>
              <p style={{ color: "#000" }}>Saved locally and synced when network is available.</p>
            </div>
            <div style={{ padding: "16px", borderRadius: "10px", background: "#eff6ff" }}>
              <h3 style={{ fontSize: "18px", fontWeight: 600, color: "#000" }}>Admin Console</h3>
              <p style={{ color: "#000" }}>Admins can review queued sessions and mark pass/fail.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
