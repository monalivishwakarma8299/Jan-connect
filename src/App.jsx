import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import ReportIssue from "./pages/ReportIssue";
import MyIssues from "./pages/MyIssue";
import AllIssues from "./pages/AllIssue";
import AdminDashboard from "./pages/AdminDashboard";
import EditIssue from "./pages/EditIssue";

import ProtectedRoute from "./components/ProtectedRoute";

import AdminRoute from "./components/AdminRoute";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/login" element={<Login />} />

      <Route
        path="/register"
        element={<Register />}
      />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/report"
        element={
          <ProtectedRoute>
            <ReportIssue />
          </ProtectedRoute>
        }
      />

      <Route
        path="/myissues"
        element={
          <ProtectedRoute>
            <MyIssues />
          </ProtectedRoute>
        }
      />

      <Route
        path="/issues"
        element={
          <ProtectedRoute>
            <AllIssues />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />

      <Route
 path="/myissues"
 element={
   <ProtectedRoute>
      <MyIssues />
   </ProtectedRoute>
 }
/>

<Route
 path="/report"
 element={
   <ProtectedRoute>
      <ReportIssue />
   </ProtectedRoute>
 }
/>

<Route
 path="/issues"
 element={
   <ProtectedRoute>
      <AllIssues />
   </ProtectedRoute>
 }
/>
<Route
 path="/admin"
 element={
  <AdminRoute>
   <AdminDashboard />
  </AdminRoute>
 }
/>
<Route
 path="/edit/:id"
 element={
  <ProtectedRoute>
   <EditIssue />
  </ProtectedRoute>
 }
/>

    </Routes>
  );




}

export default App;