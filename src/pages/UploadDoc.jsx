// // import React, { useState } from "react";
// import Tesseract from "tesseract.js";
// import { v4 as uuidv4 } from "uuid";
// import { saveSession } from "../lib/storage";
// import { useNavigate } from "react-router-dom";

// function parseFields(text) {
//   const clean = (s) => s.replace(/\s+/g, " ");
//   let aadhaar = (text.match(/(\d{4}\s?\d{4}\s?\d{4})/) || [null])[0];
//   if (aadhaar) aadhaar = aadhaar.replace(/\s/g, "");
//   let pan = (text.match(/[A-Z]{5}[0-9]{4}[A-Z]/i) || [null])[0];
//   let voter = (text.match(/[A-Z]{3}[0-9]{7}/i) || [null])[0];
//   let dob = (text.match(/(\d{2}\/\d{2}\/\d{4})/) || [null])[0];
//   let name = null;
//   const lines = text.split("\n").map(l => l.trim()).filter(Boolean);
//   for (let l of lines) {
//     if (l.split(" ").length >= 2 && /^[A-Z \-']{3,}$/.test(l.replace(/\d/g, ''))) {
//       name = l; break;
//     }
//   }
//   return { raw: clean(text), aadhaar, pan, voter, dob, name };
// }

// export default function UploadDoc() {
//   const [file, setFile] = useState(null);
//   const [status, setStatus] = useState("");
//   const [extracted, setExtracted] = useState(null);
//   const navigate = useNavigate();

//   const handleExtract = async () => {
//     if (!file) return;
//     setStatus("Running OCR...");
//     setExtracted(null);
//     try {
//       const result = await Tesseract.recognize(file, 'eng', { logger: m => {
//         if (m.status === 'recognizing text') setStatus(`OCR: ${Math.round(m.progress * 100)}%`);
//       }});
//       const text = result.data.text || "";
//       setStatus("Parsing...");
//       const fields = parseFields(text);
//       setExtracted(fields);

//       const reader = new FileReader();
//       reader.onload = () => {
//         const sess = {
//           id: uuidv4(),
//           createdAt: new Date().toISOString(),
//           method: "document",
//           filename: file.name,
//           fileDataUrl: reader.result,
//           fields,
//           status: "queued"
//         };
//         saveSession(sess);
//         setStatus("Saved! Redirecting to Face Capture...");
//         setTimeout(() => {
//           navigate("/face");
//         }, 1500); // redirect after 1.5 sec
//       };
//       reader.readAsDataURL(file);
//     } catch (e) {
//       console.error(e);
//       setStatus("OCR failed. Try a clearer photo.");
//     }
//   };

//   return (
//     <section>
//       <div className="card">
//         <h2 className="h2">Upload Document</h2>
//         <div className="form-row">
//           <label className="small muted">Select document image</label>
//           <input type="file" accept="image/*" onChange={(e) => setFile(e.target.files[0])} />
//         </div>

//         <div style={{ display: "flex", gap: 8 }}>
//           <button onClick={handleExtract} className="btn" disabled={!file}>Extract & Save</button>
//           <button className="btn ghost" onClick={() => { setFile(null); setExtracted(null); setStatus(""); }}>Reset</button>
//         </div>

//         <div style={{ marginTop: 12 }}>
//           <div className="kv">Status: <span style={{ marginLeft: 8 }} className="muted">{status}</span></div>
//         </div>

//         {extracted && (
//           <div style={{ marginTop: 12 }} className="card">
//             <h3 className="h3">Detected fields</h3>
//             <div className="small"><strong>Name:</strong> {extracted.name || "-"}</div>
//             <div className="small"><strong>Aadhaar:</strong> {extracted.aadhaar || "-"}</div>
//             <div className="small"><strong>PAN:</strong> {extracted.pan || "-"}</div>
//             <div className="small"><strong>Voter:</strong> {extracted.voter || "-"}</div>
//             <div className="small"><strong>DOB:</strong> {extracted.dob || "-"}</div>
//           </div>
//         )}
//       </div>
//     </section>
//   );
// }
import React, { useState } from "react";
import Tesseract from "tesseract.js";
import { v4 as uuidv4 } from "uuid";
import { saveSession } from "../lib/storage";
import { useNavigate } from "react-router-dom";

