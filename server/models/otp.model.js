const mongoose = require("mongoose");

const otpSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
  },
  otp: {
    type: String,
    required: false, // ✅ allow null after verification
    default: null,
  },
  verified: {
    type: Boolean,
    default: false, // ✅ track whether user verified OTP
  },
   verifiedAt: {
    type: Date, // timestamp when OTP was verified
    default: null,
  },
  createdAt: {
    type: Date,
    default: Date.now,
    expires: 600, // auto-delete after 10 minutes
  },
});

module.exports = mongoose.model("OTP", otpSchema);
