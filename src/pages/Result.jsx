import React from "react";
import { useParams, Link } from "react-router-dom";
import { readSessions } from "../lib/storage";

export default function Result(){
  const { id } = useParams();
  const all = readSessions();
  const s = all.find(x=>x.id===id);

  if(!s) return (
    <div className="card">
      <h2 className="h2">Result not found</h2>
      <Link to="/kyc-options" className="btn">Back</Link>
    </div>
  );

  const pass = s.status === "PASS";

  return (
    <div className="card center" style={{flexDirection:"column"}}>
      <h2 className="h1" style={{color: pass? "var(--accent)" : "var(--danger)"}}>
        {pass ? "✅ KYC Approved" : "❌ KYC Not Approved"}
      </h2>
      <div className="small muted" style={{marginTop:8}}>{s.method} • {new Date(s.createdAt).toLocaleString()}</div>
      <div style={{marginTop:12}}>
        <Link to="/me" className="btn">My KYC</Link>
      </div>
    </div>
  )
}
