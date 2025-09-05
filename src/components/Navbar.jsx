// import React from "react";
// import { Link, useLocation } from "react-router-dom";

// export default function Navbar(){
//   const loc = useLocation();
//   return (
//     <div className="nav-wrap">
//       <nav className="nav container">
//         <div className="brand">
//           <div className="logo">BK</div>
//           <div>
//             <div style={{fontSize:14}}>Bharat KYC</div>
//             <div className="small muted">Lightweight onboarding</div>
//           </div>
//         </div>

//         <div className="links">
//           <Link className="link" to="/">Home</Link>
//           <Link className="link" to="/kyc-options">Start KYC</Link>
//           <Link className="link" to="/me">My KYC</Link>
//           <Link className="link" to="/admin">Admin</Link>
//           <Link className="btn" to="/kyc-options">Get Started</Link>
//         </div>
//       </nav>
//     </div>
//   );
// }


import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div className="nav-wrap">
      <nav className="nav container">
        <div className="brand">
          <div className="logo">KYC</div>
          <span>Fast KYC Demo</span>
        </div>

        <div className="links">
          {!user && (
            <>
              <Link to="/login" className="link">Login</Link>
              <Link to="/signup" className="link">Signup</Link>
            </>
          )}

          {user && user.role === "user" && (
            <>
              <span className="small muted">👤 {user.name || "User"}</span>
              <Link to="/kyc-options" className="link">KYC Options</Link>
              <Link to="/me" className="link">My KYC</Link>
              <button className="btn ghost" onClick={handleLogout}>Logout</button>
            </>
          )}

          {user && user.role === "admin" && (
            <>
              <span className="small muted">🛠 Admin</span>
              <Link to="/admin" className="link">Admin Dashboard</Link>
              <button className="btn ghost" onClick={handleLogout}>Logout</button>
            </>
          )}
        </div>
      </nav>
    </div>
  );
}
