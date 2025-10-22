// 📁 src/routes/ProtectedRoute.jsx
import { Navigate, Outlet, useLocation } from "react-router-dom";
import useAuth from "../hooks/useAuth";

/**
 * 🔐 ProtectedRoute Component
 * --------------------------
 * ✅ Protects specific routes from unauthenticated access.
 * ✅ Redirects users to /login if not logged in.
 * ✅ Uses React Router v6 <Outlet> for nested routes.
 * ✅ Reads auth state from useAuth() context.
 *
 * Example Usage:
 * --------------
 * <Route element={<ProtectedRoute />}>
 *   <Route path="/dashboard" element={<Dashboard />} />
 *   <Route path="/settings" element={<Settings />} />
 * </Route>
 */

const ProtectedRoute = () => {
  const { auth } = useAuth();
  const location = useLocation();

  // 🧠 If user has no authToken, redirect to login page
  if (!auth?.authToken) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // ✅ If logged in, render the child route (Outlet)
  return <Outlet />;
};

export default ProtectedRoute;

// 📘 Example: Using ProtectedRoute in your router setup
// ------------------------------------------------------
// import { Routes, Route } from 'react-router-dom';
// import ProtectedRoute from './routes/ProtectedRoute';
// import Dashboard from './pages/Dashboard';
// import Login from './pages/Login';
//
// export default function AppRoutes() {
//   return (
//     <Routes>
//       <Route path="/login" element={<Login />} />
//
//       {/* 🛡️ Protected routes below */}
//       <Route element={<ProtectedRoute />}>
//         <Route path="/dashboard" element={<Dashboard />} />
//         <Route path="/profile" element={<Profile />} />
//       </Route>
//     </Routes>
//   );
// }
