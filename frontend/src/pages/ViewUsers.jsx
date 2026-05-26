import { useEffect, useState } from "react";
import { FaEdit, FaTrash, FaSearch } from "react-icons/fa";
import AdminSidebar from "../components/AdminSidebar";
import "../styles/Admin.css";

function ViewUsers() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [editUser, setEditUser] = useState(null);

  /* 🔄 FETCH USERS */
  const fetchUsers = async () => {
    try {
      const res = await fetch(
        `http://localhost:5001/api/admin/users?search=${search}`
      );
      const data = await res.json();
      setUsers(data);
    } catch (err) {
      console.error("Fetch users error", err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [search]);

  /* ❌ DELETE USER */
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this user?")) return;

    await fetch(`http://localhost:5001/api/admin/user/${id}`, {
      method: "DELETE"
    });

    fetchUsers();
  };

  /* ✏️ UPDATE USER */
  const handleUpdate = async () => {
    await fetch(`http://localhost:5001/api/admin/user/${editUser._id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editUser)
    });

    setEditUser(null);
    fetchUsers();
  };

  return (
    <div className="admin-layout">
      

      <div className="admin-main">
        <div className="card">
          <h2>View Users</h2>

          {/* 🔍 SEARCH */}
          <div className="search-wrapper">
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search RegNo / Name / Department"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* 📋 USERS TABLE */}
          <div className="table-wrapper">
            <table className="admin-table-1">
              <thead>
                <tr>
                  <th>Reg No</th>
                  <th>Name</th>
                  <th>Department</th>
                  <th>Batch</th>
                  <th>DOB</th>
                  <th>Email</th>
                  <th>Mobile</th>
                  <th>Shift</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {users.length === 0 ? (
                  <tr>
                    <td colSpan="9" className="no-data">
                      No users found
                    </td>
                  </tr>
                ) : (
                  users.map((u) => (
                    <tr key={u._id}>
                      <td>{u.regNo}</td>
                      <td>{u.name}</td>
                      <td>{u.department}</td>
                      <td>{u.batch}</td>
                      <td>{u.dob}</td>
                      <td>{u.email}</td>
                      <td>{u.mobile}</td>
                      <td>{u.shift}</td>
                      <td className="action-buttons">
                        <button
                          className="icon-btn edit"
                          onClick={() => setEditUser(u)}
                        >
                          <FaEdit />
                        </button>

                        <button
                          className="icon-btn delete"
                          onClick={() => handleDelete(u._id)}
                        >
                          <FaTrash />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* ✏️ EDIT USER MODAL */}
      {editUser && (
        <div className="modal">
          <div className="modal-box">
            <h3>Edit User</h3>

            <input
              value={editUser.name}
              onChange={(e) =>
                setEditUser({ ...editUser, name: e.target.value })
              }
              placeholder="Name"
            />

            <input
              value={editUser.department}
              onChange={(e) =>
                setEditUser({ ...editUser, department: e.target.value })
              }
              placeholder="Department"
            />

            <input
              value={editUser.batch}
              onChange={(e) =>
                setEditUser({ ...editUser, batch: e.target.value })
              }
              placeholder="Batch"
            />

            <input
              value={editUser.email}
              onChange={(e) =>
                setEditUser({ ...editUser, email: e.target.value })
              }
              placeholder="Email"
            />

            <input
              value={editUser.mobile}
              onChange={(e) =>
                setEditUser({ ...editUser, mobile: e.target.value })
              }
              placeholder="Mobile"
            />

            <input
              value={editUser.shift}
              onChange={(e) =>
                setEditUser({ ...editUser, shift: e.target.value })
              }
              placeholder="Shift"
            />

            <div className="modal-actions">
              <button className="primary-btn" onClick={handleUpdate}>
                UPDATE
              </button>
              <button
                className="secondary-btn"
                onClick={() => setEditUser(null)}
              >
                CANCEL
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ViewUsers;
