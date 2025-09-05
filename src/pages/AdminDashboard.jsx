import React, { useEffect, useState } from "react";
import { readSessions, updateSession } from "../lib/storage";

export default function AdminDashboard() {
  const [sessions, setSessions] = useState([]);

  useEffect(() => setSessions(readSessions()), []);

  const refresh = () => setSessions(readSessions());

  const handleProcess = (id, verdict) => {
    updateSession(id, { status: verdict === "pass" ? "PASS" : "FAIL" });
    refresh();
  };

  return (
    <section style={{ padding: "40px 20px", background: "#f5f9fc", minHeight: "80vh" }}>
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        <h2 style={{ fontSize: "28px", fontWeight: 700, color: "#111827", marginBottom: "20px" }}>🛠 Admin Console</h2>

        {sessions.length === 0 ? (
          <div style={{ padding: "20px", background: "#fff", borderRadius: "12px", textAlign: "center", color: "#6b7280" }}>
            No queued sessions.
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {sessions.map((s) => (
              <div key={s.id} style={{
                display: "flex",
                background: "#fff",
                borderRadius: "12px",
                padding: "16px",
                boxShadow: "0 4px 16px rgba(0,0,0,0.05)",
                gap: "16px",
                alignItems: "flex-start"
              }}>
                {s.fileDataUrl && (
                  <img src={s.fileDataUrl} alt="preview" style={{ width: 140, height: 90, borderRadius: "8px", objectFit: "cover" }} />
                )}
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <div>
                      <div style={{ fontWeight: 600, color: "#111827" }}>{s.method.toUpperCase()}</div>
                      <div style={{ fontSize: "13px", color: "#6b7280" }}>{new Date(s.createdAt).toLocaleString()}</div>
                    </div>
                    <div style={{ fontWeight: 600, color: s.status === "PASS" ? "#22c55e" : s.status === "FAIL" ? "#ef4444" : "#6b7280" }}>
                      {s.status}
                    </div>
                  </div>
                  {s.fields && (
                    <div style={{ marginTop: "8px", fontSize: "13px", color: "#6b7280" }}>
                      <div><strong>Name:</strong> {s.fields.name || "-"}</div>
                      <div><strong>Aadhaar:</strong> {s.fields.aadhaar || "-"}</div>
                      <div><strong>PAN:</strong> {s.fields.pan || "-"}</div>
                      <div><strong>Voter:</strong> {s.fields.voter || "-"}</div>
                      <div><strong>DOB:</strong> {s.fields.dob || "-"}</div>
                    </div>
                  )}
                  <div style={{ marginTop: "12px", display: "flex", gap: "12px" }}>
                    <button onClick={() => handleProcess(s.id, "pass")} style={{
                      padding: "8px 12px",
                      background: "#22c55e",
                      color: "#fff",
                      borderRadius: "8px",
                      border: "none",
                      fontWeight: 600
                    }}>Mark PASS</button>
                    <button onClick={() => handleProcess(s.id, "fail")} style={{
                      padding: "8px 12px",
                      background: "#3b82f6",
                      color: "#fff",
                      borderRadius: "8px",
                      border: "none",
                      fontWeight: 600
                    }}>Mark FAIL</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

// // in your AdminDashboard mapping, inside each session card:
// {/* existing layout... */}
// <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//   <div>
//     <div style={{ fontWeight: 700 }}>{s.method.toUpperCase()}</div>
//     <div className="small muted">{new Date(s.createdAt).toLocaleString()}</div>
//   </div>
//   <div>
//     {s.trust?.suspicious ? (
//       <div style={{ color: "#ef4444", fontWeight: 700 }}>⚠ Suspicious</div>
//     ) : (
//       <div className="small muted">{s.status}</div>
//     )}
//   </div>
// </div>

// {/* show reasons if suspicious */}
// {s.trust?.suspicious && (
//   <div style={{ marginTop: 8, color: "#ef4444", fontSize: 13 }}>
//     Reasons: {(s.trust.reasons || []).join(", ")}
//   </div>
// )}
