const OTP = require("../models/otp.model");
const User = require("../models/users.model");
const sendOtpService = require("../serviceprovider/sendotponemailtoverifyemail");

const sendOtp = async (req, res) => {
  try {
    const { email } = req.body;

    // ✅ Step 1: Validate email
    if (!email) {
      return res
        .status(400)
        .json({ success: false, message: "Email is required" });
    }

    const normalizedEmail = email.trim().toLowerCase();

    // ✅ Step 2: Prevent OTP spamming (cooldown 1 minute)
    const existingOtp = await OTP.findOne({ email: normalizedEmail });
    if (existingOtp) {
      const otpAge = Date.now() - existingOtp.createdAt.getTime();
      if (otpAge < 60 * 1000) {
        // 1 min cooldown
        return res.status(429).json({
          success: false,
          message: "Please wait 1 minute before requesting a new OTP",
        });
      }

      // Delete old OTP if expired
      await OTP.deleteOne({ email: normalizedEmail });
    }

    // ✅ Step 3: Optional - Check if user exists
    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      console.log(`⚠️ OTP requested for existing user: ${normalizedEmail}`);
      // You may optionally block OTP for registered users if it's signup-only
    }

    // ✅ Step 4: Generate & send OTP
    const otp = await sendOtpService(normalizedEmail);

    // ✅ Step 5: Respond
    res.status(200).json({
      success: true,
      message: "OTP sent successfully",
      email: normalizedEmail,
      // otp: otp, // ⚠️ Uncomment only for testing, remove in production
    });
  } catch (error) {
    console.error("❌ Error in sendOtp controller:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Failed to send OTP. Please try again.",
    });
  }
};

const verifyOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).json({ message: "Email and OTP are required" });
    }

    const otpRecord = await OTP.findOne({ email, otp });
    if (!otpRecord) {
      return res.status(400).json({ message: "Invalid or expired OTP" });
    }

    // ✅ Mark as verified
    otpRecord.verifiedAt = new Date();
    otpRecord.otp = null; // mark as verified
    await otpRecord.save();
    // otpRecord.verified = true;
    // otpRecord.otp = null; // clear OTP
    // await otpRecord.save();

    res.status(200).json({ message: "OTP verified successfully" });
  } catch (error) {
    console.error("OTP Verification Error:", error);
    res.status(500).json({ message: error.message });
  }
};

module.exports = { sendOtp, verifyOtp };