function parseFields(text) {
  const clean = (s) => s.replace(/\s+/g, " ");
  let aadhaar = (text.match(/(\d{4}\s?\d{4}\s?\d{4})/) || [null])[0];
  if (aadhaar) aadhaar = aadhaar.replace(/\s/g, "");
  let pan = (text.match(/[A-Z]{5}[0-9]{4}[A-Z]/i) || [null])[0];
  let voter = (text.match(/[A-Z]{3}[0-9]{7}/i) || [null])[0];
  let dob = (text.match(/(\d{2}\/\d{2}\/\d{4})/) || [null])[0];
  let name = null;
  const lines = text.split("\n").map(l => l.trim()).filter(Boolean);
  for (let l of lines) {
    if (l.split(" ").length >= 2 && /^[A-Z \-']{3,}$/.test(l.replace(/\d/g, ''))) {
      name = l; break;
    }
  }
  return { raw: clean(text), aadhaar, pan, voter, dob, name };
}

export default function UploadDoc() {
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState("");
  const [extracted, setExtracted] = useState(null);
  const navigate = useNavigate();

  const handleExtract = async () => {
    if (!file) return;
    setStatus("Running OCR...");
    setExtracted(null);
    try {
      const result = await Tesseract.recognize(file, 'eng', {
        logger: m => {
          if (m.status === 'recognizing text') setStatus(`OCR: ${Math.round(m.progress * 100)}%`);
        }
      });
      const text = result.data.text || "";
      setStatus("Parsing...");
      const fields = parseFields(text);
      setExtracted(fields);

      // Save session
      const reader = new FileReader();
      reader.onload = () => {
        const sess = {
          id: uuidv4(),
          createdAt: new Date().toISOString(),
          method: "document",
          filename: file.name,
          fileDataUrl: reader.result,
          fields,
          status: "queued"
        };
        saveSession(sess);
        setStatus("Saved to queue ✅ Proceeding to Face Capture...");
        setTimeout(() => navigate("/face"), 1200); // auto go to face capture
      };
      reader.readAsDataURL(file);
    } catch (e) {
      console.error(e);
      setStatus("OCR failed. Try a clearer photo.");
    }
  };

  return (
    <section style={{ padding: "40px 20px", background: "#f5f9fc", minHeight: "80vh" }}>
      <div style={{ maxWidth: "500px", margin: "0 auto", background: "#fff", borderRadius: "12px", padding: "24px", boxShadow: "0 4px 16px rgba(0,0,0,0.05)" }}>
        <h2 style={{ fontSize: "24px", fontWeight: 700, color: "#111827", marginBottom: "20px" }}>📄 Upload Document</h2>

        <div style={{ marginBottom: "16px" }}>
          <input type="file" accept="image/*" onChange={(e) => setFile(e.target.files[0])} style={{ width: "100%", padding: "10px", borderRadius: "8px", border: "1px solid #cbd5e1" }} />
        </div>

        <div style={{ display: "flex", gap: "12px" }}>
          <button onClick={handleExtract} style={{ flex: 1, background: "#3b82f6", color: "#fff", padding: "10px", borderRadius: "8px", fontWeight: 600 }} disabled={!file}>Extract & Save</button>
          <button onClick={() => { setFile(null); setExtracted(null); setStatus(""); }} style={{ flex: 1, background: "#e5e7eb", color: "#111827", padding: "10px", borderRadius: "8px", fontWeight: 600 }}>Reset</button>
        </div>

        {status && <div style={{ marginTop: "16px", color: "#6b7280", fontSize: "14px" }}>{status}</div>}

        {extracted && (
          <div style={{ marginTop: "20px", background: "#f0f9ff", padding: "16px", borderRadius: "12px", fontSize: "14px", color: "#111827" }}>
            <div><strong>Name:</strong> {extracted.name || "-"}</div>
            <div><strong>Aadhaar:</strong> {extracted.aadhaar || "-"}</div>
            <div><strong>PAN:</strong> {extracted.pan || "-"}</div>
            <div><strong>Voter:</strong> {extracted.voter || "-"}</div>
            <div><strong>DOB:</strong> {extracted.dob || "-"}</div>
          </div>
        )}
      </div>
    </section>
  );
}


// import React, { useState } from "react";
// import Tesseract from "tesseract.js";
// import { v4 as uuidv4 } from "uuid";
// import { saveSession } from "../lib/storage";
// import { useNavigate } from "react-router-dom";

// function parseFields(text) {
//   const clean = (s) => s.replace(/\s+/g, " ");
//   let aadhaar = (text.match(/(\d{4}\s?\d{4}\s?\d{4})/) || [null])[0];
//   if (aadhaar) aadhaar = aadhaar.replace(/\s/g, "");
//   let pan = (text.match(/[A-Z]{5}[0-9]{4}[A-Z]/i) || [null])[0];
//   let voter = (text.match(/[A-Z]{3}[0-9]{7}/i) || [null])[0];
//   let dob = (text.match(/(\d{2}\/\d{2}\/\d{4})/) || [null])[0];
//   let name = null;
//   const lines = text.split("\n").map((l) => l.trim()).filter(Boolean);
//   for (let l of lines) {
//     if (l.split(" ").length >= 2 && /^[A-Z \-']{3,}$/.test(l.replace(/\d/g, ''))) {
//       name = l; break;
//     }
//   }
//   return { raw: clean(text), aadhaar, pan, voter, dob, name };
// }

// export default function UploadDoc() {
//   const [file, setFile] = useState(null);
//   const [status, setStatus] = useState("");
//   const [extracted, setExtracted] = useState(null);
//   const navigate = useNavigate();

//   const handleExtract = async () => {
//     if (!file) return;
//     setStatus("Running OCR...");
//     setExtracted(null);

//     try {
//       const result = await Tesseract.recognize(file, "eng", {
//         logger: (m) => {
//           if (m.status === "recognizing text")
//             setStatus(`OCR: ${Math.round(m.progress * 100)}%`);
//         },
//       });
//       const text = result.data.text || "";
//       setStatus("Parsing...");
//       const fields = parseFields(text);
//       setExtracted(fields);

//       // Save session
//       const reader = new FileReader();
//       reader.onload = () => {
//         const sess = {
//           id: uuidv4(),
//           createdAt: new Date().toISOString(),
//           method: "document",
//           filename: file.name,
//           fileDataUrl: reader.result,
//           fields,
//           status: "queued",
//         };
//         saveSession(sess);
//         setStatus("Saved! Proceed to Face Capture.");
//       };
//       reader.readAsDataURL(file);

//     } catch (e) {
//       console.error(e);
//       setStatus("OCR failed. Try a clearer photo.");
//     }
//   };

//   const goToFace = () => navigate("/face");

//   return (
//     <section>
//       <div className="card" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
//         <h2 className="h2">Upload Document</h2>
//         <input type="file" accept="image/*" onChange={(e) => setFile(e.target.files[0])} />
//         <div style={{ display: "flex", gap: 8 }}>
//           <button className="btn" onClick={handleExtract} disabled={!file}>Extract & Save</button>
//           <button className="btn ghost" onClick={() => { setFile(null); setExtracted(null); setStatus(""); }}>Reset</button>
//         </div>
//         {status && <div className="small muted">Status: {status}</div>}
//         {extracted && (
//           <div className="card">
//             <h3 className="h3">Detected Fields</h3>
//             <div className="small"><strong>Name:</strong> {extracted.name || "-"}</div>
//             <div className="small"><strong>Aadhaar:</strong> {extracted.aadhaar || "-"}</div>
//             <div className="small"><strong>PAN:</strong> {extracted.pan || "-"}</div>
//             <div className="small"><strong>Voter:</strong> {extracted.voter || "-"}</div>
//             <div className="small"><strong>DOB:</strong> {extracted.dob || "-"}</div>
//             <button className="btn" style={{ marginTop: 8 }} onClick={goToFace}>
//               Proceed to Face Capture
//             </button>
//           </div>
//         )}
//       </div>
//     </section>
//   );
// }
