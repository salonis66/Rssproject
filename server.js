const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");

const routeHandler = require("./routes/pdf");

dotenv.config();

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.set("view engine", "ejs");
app.set("views", "views");

// app.use("/uploads", express.static("uploads"));

/* =======================
   MongoDB Connection
======================= */

let isConnected = false;

const connectDB = async () => {
  if (isConnected) return;

  try {
    const db = await mongoose.connect(process.env.MONGO_URL);
    isConnected = db.connections[0].readyState;
    console.log("MongoDB connected");
  } catch (error) {
    console.error("MongoDB error:", error.message);
    throw error;
  }
};

/* =======================
   Middleware to connect DB
======================= */
app.use(async (req, res, next) => {
  await connectDB();
  next();
});

/* =======================
   Routes
======================= */
app.use(routeHandler);

app.get("/", (req, res) => {
  res.send("API running 🚀");
});

/* =======================
   Error Handler
======================= */
app.use((err, req, res, next) => {
  res.status(400).json({ error: err.message });
});

// const PORT = process.env.PORT || 3000;
// app.listen(PORT, () => {
//   console.log(`Server running at http://localhost:${PORT}`);
// });

/* ❌ DO NOT USE app.listen() */
module.exports = app;
