import Header from "../components/Header";
import Footer from "../components/Footer";
import "../styles/UploadSuccess.css";

function UploadSuccess() {
  return (
    <>
      <Header />

      <div className="success-page">
        <div className="success-card">
          <div className="success-icon">✔</div>
          <h2>Documents Uploaded Successfully</h2>
          <p>Your documents have been verified and submitted.</p>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default UploadSuccess;
