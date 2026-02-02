const express = require("express");
const fs = require("fs");
const app = express();

app.use(express.json());
app.use(express.static("."));

app.post("/api/signup", (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.json({ success: false });
  }

  fs.appendFileSync("emails.txt", email + "\n");

  res.json({ success: true });
});

app.listen(3000, () => console.log("Server running on port 3000"));
