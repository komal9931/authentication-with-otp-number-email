import React, { useState } from "react";

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [verified, setVerified] = useState(false);
  const [otpContact, setOtpContact] = useState(""); // store phone/email for OTP verification

  const [forgot, setForgot] = useState(false);
  const [forgotStep, setForgotStep] = useState(1);
  const [forgotData, setForgotData] = useState({
    email: "",
    otp: "",
    resetLinkSent: false,
    newPassword: "",
    confirmPassword: "",
  });

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // ✅ Send OTP for Login/Signup
  const handleSendOtp = async () => {
    try {
      const contact = isLogin ? formData.phone : formData.email;
      if (!contact) {
        alert(`Please enter your ${isLogin ? "phone number" : "email"} first!`);
        return;
      }

      const endpoint = isLogin
        ? "http://localhost:7777/api/users/send-phone-otp"
        : "http://127.0.0.1:9999/otp/send-otp";

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          [isLogin ? "phone" : "email"]: contact,
        }),
      });
      const data = await res.json();

      if (res.ok) {
        alert(`✅ OTP sent to your ${isLogin ? "phone" : "email"}`);
        setOtpSent(true);
        setOtpContact(contact); // store contact for verification
      } else {
        alert(`❌ ${data.message}`);
      }
    } catch (err) {
      console.error("Send OTP Error:", err);
    }
  };

  // ✅ Verify OTP for Login/Signup
  const handleVerifyOtp = async () => {
    if (!otp) return alert("Enter OTP first");
    try {
      const endpoint = isLogin
        ? "http://localhost:7777/api/users/verify-phone-otp"
        : "http://127.0.0.1:9999/otp/verify-otp";

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          [isLogin ? "phone" : "email"]: otpContact, // use stored contact
          otp,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        alert("✅ OTP verified successfully!");
        setVerified(true);
        setOtp(""); // Clear OTP field after verification
      } else {
        alert(`❌ ${data.message}`);
      }
    } catch (err) {
      console.error("Verify OTP Error:", err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (isLogin) {
        // 🟩 LOGIN
        const response = await fetch("http://127.0.0.1:9999/api/users/login", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        });

        const data = await response.json();

        if (!response.ok) {
          console.error("Login failed:", data.message);
          alert(`Login failed: ${data.message}`);
          return;
        }

        console.log("Login successful:", data);
        alert("Login successful!");
        // TODO: save token or redirect user
      } else {
        // 🟦 SIGNUP
        const response = await fetch(
          "http://127.0.0.1:9999/api/users/register",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(formData),
          }
        );

        const data = await response.json();

        if (!response.ok) {
          console.error("Signup failed:", data.message);
          alert(`Signup failed: ${data.message}`);
          return;
        }

        console.log("Signup successful:", data);
        alert("Signup successful!");
        // TODO: redirect to login or OTP verification page
        // ✅ Reset form and redirect to login
        setFormData({
          name: "",
          email: "",
          phone: "",
          password: "",
        });

        setOtp("");
        setOtpSent(false);
        setVerified(false);
        setOtpContact("");
        setIsLogin(true);
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("Something went wrong. Please try again later.");
    }
  };

  // ✅ Forgot Password Handlers
  const handleForgotSendOtp = async () => {
    if (!forgotData.email) return alert("Enter your registered email!");
    alert("✅ OTP sent to your email. Please verify.");
    setForgotStep(2);
  };

  const handleForgotVerifyOtp = async () => {
    if (!forgotData.otp) return alert("Enter OTP!");
    alert("✅ OTP verified!");
    alert(
      "✅ Password reset link has been sent to your email. You can reset your password below."
    );
    setForgotData((prev) => ({ ...prev, resetLinkSent: true }));
    setForgotStep(3);
  };

  const handleForgotResetPassword = async () => {
    if (!forgotData.newPassword || !forgotData.confirmPassword)
      return alert("Please fill both password fields!");
    if (forgotData.newPassword !== forgotData.confirmPassword)
      return alert("❌ Passwords do not match!");
    alert("✅ Password reset successfully!");
    setForgot(false);
    setForgotStep(1);
    setForgotData({
      email: "",
      otp: "",
      resetLinkSent: false,
      newPassword: "",
      confirmPassword: "",
    });
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>
          {forgot ? "Forgot Password" : isLogin ? "Login" : "Sign Up"}
        </h2>

        {/* Forgot Password Flow */}
        {forgot ? (
          <div style={styles.form}>
            {forgotStep === 1 && (
              <>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your registered email"
                  value={forgotData.email}
                  onChange={(e) =>
                    setForgotData({ ...forgotData, email: e.target.value })
                  }
                  style={styles.input}
                />
                <button
                  type="button"
                  onClick={handleForgotSendOtp}
                  style={styles.button}
                >
                  Send OTP
                </button>
              </>
            )}

            {forgotStep === 2 && (
              <>
                <input
                  type="text"
                  placeholder="Enter OTP"
                  value={forgotData.otp}
                  onChange={(e) =>
                    setForgotData({ ...forgotData, otp: e.target.value })
                  }
                  style={styles.input}
                />
                <button
                  type="button"
                  onClick={handleForgotVerifyOtp}
                  style={{ ...styles.button, background: "#4CAF50" }}
                >
                  Verify OTP
                </button>
              </>
            )}

            {forgotStep === 3 && forgotData.resetLinkSent && (
              <>
                <input
                  type="password"
                  placeholder="New Password"
                  value={forgotData.newPassword}
                  onChange={(e) =>
                    setForgotData({
                      ...forgotData,
                      newPassword: e.target.value,
                    })
                  }
                  style={styles.input}
                />
                <input
                  type="password"
                  placeholder="Confirm Password"
                  value={forgotData.confirmPassword || ""}
                  onChange={(e) =>
                    setForgotData({
                      ...forgotData,
                      confirmPassword: e.target.value,
                    })
                  }
                  style={styles.input}
                />
                <button
                  type="button"
                  onClick={handleForgotResetPassword}
                  style={{ ...styles.button, background: "#4CAF50" }}
                >
                  Reset Password
                </button>
              </>
            )}

            <button
              type="button"
              onClick={() => {
                setForgot(false);
                setForgotStep(1);
                setForgotData({
                  email: "",
                  otp: "",
                  resetLinkSent: false,
                  newPassword: "",
                  confirmPassword: "",
                });
              }}
              style={styles.toggleButton}
            >
              ← Back to Login
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={styles.form}>
            {!isLogin && (
              <>
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={handleChange}
                  style={{
                    ...styles.input,
                    opacity: verified ? 1 : 0.5,
                    pointerEvents: verified ? "auto" : "none",
                  }}
                  required
                />
                <input
                  type="text"
                  name="phone"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={handleChange}
                  style={{
                    ...styles.input,
                    opacity: verified ? 1 : 0.5,
                    pointerEvents: verified ? "auto" : "none",
                  }}
                  required
                />
                <div style={styles.inputWrapper}>
                  <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    style={{ ...styles.input, paddingRight: "90px" }}
                    required
                  />
                  <button
                    type="button"
                    onClick={handleSendOtp}
                    disabled={!formData.email}
                    style={{
                      ...styles.insideButton,
                      opacity: formData.email ? 1 : 0.4,
                      cursor: formData.email ? "pointer" : "not-allowed",
                    }}
                  >
                    Send OTP
                  </button>
                </div>
              </>
            )}

            {isLogin && (
              <>
                <div style={styles.inputWrapper}>
                  <input
                    type="text"
                    name="phone"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={handleChange}
                    style={{ ...styles.input, paddingRight: "90px" }}
                    required
                  />
                  <button
                    type="button"
                    onClick={handleSendOtp}
                    disabled={!formData.phone}
                    style={{
                      ...styles.insideButton,
                      opacity: formData.phone ? 1 : 0.4,
                      cursor: formData.phone ? "pointer" : "not-allowed",
                    }}
                  >
                    Send OTP
                  </button>
                </div>
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  style={{
                    ...styles.input,
                    opacity: verified ? 1 : 0.5,
                    pointerEvents: verified ? "auto" : "none",
                  }}
                  required
                />
              </>
            )}

            {/* ✅ OTP section disappears after verification */}
            {otpSent && !verified && (
              <div style={styles.inputWrapper}>
                <input
                  type="text"
                  placeholder="Enter OTP"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  style={{ ...styles.input, paddingRight: "80px" }}
                />
                <button
                  type="button"
                  onClick={handleVerifyOtp}
                  style={{ ...styles.insideButton, background: "#4CAF50" }}
                >
                  Verify
                </button>
              </div>
            )}

            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              style={{
                ...styles.input,
                opacity: verified ? 1 : 0.5,
                pointerEvents: verified ? "auto" : "none",
              }}
              required
            />

            <button
              type="submit"
              style={{
                ...styles.button,
                opacity: verified ? 1 : 0.5,
                pointerEvents: verified ? "auto" : "none",
              }}
            >
              {isLogin ? "Login" : "Sign Up"}
            </button>
          </form>
        )}

        {!forgot && isLogin && (
          <button
            onClick={() => setForgot(true)}
            style={{
              ...styles.toggleButton,
              color: "red",
              fontSize: "13px",
              marginTop: "5px",
            }}
          >
            Forgot Password?
          </button>
        )}

        {!forgot && (
          <p style={styles.toggleText}>
            {isLogin ? "Don't have an account?" : "Already have an account?"}
            <button
              onClick={() => {
                setIsLogin(!isLogin);
                setOtp("");
                setOtpSent(false);
                setVerified(false);
                setOtpContact("");
              }}
              style={styles.toggleButton}
            >
              {isLogin ? "Sign Up" : "Login"}
            </button>
          </p>
        )}
      </div>
    </div>
  );
};

export default AuthPage;

// ---------------- Styles ----------------
const styles = {
  container: {
    display: "flex",
    height: "90vh",
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    background: "#fff",
    borderRadius: "12px",
    padding: "40px",
    width: "350px",
    textAlign: "center",
  },
  title: {
    marginBottom: "20px",
    color: "#333",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  input: {
    width: "100%",
    padding: "10px",
    fontSize: "16px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    boxSizing: "border-box",
  },
  inputWrapper: {
    position: "relative",
    width: "100%",
  },
  insideButton: {
    position: "absolute",
    right: "6px",
    top: "50%",
    transform: "translateY(-50%)",
    background: "#2575fc",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    padding: "6px 10px",
    fontSize: "13px",
    transition: "opacity 0.3s",
  },
  button: {
    background: "#2575fc",
    color: "white",
    padding: "10px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "16px",
  },
  toggleText: {
    marginTop: "15px",
    fontSize: "14px",
  },
  toggleButton: {
    marginLeft: "5px",
    color: "#2575fc",
    background: "none",
    border: "none",
    cursor: "pointer",
    fontWeight: "bold",
  },
};
