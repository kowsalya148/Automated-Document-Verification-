import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

/* USER PAGES */
import Home from "./pages/Home";
import Login from "./pages/Login";
import Upload from "./pages/Upload";
import UploadSuccess from "./pages/UploadSuccess";

/* ADMIN CORE */
import AdminDashboard from "./admin/AdminDashboard";
import AddUser from "./admin/AddUser";
import ManualReview from "./admin/ManualReview";

/* OTHER PAGES */
import ViewUsers from "./pages/ViewUsers";
import AdminDashboardHome from "./pages/AdminDashboardHome";
import AdminUploadUsers from "./pages/AdminUploadUsers";

function App() {
  return (
    <Router>
      <Routes>

        {/* ================= USER ROUTES ================= */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/upload" element={<Upload />} />
        <Route path="/upload-success" element={<UploadSuccess />} />

        {/* ================= ADMIN ROUTES ================= */}
        <Route path="/admin" element={<AdminDashboard />}>

          {/* ✅ DEFAULT PAGE */}
          <Route index element={<AdminDashboardHome />} />

          {/* ✅ NEW DASHBOARD ANALYTICS ROUTE */}
          <Route path="dashboard" element={<AdminDashboardHome />} />

          {/* OTHER ADMIN PAGES */}
          <Route path="add-user" element={<AddUser />} />
          <Route path="view-users" element={<ViewUsers />} />
          <Route path="manual-review" element={<ManualReview />} />
          <Route path="upload-users" element={<AdminUploadUsers />} />

        </Route>

      </Routes>
    </Router>
  );
}

export default App;