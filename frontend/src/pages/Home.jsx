import "../styles/Home.css";
import logo from "../assets/logo.png";
import principal from "../assets/dblogo1.png";
import statue from "../assets/statue.png";
import banner from "../assets/banner.png";
import Header from "../components/Header";
import Footer from "../components/Footer";
import  "../styles/Footer.css";


function Home() {
  return (
    <>
      <Header/>
      {/* NAVBAR */}
      <div className="navbar">
        <a href="/">Home</a>
        <a href="/login">Registration / Login</a>
      </div>

      {/* BANNER SECTION */}
      <div className="banner-section">
        {/* <img src={statue} alt="statue" className="statue-img" /> */}
        <img src={banner} alt="convocation" className="banner-img" />
      </div>

      <div className="highlight">
        50<sup>th</sup> Graduation Day – The date of Graduation will be intimated to you later
      </div>

      {/* INFORMATION */}
      <div className="content">
        <h2>Information & Instructions:</h2>

        <p>
          Greetings from Principal’s desk. We are getting ready for the graduation
          day. Students graduated in <b>November 2024, April 2025 & June 2025</b>
          are requested to register through the College Website.
        </p>

        <p>
          The eligible students are asked to follow the instructions carefully.
          <b> The last date for registration is 10th January 2026.</b>
        </p>

        <h3>Kindly provide the following:</h3>
        <ol>
          <li>
            Proof of your Employment / Higher Studies / Self Employment to be uploaded
          </li>
          <li>
            If you don’t fall under any category, submit an undertaking counter
            signed by the Principal. This document has to be uploaded.
          </li>
        </ol>

        <p className="note">
          Note: Without uploading the above documents you cannot register for the
          graduation. Documents will be verified before permitting you to download
          the Admit Card.
        </p>

        <h2>Please Follow the Instructions Carefully:</h2>
        <ul>
          <li>Be in the campus at 8.30 a.m.</li>
          <li>Only online registration allowed. No spot registration.</li>
          <li>Advance payment of Rs.700/- for gown and administrative expenses.</li>
          <li>Return gown after the function to receive caution deposit.</li>
          <li>SMS confirmation will be sent after approval.</li>
        </ul>

        <h2>Who is eligible for graduation?</h2>
        <p>
          50<sup>th</sup> Graduation – Candidates passed in
          <b> November 2024, April 2025 & June 2025</b>
        </p>
      </div>

      {/* FOOTER */}
      <Footer/>
    </>
  );
}

export default Home;
