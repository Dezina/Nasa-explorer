const express = require("express");
const cors = require("cors");
require("dotenv").config();

const nasaRoutes = require("./routes/nasaRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/nasa", nasaRoutes);

app.get("/", (req, res) => {
  res.send("NASA API backend running 🚀");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () =>
  console.log(`Server running on port ${PORT}`)
);