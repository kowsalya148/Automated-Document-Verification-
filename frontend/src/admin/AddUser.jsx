import { useState } from "react";
import "../styles/Admin.css";

function AddUser() {

  const [activeTab, setActiveTab] = useState("manual");

  const [form, setForm] = useState({
    regNo: "",
    name: "",
    department: "",
    dob: "",
    mobile: "",
    email: "",
    batch: "",
    shift: ""
  });

  const [excelFile, setExcelFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const [toast, setToast] = useState({
    show: false,
    message: "",
    type: ""
  });

  const showToast = (message, type) => {
    setToast({ show: true, message, type });

    setTimeout(() => {
      setToast({ show: false, message: "", type: "" });
    }, 3000);
  };

  /* ================= FORM CHANGE ================= */

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  /* ================= MANUAL SUBMIT ================= */

  const handleManualSubmit = async () => {

    /* 🔴 VALIDATION CHECK */
    if (
      !form.regNo ||
      !form.name ||
      !form.department ||
      !form.dob ||
      !form.mobile ||
      !form.email ||
      !form.batch ||
      !form.shift
    ) {
      showToast("Please fill all fields", "error");
      return;
    }

    try {

      setLoading(true);

      const res = await fetch("http://localhost:5001/api/admin/add-user", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      const data = await res.json();

      if (res.ok) {

        showToast(data.message || "User Added Successfully", "success");

        /* CLEAR FORM */
        setForm({
          regNo: "",
          name: "",
          department: "",
          dob: "",
          mobile: "",
          email: "",
          batch: "",
          shift: ""
        });

      } else {

        showToast(data.message || "User Add Failed", "error");

      }

    } catch (err) {

      showToast("Something went wrong", "error");

    } finally {

      setLoading(false);

    }
  };

  /* ================= EXCEL UPLOAD ================= */

  const handleExcelUpload = async () => {

    if (!excelFile) {
      showToast("Please select an Excel file", "error");
      return;
    }

    const formData = new FormData();
    formData.append("file", excelFile);

    try {

      setLoading(true);

      const res = await fetch(
        "http://localhost:5001/api/admin/upload-users",
        {
          method: "POST",
          body: formData
        }
      );

      const data = await res.json();

      if (res.ok) {
        showToast(data.message || "Excel Uploaded Successfully", "success");
      } else {
        showToast(data.message || "Excel Upload Failed", "error");
      }

      setExcelFile(null);

    } catch (err) {

      console.error(err);
      showToast("Excel upload failed", "error");

    } finally {

      setLoading(false);

    }
  };

  return (
    <div className="admin-layout">

      {/* TOAST MESSAGE */}
      {toast.show && (
        <div className={`admin-toast ${toast.type}`}>
          {toast.type === "success" ? "✔ " : "✖ "} {toast.message}
        </div>
      )}

      <div className="admin-main">

        <div className="card">

          <h2>Add Users</h2>

          {/* Tabs */}
          <div className="tabs">

            <button
              className={activeTab === "manual" ? "active" : ""}
              onClick={() => setActiveTab("manual")}
            >
              Manual Entry
            </button>

            <button
              className={activeTab === "excel" ? "active" : ""}
              onClick={() => setActiveTab("excel")}
            >
              Excel Upload
            </button>

          </div>

          {/* MANUAL ENTRY */}

          {activeTab === "manual" && (

            <div className="form-grid">

              <input name="regNo" value={form.regNo} placeholder="Register No" onChange={handleChange} />

              <input name="name" value={form.name} placeholder="Student Name" onChange={handleChange} />

              <input name="department" value={form.department} placeholder="Department" onChange={handleChange} />

              <input type="date" name="dob" value={form.dob} onChange={handleChange} />

              <input name="mobile" value={form.mobile} placeholder="Mobile Number" onChange={handleChange} />

              <input name="email" value={form.email} placeholder="Email Address" onChange={handleChange} />

              <input name="batch" value={form.batch} placeholder="Batch (2022-2026)" onChange={handleChange} />

              <input name="shift" value={form.shift} placeholder="Shift (1 / 2)" onChange={handleChange} />

              <button className="primary-btn" onClick={handleManualSubmit}>
                {loading ? "ADDING..." : "ADD USER"}
              </button>

            </div>

          )}

          {/* EXCEL UPLOAD */}

          {activeTab === "excel" && (

            <div className="excel-box">

              <input
                type="file"
                accept=".xlsx,.csv"
                onChange={(e) => setExcelFile(e.target.files[0])}
              />

              <p>
                Excel Columns:
                <br />
                <b>regNo, name, department, dob, mobile, email, batch, shift</b>
              </p>

              <button className="primary-btn" onClick={handleExcelUpload}>
                {loading ? "UPLOADING..." : "UPLOAD EXCEL"}
              </button>

            </div>

          )}

        </div>

      </div>

    </div>
  );
}

export default AddUser;