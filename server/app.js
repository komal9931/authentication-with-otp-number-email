require("dotenv").config({ quiet: true });
const cors = require("cors");

const express = require("express");
const app = express();

const db = require("./config/dbconnection");

const usersRoute = require("./routes/usersroute");
const otp = require("./routes/emailotproute");

// Middleware
app.use(
  cors({
    origin: "http://localhost:5173", // ✅ your frontend URL
    credentials: true, // ✅ allow cookies + auth headers
  })
);
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Routes
app.use("/api/users", usersRoute);

// email otp verification route
app.use("/otp", otp);

app.get("/", (req, res) => {
  res.send("Hello World!");
});

db().then(() => {
  console.log("db connnected successfully");

  app.listen(process.env.PORT, process.env.HOSTNAME, () => {
    console.log(
      `Server running at http://${process.env.HOSTNAME}:${process.env.PORT}/`
    );
  });
});
