// import React, { useEffect, useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { readSessions } from "../lib/storage";

// export default function KycOptions() {
//   const [sessions, setSessions] = useState([]);
//   const navigate = useNavigate();

//   useEffect(() => {
//     setSessions(readSessions());
//   }, []);

//   return (
//     <section>
//       <div className="card">
//         <h2 className="h2">Choose KYC Method</h2>
//         <div className="grid">
//           <Link to="/upload" className="tile center">Document Upload (Aadhaar/PAN/DL)</Link>
//           <Link to="/face" className="tile center">Selfie & Face Check</Link>
//           <div className="tile">
//             <h3 className="h3">DigiLocker</h3>
//             <p className="muted small">(Demo: redirect not implemented)</p>
//           </div>
//         </div>
//       </div>

//       {sessions.length > 0 && (
//         <div className="card">
//           <h2 className="h2">Your uploaded KYC items</h2>
//           {sessions.map((s) => (
//             <div key={s.id} className="card" style={{ display: "flex", gap: 12, alignItems: "center" }}>
//               {s.fileDataUrl ? (
//                 <img src={s.fileDataUrl} alt="preview" style={{ width: 100, height: 70, objectFit: "cover", borderRadius: 8 }} />
//               ) : (
//                 <div className="small muted">No preview</div>
//               )}
//               <div style={{ flex: 1 }}>
//                 <div><strong>Method:</strong> {s.method}</div>
//                 <div className="small muted">{s.status}</div>
//               </div>
//               <Link to={`/result/${s.id}`} className="btn ghost">View Result</Link>
//             </div>
//           ))}
//         </div>
//       )}
//     </section>
//   );
// }


import React from "react";
import { Link } from "react-router-dom";

export default function KycOptions() {
  return (
    <section style={{ padding: "60px 20px", background: "#f5f9fc", minHeight: "80vh" }}>
      <div style={{ maxWidth: "600px", margin: "0 auto" }}>
        <h2 style={{ fontSize: "28px", fontWeight: 700, color: "#111827", marginBottom: "24px", textAlign: "center" }}>Choose KYC Method</h2>
        <div style={{ display: "grid", gap: "16px", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))" }}>
          <Link to="/upload" style={{ background: "#3b82f6", color: "#fff", borderRadius: "12px", padding: "24px", fontWeight: 600, textAlign: "center", textDecoration: "none" }}>
            Document Upload <br />(Aadhaar/PAN/DL)
          </Link>
          <Link to="/face" style={{ background: "#22c55e", color: "#fff", borderRadius: "12px", padding: "24px", fontWeight: 600, textAlign: "center", textDecoration: "none" }}>
            Selfie & Face Check
          </Link>
          <div style={{ background: "#e0f2fe", color: "#111827", borderRadius: "12px", padding: "24px", fontWeight: 600, textAlign: "center" }}>
            DigiLocker
            <p style={{ fontSize: "13px", color: "#4b5563", marginTop: "8px" }}>(Demo: redirect not implemented)</p>
          </div>
        </div>
      </div>
    </section>
  );
}
