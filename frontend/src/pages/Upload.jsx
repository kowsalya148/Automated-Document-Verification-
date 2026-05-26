import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "../styles/Upload.css";

function Upload() {

  const navigate = useNavigate();

  const [regNo, setRegNo] = useState("");

  const [docStatus, setDocStatus] = useState({
    employment: null,
    higher_studies: null,
    self_employment: null,
    undertaking: null
  });

  const [loadingCategory, setLoadingCategory] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);

  /* ================= CHECK LOGIN ================= */

  useEffect(() => {
    const storedRegNo = localStorage.getItem("username");

    if (!storedRegNo) {
      alert("Session expired. Please login again.");
      navigate("/login");
    } else {
      setRegNo(storedRegNo);
    }
  }, [navigate]);

  /* ================= ✅ LOGOUT FUNCTION ================= */

  const handleLogout = () => {
    localStorage.removeItem("username");   // remove session
    navigate("/login");                    // redirect
  };

  /* ================= HANDLE UPLOAD ================= */

  const handleUpload = async (file, category) => {

    if (!file) return;

    if (!regNo) {
      alert("User not logged in");
      return;
    }

    const formData = new FormData();

    formData.append("file", file);
    formData.append("category", category);
    formData.append("regNo", regNo);

    try {

      setLoadingCategory(category);

      const response = await fetch(
        "http://localhost:5001/api/documents/upload",
        {
          method: "POST",
          body: formData
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.error || "Upload failed");
        return;
      }

      setDocStatus(prev => ({
        ...prev,
        [category]: {
          status: data.status
        }
      }));

    } catch (error) {

      console.error("Upload Error:", error);
      alert("Server error. Make sure backend is running.");

    } finally {

      setLoadingCategory(null);

    }
  };

  /* ================= SUBMIT CONDITION ================= */

  const allUploaded =
    docStatus.employment?.status === "REAL" &&
    docStatus.higher_studies?.status === "REAL" &&
    docStatus.self_employment?.status === "REAL" &&
    docStatus.undertaking !== null;

  /* ================= STATUS DISPLAY ================= */

  const StatusDisplay = ({ doc, category }) => {

    if (loadingCategory === category)
      return <span style={{ color: "blue" }}>Checking...</span>;

    if (!doc) return null;

    if (doc.status === "REAL")
      return <span className="tick">✔ REAL</span>;

    if (doc.status === "FAKE")
      return <span className="cross">✖ FAKE</span>;

    if (doc.status === "MANUAL")
      return (
        <span style={{ color: "orange", fontWeight: "bold" }}>
          ⚠ Manual Review
        </span>
      );

    return null;
  };

  /* ================= SUBMIT ================= */

  const handleSubmit = () => {
    setShowSuccess(true);
  };

  /* ================= UI ================= */

  return (
    <>
      <Header />

      {/* NAVBAR */}
      <div className="navbar">
        <a href="/">Home</a>
        <a href="/login">Registration / Login</a>

        {/* ✅ LOGOUT BUTTON */}
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <div className="upload-page">
        <div className="upload-card">

          <h2>Document Verification</h2>
          <p>Upload documents for verification</p>

          {[
            "employment",
            "higher_studies",
            "self_employment",
            "undertaking"
          ].map((category) => (
            <div key={category} className="upload-group">

              <label>
                {category.replace("_", " ").toUpperCase()}
              </label>

              <input
                type="file"
                accept=".jpg,.jpeg,.png,.pdf"
                onChange={(e) =>
                  handleUpload(e.target.files[0], category)
                }
              />

              <StatusDisplay
                doc={docStatus[category]}
                category={category}
              />

            </div>
          ))}

          <button
            className="submit-btn"
            disabled={!allUploaded}
            onClick={handleSubmit}
          >
            SUBMIT
          </button>

          {showSuccess && (
            <div className="success-message">
              ✔ Documents submitted successfully!
            </div>
          )}

        </div>
      </div>

      <Footer />
    </>
  );
}

export default Upload;