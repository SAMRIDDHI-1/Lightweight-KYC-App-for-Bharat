// import React, {useEffect, useState} from "react";
// import { readSessions, updateSession, removeSession } from "../lib/storage";

// export default function UserDashboard(){
//   const [sessions, setSessions] = useState([]);

//   useEffect(()=> setSessions(readSessions()), []);

//   const resend = (s) => {
//     // simulate sending: mark as pending -> processed
//     updateSession(s.id, {status:"syncing"});
//     setSessions(readSessions());
//     setTimeout(()=>{ updateSession(s.id, {status:"processed"}); setSessions(readSessions()); }, 1200);
//   };

//   return (
//     <section>
//       <div className="card">
//         <h2 className="h2">My KYC (Local Queue)</h2>
//         {sessions.length===0 ? <div className="muted">No items queued yet.</div> : (
//           <table className="table">
//             <thead><tr><th>Created</th><th>Method</th><th>File</th><th>Status</th><th></th></tr></thead>
//             <tbody>
//               {sessions.map(s => (
//                 <tr key={s.id}>
//                   <td style={{width:160}}>{new Date(s.createdAt).toLocaleString()}</td>
//                   <td>{s.method}</td>
//                   <td style={{width:140}}>{s.filename || (s.fileDataUrl? "selfie.jpg": "-")}</td>
//                   <td>{s.status}</td>
//                   <td>
//                     <button className="btn ghost" onClick={()=>resend(s)}>Retry</button>
//                     <button className="btn" style={{marginLeft:8}} onClick={()=>{ removeSession(s.id); setSessions(readSessions()); }}>Remove</button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         )}
//       </div>
//     </section>
//   );
// }


// import React, { useState } from "react";

// export default function UserDashboard() {
//   const [sessions, setSessions] = useState([
//     {
//       id: 1,
//       method: "upload",
//       filename: "doc.pdf",
//       createdAt: Date.now(),
//       status: "pending",
//       fields: { name: "John Doe", aadhaar: "1234", pan: "ABCDE1234F", voter: "VOTER123", dob: "1990-01-01" },
//     },
//     {
//       id: 2,
//       method: "face",
//       filename: null,
//       createdAt: Date.now(),
//       status: "processed",
//       fields: { name: "Jane Smith", aadhaar: "5678", pan: "FGHIJ5678K", voter: "VOTER456", dob: "1992-03-15" },
//     },
//   ]);

//   const resend = (s) => {
//     alert(`Retrying session ${s.id}`);
//   };

//   const remove = (id) => {
//     setSessions(sessions.filter((s) => s.id !== id));
//   };

//   return (
//     <section style={{ padding: 20 }}>
//       <h2>👤 User Dashboard</h2>
//       {sessions.length === 0 ? (
//         <div>No items queued yet.</div>
//       ) : (
//         <table border="1" cellPadding="8" cellSpacing="0" style={{ width: "100%", marginTop: 10 }}>
//           <thead>
//             <tr>
//               <th>Created</th>
//               <th>Method</th>
//               <th>Filename</th>
//               <th>Status</th>
//               <th>Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {sessions.map((s) => (
//               <tr key={s.id}>
//                 <td>{new Date(s.createdAt).toLocaleString()}</td>
//                 <td>{s.method}</td>
//                 <td>{s.filename || "-"}</td>
//                 <td>{s.status}</td>
//                 <td>
//                   <button onClick={() => resend(s)}>Retry</button>{" "}
//                   <button onClick={() => remove(s.id)}>Remove</button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       )}
//     </section>
//   );
// }

















// import React, { useEffect, useState } from "react";
// import { readSessions, removeSession } from "../lib/storage";
// import { Link } from "react-router-dom";

// export default function UserDashboard() {
//   const [sessions, setSessions] = useState([]);

//   // Load sessions from local storage
//   useEffect(() => {
//     setSessions(readSessions());
//   }, []);

//   // Remove single KYC item
//   const handleRemove = (id) => {
//     if (window.confirm("Are you sure you want to remove this KYC?")) {
//       removeSession(id);
//       setSessions(readSessions()); // refresh UI
//     }
//   };

//   return (
//     <section>
//       <div className="card">
//         <h2 className="h2">My KYC (Local Queue)</h2>
//         {sessions.length === 0 ? (
//           <div className="muted">No items queued yet.</div>
//         ) : (
//           <table className="table">
//             <thead>
//               <tr>
//                 <th>Created</th>
//                 <th>Method</th>
//                 <th>Preview</th>
//                 <th>Status</th>
//                 <th>Actions</th>
//               </tr>
//             </thead>
//             <tbody>
//               {sessions.map((s) => (
//                 <tr key={s.id}>
//                   <td>{new Date(s.createdAt).toLocaleString()}</td>
//                   <td>{s.method}</td>
//                   <td>
//                     {s.fileDataUrl ? (
//                       <img
//                         src={s.fileDataUrl}
//                         alt="preview"
//                         style={{ width: 80, height: 50, objectFit: "cover", borderRadius: 4 }}
//                       />
//                     ) : (
//                       "-"
//                     )}
//                   </td>
//                   <td>{s.status}</td>
//                   <td>
//                     <Link to={`/result/${s.id}`} className="btn ghost" style={{ marginRight: 6 }}>
//                       View
//                     </Link>
//                     <button className="btn" onClick={() => handleRemove(s.id)}>
//                       Remove
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         )}
//       </div>
//     </section>
//   );
// }






