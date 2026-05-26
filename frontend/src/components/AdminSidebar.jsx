import { NavLink, useNavigate } from "react-router-dom";
import "../styles/AdminSidebar.css";

function AdminSidebar() {

  const navigate = useNavigate();

  // ✅ LOGOUT FUNCTION
  const handleLogout = () => {
    // remove auth data (if stored)
    localStorage.removeItem("token");   // optional
    sessionStorage.clear();             // optional

    // redirect to login
    navigate("/login");
  };

  return (
    <aside className="sidebar">

      <h2 className="sidebar-title">Admin Panel</h2>

      <NavLink
        to="/admin/dashboard"
        className={({ isActive }) =>
          isActive ? "sidebar-link active" : "sidebar-link"
        }
      >
        Dashboard Analytics
      </NavLink>
      
      <NavLink
        to="/admin/add-user"
        className={({ isActive }) =>
          isActive ? "sidebar-link active" : "sidebar-link"
        }
      >
        Add Users
      </NavLink>

      <NavLink
        to="/admin/view-users"
        className={({ isActive }) =>
          isActive ? "sidebar-link active" : "sidebar-link"
        }
      >
        View Users
      </NavLink>

      <NavLink
        to="/admin/manual-review"
        className={({ isActive }) =>
          isActive ? "sidebar-link active" : "sidebar-link"
        }
      >
        Manual Review
      </NavLink>

      

      {/* ✅ LOGOUT BUTTON */}
      <button className="logout-btn" onClick={handleLogout}>
        Logout
      </button>

    </aside>
  );
}

export default AdminSidebar;