import { useEffect, useState } from "react";
import { FaEye } from "react-icons/fa";
import "../styles/Admin.css";

function ManualReview() {
  const [docs, setDocs] = useState([]);
  const [selected, setSelected] = useState(null);
  const [remark, setRemark] = useState("");
  const [loading, setLoading] = useState(true);

  /* ================= FETCH DOCUMENTS ================= */

  const fetchDocs = async () => {
    try {
      const res = await fetch(
        "http://localhost:5001/api/admin/manual-review"
      );

      const data = await res.json();

      setDocs(data);
    } catch (err) {
      console.error("Error fetching documents:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDocs();
  }, []);

  /* ================= APPROVE / REJECT ================= */

  const handleAction = async (status) => {
    try {
      await fetch(
        `http://localhost:5001/api/admin/manual-review/${selected._id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            status,
            remark
          })
        }
      );

      setSelected(null);
      setRemark("");

      fetchDocs();
    } catch (err) {
      console.error("Action failed:", err);
    }
  };

  /* ================= UI ================= */

  return (
    <div className="admin-main">
      <div className="card">
        <h2>Manual Review Documents</h2>

        {loading ? (
          <p>Loading documents...</p>
        ) : docs.length === 0 ? (
          <p>No documents pending for manual review.</p>
        ) : (
          <table className="admin-table-2">
            <thead>
              <tr>
                <th>Reg No</th>
                <th>Category</th>
                <th>Status</th>
                <th>View</th>
              </tr>
            </thead>

            <tbody>
              {docs.map((d) => (
                <tr key={d._id}>
                  <td>{d.regNo || "N/A"}</td>
                  <td>{d.category}</td>

                  {/* Manual review status */}
                  <td>
                    {d.aiStatus === "MANUAL"
                      ? "Manual Review"
                      : `${d.confidenceScore || 0}%`}
                  </td>

                  <td>
                    <button
                      className="view-btn"
                      onClick={() => setSelected(d)}
                    >
                      <FaEye />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* ================= MODAL ================= */}

      {selected && (
        <div className="modal">
          <div className="modal-box">
            <h3>{selected.category} Document</h3>

            <iframe
              src={`http://localhost:5001/${selected.filePath}`}
              width="100%"
              height="350px"
              title="Document Preview"
            />

            <textarea
              placeholder="Enter admin remark..."
              value={remark}
              onChange={(e) => setRemark(e.target.value)}
            />

            <div className="modal-actions">
              <button
                onClick={() => handleAction("Approved")}
                className="primary-btn"
              >
                APPROVE
              </button>

              <button
                onClick={() => handleAction("Rejected")}
                className="danger"
              >
                REJECT
              </button>

              <button
                onClick={() => setSelected(null)}
                className="secondary"
              >
                CLOSE
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ManualReview;