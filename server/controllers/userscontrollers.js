const verifyEmailDomain = require("../utils/verifyEmailDomain");

const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const User = require("../models/users.model");
const OTP = require("../models/otp.model");

const registerUser = async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;

    // ✅ Step 0: Basic input validation
    if (!name || !email || !password || !phone) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // ✅ Step 1: Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: "Invalid email format" });
    }

    // ✅ Step 2: Check if email domain is valid
    const isDomainValid = await verifyEmailDomain(email);
    if (!isDomainValid) {
      return res.status(400).json({
        message: "Invalid email domain. Please use a valid email provider.",
      });
    }
    // ✅ Step 3: Ensure email is verified (check from OTP model)
    const otpRecord = await OTP.findOne({ email });

    if (!otpRecord || otpRecord.otp !== null) {
      return res.status(403).json({ message: "Email not verified yet" });
    }

    // ✅ Step 3a: Check if verification is still valid (1–2 hours limit)
    const verificationTimeLimit = 2 * 60 * 60 * 1000; // 2 hours in ms
    const currentTime = Date.now();
    const verifiedAt = otpRecord.verifiedAt; // Make sure you store this timestamp when OTP is verified

    if (!verifiedAt || currentTime - verifiedAt > verificationTimeLimit) {
      return res.status(403).json({
        message:
          "Verification expired. Please resend OTP to verify your email again.",
      });
    }
    // ✅ Step 3: Prevent duplicate registrations
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: "Email already registered" });
    }

    // ✅ Step 4: Hash the password before saving
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // ✅ Step 5: Create new user
    const newUser = new User({
      name,
      email,
      password: hashedPassword, // Store hashed password
      phone,
    });

    const savedUser = await newUser.save();

    // ✅ Step 6: Delete OTP record (mark complete)
    await OTP.deleteOne({ email });
    res
      .status(201)
      .json({ message: "User registered successfully", savedUser });
  } catch (error) {
    console.error("Register User Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // ✅ Basic input validation
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required" });
    }

    // ✅ Validate password length
    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters long",
      });
    }

    // ✅ Check if user exists
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // ✅ Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // ✅ Generate JWT token
    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET_KEY,
      { expiresIn: "1h" } // Token expires in 1 hour
    );
    // ✅ Login successful
    res.status(200).json({
      message: "User logged in successfully",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
      },
    });
  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = {
  registerUser,
  loginUser,
};
