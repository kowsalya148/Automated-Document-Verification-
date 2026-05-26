import { Outlet } from "react-router-dom";
import AdminSidebar from "../components/AdminSidebar";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "../styles/Admin.css";

function AdminDashboard() {
  return (
    <>
      <Header />

      <div className="admin-layout">
        <AdminSidebar />
        <main className="admin-content">
          <Outlet />
        </main>
      </div>

      <Footer />
    </>
  );
}

export default AdminDashboard;
