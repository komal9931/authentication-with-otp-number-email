const nodemailer = require("nodemailer");
const OTP = require("../models/otp.model");
const verifyEmailDomain = require("../utils/verifyEmailDomain");

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_SERVICE, // or use 'smtp.ethereal.email' for testing
  port: 465,
  secure: true,
  auth: {
    user: process.env.SMTP_EMAIL,
    pass: process.env.SMTP_PASSWORD,
  },
  //   auth: {
  //     user: "pankaj7559kumar@gmail.com",
  //     pass: "vusf cmjq oaty iwnu", // ⚠️ move this to .env later!
  //   },
});

async function sendOtp(email) {
  try {
    // ✅ Step 1: Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      throw new Error("Invalid email format");
    }

    // ✅ Step 2: Check email domain (if real mail server exists)
    const isDomainValid = await verifyEmailDomain(email);
    if (!isDomainValid) {
      throw new Error(
        "Invalid email domain. Please use a valid email provider."
      );
    }

    // ✅ Step 3: Generate 4-digit OTP (convert to string)
    const otp = Math.floor(1000 + Math.random() * 9000).toString();
    console.log("🔢 Generated OTP:", otp);

    // ✅ Step 4: Send email
    const info = await transporter.sendMail({
      from: "Pankaj Kumar <pankaj7559kumar@gmail.com>",
      to: email,
      subject: "Your OTP Code",
      html: `<h2 style="color: orange;">Your OTP is: <b>${otp}</b></h2>`,
    });

    console.log("📧 Message sent:", info.messageId);

    // ✅ Step 5: Save OTP in DB only if mail sent successfully
    await OTP.findOneAndUpdate(
      { email },
      { otp, createdAt: new Date() },
      {
        upsert: true,
        new: true,
        runValidators: true,
        setDefaultsOnInsert: true,
      }
    );

    console.log("✅ OTP saved to DB for:", email);
    return otp;
  } catch (error) {
    console.error("❌ Error sending OTP:", error.message);
    throw error;
  }
}
module.exports = sendOtp;
