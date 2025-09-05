// import React, { useRef, useState, useEffect } from "react";
// import Webcam from "react-webcam";
// import { v4 as uuidv4 } from "uuid";
// import { saveSession } from "../lib/storage";

// export default function FaceAuth() {
//   const camRef = useRef();
//   const [img, setImg] = useState(null);
//   const [note, setNote] = useState("");

//   const capture = () => {
//     const shot = camRef.current.getScreenshot();
//     setImg(shot);
//   };

//   const save = () => {
//     const sess = {
//       id: uuidv4(),
//       createdAt: new Date().toISOString(),
//       method: "face",
//       fileDataUrl: img,
//       fields: {},
//       status: "queued"
//     };
//     saveSession(sess);
//     setNote("✅ Face captured and saved. Admin will review.");
//     setImg(null); // ready for next
//   };

//   return (
//     <section style={{ padding: "40px 20px", background: "#f5f9fc", minHeight: "80vh" }}>
//       <div style={{ maxWidth: "500px", margin: "0 auto", background: "#fff", borderRadius: "12px", padding: "24px", boxShadow: "0 4px 16px rgba(0,0,0,0.05)", display: "flex", flexDirection: "column", alignItems: "center", gap: "16px" }}>
//         <h2 style={{ fontSize: "24px", fontWeight: 700, color: "#111827" }}>📸 Face Authentication</h2>
//         <p style={{ fontSize: "13px", color: "#6b7280" }}>Position your face inside the frame; avoid strong backlight.</p>

//         <div style={{ width: "100%", height: "320px", borderRadius: "12px", overflow: "hidden", border: "1px solid #cbd5e1", display: "flex", justifyContent: "center", alignItems: "center", background: "#f0f9ff" }}>
//           {!img ? (
//             <Webcam audio={false} ref={camRef} screenshotFormat="image/jpeg" videoConstraints={{ facingMode: "user" }} width="100%" />
//           ) : (
//             <img src={img} alt="capture" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
//           )}
//         </div>

//         <div style={{ display: "flex", gap: "12px", width: "100%" }}>
//           {!img ? (
//             <button onClick={capture} style={{ flex: 1, background: "#3b82f6", color: "#fff", padding: "10px", borderRadius: "8px", fontWeight: 600 }}>Capture</button>
//           ) : (
//             <button onClick={() => setImg(null)} style={{ flex: 1, background: "#e5e7eb", color: "#111827", padding: "10px", borderRadius: "8px", fontWeight: 600 }}>Retake</button>
//           )}
//           {img && (
//             <button onClick={save} style={{ flex: 1, background: "#22c55e", color: "#fff", padding: "10px", borderRadius: "8px", fontWeight: 600 }}>Save</button>
//           )}
//         </div>

//         {note && <div style={{ fontSize: "14px", color: "#6b7280", marginTop: "8px" }}>{note}</div>}
//       </div>
//     </section>
//   );
// }

// src/pages/FaceAuth.jsx
import React, {useRef, useState} from "react";
import Webcam from "react-webcam";
import { v4 as uuidv4 } from "uuid";
import { saveSession, readSessions } from "../lib/storage";

export default function FaceAuth({ lang = "en" }) {
  const camRef = useRef();
  const [img, setImg] = useState(null);
  const [note, setNote] = useState("");

  const capture = () => {
    const shot = camRef.current.getScreenshot();
    setImg(shot);
  };

  const save = async () => {
    if (!img) return;
    const sess = {
      id: uuidv4(),
      createdAt: new Date().toISOString(),
      method: "face",
      fileDataUrl: img,
      fields: {},
      status: "queued",
      trust: {}
    };

    // compute hash and check duplicates locally
    try {
      const ahash = await averageHashFromDataUrl(img);
      sess.trust.ahash = ahash;

      // check existing sessions for near-duplicates
      const existing = readSessions();
      for (const e of existing) {
        if (e.trust && e.trust.ahash) {
          const dist = hammingDistanceHex(ahash, e.trust.ahash);
          // small threshold (~6 for 64-bit aHash) indicates duplication
          if (dist <= 6) {
            sess.trust.suspicious = true;
            sess.trust.reasons = sess.trust.reasons || [];
            sess.trust.reasons.push("duplicate_or_similar_image");
            break;
          }
        }
      }
    } catch (e) {
      console.warn("hash fail", e);
    }

    // optional: call server trust-check to run liveness/face-match/tamper checks
    try {
      const res = await fetch("/api/ai/trust-check", {
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({ session: sess })
      });
      if (res.ok) {
        const json = await res.json();
        if (json.suspicious) {
          sess.trust.suspicious = true;
          sess.trust.reasons = (sess.trust.reasons || []).concat(json.reasons || []);
        }
      }
    } catch (err) {
      console.warn("server trust-check failed", err);
    }

    saveSession(sess);
    setNote("Saved to queue. Admin will review.");
    setImg(null);
  };

  return (
    <section>
      <div className="card center" style={{flexDirection:"column",gap:12}}>
        <h2 className="h2">Face Authentication</h2>
        <p className="muted small">Position your face inside the frame; avoid strong backlight.</p>

        <div className="camera-box">
          {!img ? (
            <Webcam audio={false} ref={camRef} screenshotFormat="image/jpeg" videoConstraints={{facingMode:"user"}} width="100%" />
          ) : (
            <img src={img} alt="capture" style={{width:"100%",height:"100%",objectFit:"cover"}} />
          )}
        </div>

        <div style={{display:"flex",gap:8}}>
          {!img ? <button className="btn" onClick={capture}>Capture</button> : <button className="btn" onClick={() => setImg(null)}>Retake</button>}
          {img && <button className="btn ghost" onClick={save}>Save to Queue</button>}
        </div>

        {note && <div className="small muted" style={{marginTop:8}}>{note}</div>}
      </div>
    </section>
  );
}
