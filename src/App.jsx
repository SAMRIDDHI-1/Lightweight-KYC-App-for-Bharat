// import React from "react";
// import { Routes, Route } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import Home from "./pages/Home";
// import KycOptions from "./pages/KycOptions";
// import UploadDoc from "./pages/UploadDoc";
// import FaceAuth from "./pages/FaceAuth";
// import Result from "./pages/Result";
// import UserDashboard from "./pages/UserDashboard";
// import AdminDashboard from "./pages/AdminDashboard";
// import Footer from "./components/Footer";

// export default function App() {
//   return (
//     <div className="app-shell">
//       <Navbar />
//       <main className="container">
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/kyc-options" element={<KycOptions />} />
//           <Route path="/upload" element={<UploadDoc />} />
//           <Route path="/face" element={<FaceAuth />} />
//           <Route path="/result/:id" element={<Result />} />
//           <Route path="/me" element={<UserDashboard />} />
//           <Route path="/admin" element={<AdminDashboard />} />
//         </Routes>
//       </main>
//       <Footer />
//     </div>
//   );
// }


// import React from "react";
// import { Routes, Route } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import Footer from "./components/Footer";
// import Home from "./pages/Home";
// import KycOptions from "./pages/KycOptions";
// import UploadDoc from "./pages/UploadDoc";
// import FaceAuth from "./pages/FaceAuth";
// import Result from "./pages/Result";
// import UserDashboard from "./pages/UserDashboard";
// import AdminDashboard from "./pages/AdminDashboard";

// export default function App() {
//   return (
//     <div className="app-shell">
//       <Navbar />
//       <main className="container" id="main">
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/kyc-options" element={<KycOptions />} />
//           <Route path="/upload" element={<UploadDoc />} />
//           <Route path="/face" element={<FaceAuth />} />
//           <Route path="/result/:id" element={<Result />} />
//           <Route path="/me" element={<UserDashboard />} />
//           <Route path="/admin" element={<AdminDashboard />} />
//         </Routes>
//       </main>
//       <Footer />
//     </div>
//   );
// }


// import React from "react";
// import { Routes, Route } from "react-router-dom";
// import Login from "./pages/Login";
// import OTPPage from "./pages/OTPPage";
// import UserDashboard from "./pages/UserDashboard";
// import AdminDashboard from "./pages/AdminDashboard";

// export default function App() {
//   return (
//     <Routes>
//       <Route path="/login" element={<Login />} />
//       <Route path="/otp" element={<OTPPage />} />
//       <Route path="/me" element={<UserDashboard />} />
//       <Route path="/admin" element={<AdminDashboard />} />
//       <Route path="*" element={<Login />} />
//     </Routes>
//   );
// }


// import React from "react";
// import { Routes, Route, Navigate } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import Footer from "./components/Footer";
// import Home from "./pages/Home";
// import KycOptions from "./pages/KycOptions";
// import UploadDoc from "./pages/UploadDoc";
// import FaceAuth from "./pages/FaceAuth";
// import Result from "./pages/Result";
// import UserDashboard from "./pages/UserDashboard";
// import AdminDashboard from "./pages/AdminDashboard";
// import Login from "./pages/Login";
// import Signup from "./pages/Signup";

// export default function App() {
//   // Simple auth check: see if user is logged in
//   const user = JSON.parse(localStorage.getItem("user") || "null");

//   return (
//     <div className="app-shell">
//       <Navbar />
//       <main className="container" id="main">
//         <Routes>
//           {/* Public */}
//           <Route path="/" element={<Home />} />
//           <Route path="/login" element={<Login />} />
//           <Route path="/signup" element={<Signup />} />

//           {/* User routes */}
//           {user?.role === "user" && (
//             <>
//               <Route path="/kyc-options" element={<KycOptions />} />
//               <Route path="/upload" element={<UploadDoc />} />
//               <Route path="/face" element={<FaceAuth />} />
//               <Route path="/result/:id" element={<Result />} />
//               <Route path="/me" element={<UserDashboard />} />
//               {/* Redirect /login or /signup to KYC if already logged in */}
//               <Route path="/login" element={<Navigate to="/kyc-options" />} />
//               <Route path="/signup" element={<Navigate to="/kyc-options" />} />
//             </>
//           )}

//           {/* Admin routes */}
//           {user?.role === "admin" && (
//             <>
//               <Route path="/admin" element={<AdminDashboard />} />
//               <Route path="/login" element={<Navigate to="/admin" />} />
//               <Route path="/signup" element={<Navigate to="/admin" />} />
//             </>
//           )}

//           {/* Catch-all redirect */}
//           <Route path="*" element={<Navigate to="/" />} />
//         </Routes>
//       </main>
//       <Footer />
//     </div>
//   );
// }


// import React from "react";
// import { Routes, Route } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import Footer from "./components/Footer";
// import Home from "./pages/Home";
// import Login from "./pages/Login";
// import Signup from "./pages/Signup";
// import KycOptions from "./pages/KycOptions";
// import UploadDoc from "./pages/UploadDoc";
// import FaceAuth from "./pages/FaceAuth";
// import Result from "./pages/Result";
// import UserDashboard from "./pages/UserDashboard";
// import AdminDashboard from "./pages/AdminDashboard";

// export default function App() {
//   return (
//     <div className="app-shell">
//       <Navbar />
//       <main className="container" id="main">
//         <Routes>
//           {/* Landing / public pages */}
//           <Route path="/" element={<Home />} />
//           <Route path="/login" element={<Login />} />
//           <Route path="/signup" element={<Signup />} />

//           {/* KYC pages for users */}
//           <Route path="/kyc-options" element={<KycOptions />} />
//           <Route path="/upload" element={<UploadDoc />} />
//           <Route path="/face" element={<FaceAuth />} />
//           <Route path="/result/:id" element={<Result />} />
//           <Route path="/me" element={<UserDashboard />} />

//           {/* Admin pages */}
//           <Route path="/admin" element={<AdminDashboard />} />
//         </Routes>
//       </main>
//       <Footer />
//     </div>
//   );
// }


import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import KycOptions from "./pages/KycOptions";
import UploadDoc from "./pages/UploadDoc";
import FaceAuth from "./pages/FaceAuth";
import Result from "./pages/Result";
import UserDashboard from "./pages/UserDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

// Protected route component
function ProtectedRoute({ children, role }) {
  const user = JSON.parse(localStorage.getItem("user"));
  if (!user) return <Navigate to="/login" replace />;
  if (role && user.role !== role) return <Navigate to="/login" replace />;
  return children;
}

export default function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="container" id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />

          {/* User routes */}
          <Route
            path="/kyc-options"
            element={
              <ProtectedRoute role="user">
                <KycOptions />
              </ProtectedRoute>
            }
          />
          <Route
            path="/upload"
            element={
              <ProtectedRoute role="user">
                <UploadDoc />
              </ProtectedRoute>
            }
          />
          <Route
            path="/face"
            element={
              <ProtectedRoute role="user">
                <FaceAuth />
              </ProtectedRoute>
            }
          />
          <Route
            path="/result/:id"
            element={
              <ProtectedRoute role="user">
                <Result />
              </ProtectedRoute>
            }
          />
          <Route
            path="/me"
            element={
              <ProtectedRoute role="user">
                <UserDashboard />
              </ProtectedRoute>
            }
          />

          {/* Admin route */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute role="admin">
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
