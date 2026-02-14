const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");

const app = express();
const SECRET = "supersecretkey";

/* 🔥 VERY IMPORTANT: Put CORS at TOP */
app.use(cors({
  origin: "http://localhost:3000",
  credentials: true
}));

/* 🔥 Handle preflight globally */
app.options("*", cors());

app.use(express.json());

const users = [
  { username: "admin", password: "1234", role: "admin" },
  { username: "canteen", password: "1234", role: "canteen" },
  { username: "student1", password: "1234", role: "student" }
];
let events = [];
let eventIdCounter = 1;

app.post("/api/login", (req, res) => {
  console.log("Login hit"); // debug

  const { username, password } = req.body;

  const user = users.find(
    (u) => u.username === username && u.password === password
  );

  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const token = jwt.sign(
    { username: user.username, role: user.role },
    SECRET,
    { expiresIn: "1h" }
  );

  res.json({ token, role: user.role });
});
const eventsRoute = require("./routes/events");

app.use("/api/events", eventsRoute);


app.listen(5001, () => {
  console.log("Server running on port 5001");
});
