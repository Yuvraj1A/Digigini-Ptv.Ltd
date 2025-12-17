import { useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
export default function Onboarding() {
  const navigate = useNavigate();
 const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const sendOtp = () => {
    if (!mobile) {
      alert("Please enter mobile number");
      return;
    }
     axios
      .post("https://partner.digigini.com/api/generate_otp", {
        mobile_no: mobile,
      })
      .then((res) => {
        alert(res.data.message);
        setOtpSent(true);
      })
      .catch((err) => {
        console.log(err);
        alert("OTP failed");
      });
  };
const handleSubmit = (e) => {
  e.preventDefault();

  axios
    .post("https://partner.digigini.com/api/onboarding_request", {
      name: name,
      email_id: email,
      mobile_no: mobile,
      otp: otp,
    })
    .then((res) => {
      alert(res.data.message);
      navigate("/dashboard");
    })
    .catch((err) => {
      console.log(err);
      alert("Submission failed");
    });
};


  return (
    <div style={container}>
      <form onSubmit={handleSubmit} style={card}>
        <img
  src="/logo.png"
  alt="Company Logo"
  style={{
    width: "120px",
    display: "block",
    margin: "0 auto 20px"
  }}
/>

        <h2 style={heading}>Welcome to DigiGini 🚀</h2>
        <p style={subText}>Complete your onboarding to continue</p>

       <div style={grid}>
  <input
    style={input}
    placeholder="Full Name"
    value={name}
    onChange={(e) => setName(e.target.value)}
  />

  <input
    style={input}
    placeholder="Email Address"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
  />

  <input
    style={input}
    placeholder="Phone Number"
    value={mobile}
    onChange={(e) => setMobile(e.target.value)}
  />

  <input style={input} placeholder="City" />
  <input style={input} placeholder="State" />
</div>


     {/* 🔹 Generate OTP Button */}
<button
  type="button"
  onClick={sendOtp}
  style={{ ...primaryBtn, marginTop: "10px" }}
>
  Generate OTP
</button>

{/* 🔹 OTP Input (sirf jab OTP bheja ho) */}
{otpSent && (
  <input
    style={{ ...input, marginTop: "15px" }}
    placeholder="Enter OTP"
    value={otp}
    onChange={(e) => setOtp(e.target.value)}
  />
)}

{/* 🔹 Submit Button */}
<button type="submit" style={primaryBtn}>
  Continue to Dashboard
</button>

{/* 🔹 Login Button */}
<button
  type="button"
  onClick={() => navigate("/login")}
  style={secondaryBtn}
>
  Already have an account? Login
</button>

      </form>
    </div>
  );
}

/* ================= STYLES ================= */

const container = {
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "linear-gradient(135deg, #2196F3, #21CBF3)",
  padding: "20px"
};

const card = {
  width: "100%",
  maxWidth: "600px",
  background: "#fff",
  padding: "35px",
  borderRadius: "16px",
  boxShadow: "0 10px 30px rgba(0,0,0,0.15)"
};

const heading = {
  textAlign: "center",
  marginBottom: "8px",
  color: "#333"
};

const subText = {
  textAlign: "center",
  marginBottom: "25px",
  color: "#777"
};

const grid = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "15px"
};

const input = {
  padding: "12px",
  borderRadius: "10px",
  border: "1px solid #ccc",
  fontSize: "14px",
  outline: "none"
};

const primaryBtn = {
  width: "100%",
  padding: "14px",
  marginTop: "25px",
  borderRadius: "10px",
  background: "#2196F3",
  color: "#fff",
  border: "none",
  fontSize: "16px",
  fontWeight: "bold",
  cursor: "pointer"
};

const secondaryBtn = {
  width: "100%",
  padding: "12px",
  marginTop: "12px",
  borderRadius: "10px",
  background: "transparent",
  color: "#2196F3",
  border: "2px solid #2196F3",
  fontSize: "15px",
  cursor: "pointer"
};