import React, { useEffect, useState } from "react";
import { readSessions, removeSession } from "../lib/storage";

export default function UserDashboard() {
  const [sessions, setSessions] = useState([]);

  useEffect(() => {
    setSessions(readSessions());
  }, []);

  const handleRemove = (id) => {
    removeSession(id);
    setSessions(readSessions());
  };

  return (
    <section style={{ padding: "40px 20px", background: "#f5f9fc", minHeight: "80vh" }}>
      <div style={{
        maxWidth: "900px",
        margin: "0 auto",
      }}>
        <h2 style={{ fontSize: "28px", fontWeight: 700, color: "#111827", marginBottom: "20px" }}>👤 My KYC Queue</h2>

        {sessions.length === 0 ? (
          <div style={{ padding: "20px", background: "#fff", borderRadius: "12px", textAlign: "center", color: "#6b7280" }}>
            No items uploaded yet.
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {sessions.map((s) => (
              <div key={s.id} style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                background: "#fff",
                borderRadius: "12px",
                padding: "16px",
                boxShadow: "0 4px 16px rgba(0,0,0,0.05)"
              }}>
                {s.fileDataUrl && (
                  <img src={s.fileDataUrl} alt="upload" style={{ width: 120, height: 80, borderRadius: "8px", objectFit: "cover", marginRight: "16px" }} />
                )}
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, color: "#111827" }}>{s.method.toUpperCase()}</div>
                  <div style={{ fontSize: "13px", color: "#6b7280" }}>{new Date(s.createdAt).toLocaleString()}</div>
                  {s.fields && (
                    <div style={{ marginTop: "8px", fontSize: "13px", color: "#6b7280" }}>
                      <div><strong>Name:</strong> {s.fields.name || "-"}</div>
                      <div><strong>Aadhaar:</strong> {s.fields.aadhaar || "-"}</div>
                      <div><strong>PAN:</strong> {s.fields.pan || "-"}</div>
                      <div><strong>Voter:</strong> {s.fields.voter || "-"}</div>
                      <div><strong>DOB:</strong> {s.fields.dob || "-"}</div>
                    </div>
                  )}
                </div>
                <button onClick={() => handleRemove(s.id)} style={{
                  padding: "8px 12px",
                  background: "#ef4444",
                  color: "#fff",
                  borderRadius: "8px",
                  border: "none",
                  fontWeight: 600,
                  marginLeft: "16px"
                }}>Remove</button>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}






// import React, { useEffect, useState } from "react";
// import { readSessions, removeSession } from "../lib/storage";
// import { useNavigate } from "react-router-dom";

// export default function UserDashboard() {
//   const [sessions, setSessions] = useState([]);
//   const navigate = useNavigate();

//   useEffect(() => {
//     setSessions(readSessions());
//   }, []);

//   const handleRemove = (id) => {
//     removeSession(id);
//     setSessions(readSessions());
//   };

//   return (
//     <section>
//       <div className="card">
//         <h2 className="h2">My KYC Submissions</h2>
//         {sessions.length === 0 ? (
//           <div className="muted">No items submitted yet.</div>
//         ) : (
//           <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
//             {sessions.map((s) => (
//               <div key={s.id} className="card" style={{ display: "flex", gap: 12, alignItems: "center" }}>
//                 {s.fileDataUrl ? (
//                   <img src={s.fileDataUrl} alt="preview" style={{ width: 100, height: 70, objectFit: "cover", borderRadius: 8 }} />
//                 ) : (
//                   <div className="small muted">No preview</div>
//                 )}
//                 <div style={{ flex: 1 }}>
//                   <div><strong>Method:</strong> {s.method}</div>
//                   <div className="small muted">Created: {new Date(s.createdAt).toLocaleString()}</div>
//                   <div className={s.status === "PASS" ? "status-pass" : s.status === "FAIL" ? "status-fail" : "small muted"}>
//                     Status: {s.status}
//                   </div>
//                 </div>
//                 <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
//                   <button className="btn ghost" onClick={() => navigate(`/result/${s.id}`)}>View Result</button>
//                   <button className="btn" onClick={() => handleRemove(s.id)}>Remove</button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </section>
//   );
// }
