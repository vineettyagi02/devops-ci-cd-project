const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("DevOps CI/CD Project Running Successfully 🚀");
});

app.listen(3001, () => {
  console.log("Server running on port 3000");
});
