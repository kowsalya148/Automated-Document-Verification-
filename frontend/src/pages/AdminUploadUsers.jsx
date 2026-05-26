import { useState } from "react";

function AdminUploadUsers() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const uploadExcel = async () => {
    if (!file) return alert("Please select a file");

    const formData = new FormData();
    formData.append("file", file);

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

      if (!res.ok) throw new Error(data.error);

      alert(data.message || "Upload Successful");

    } catch (err) {
      alert("Upload failed");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "40px" }}>
      <h2>Upload Student Excel</h2>

      <input
        type="file"
        accept=".xlsx,.csv"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <br /><br />

      <button onClick={uploadExcel} disabled={loading}>
        {loading ? "Uploading..." : "UPLOAD"}
      </button>
    </div>
  );
}

export default AdminUploadUsers;