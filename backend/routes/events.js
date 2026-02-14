const express = require("express");
const router = express.Router();

let events = [];

// Mark attendance
router.post("/attendance", (req, res) => {
  const { eventId, student } = req.body;

  const event = events.find(e => e.id === eventId);

  if (!event) {
    return res.status(404).json({ message: "Event not found" });
  }

  if (!event.attended) event.attended = [];
  if (!event.registered) event.registered = [];

  if (!event.attended.includes(student)) {
    event.attended.push(student);
  }

  res.json({ message: "Attendance marked" });
});

module.exports = router;
