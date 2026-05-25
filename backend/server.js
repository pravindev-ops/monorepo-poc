const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.send("Backend Running - GitHub Actions PoC Success");
});

app.get("/health", (req, res) => {
  res.json({
    status: "healthy",
    service: "backend-poc",
  });
});

const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
  console.log(`Server started on ${PORT}`);
});