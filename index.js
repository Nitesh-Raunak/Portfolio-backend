import express from "express";// Express framework
import dotenv from "dotenv";// For environment variables
import cors from "cors";// For handling CORS
import helmet from "helmet";// For security headers
import morgan from "morgan";// For logging
import connectDB from "./config/db.js";// Database connection
import contactRoutes from "./routes/contactRoutes.js";// Contact routes

dotenv.config();

const app = express();

// ✅ Security headers
app.use(helmet());

// ✅ Request logging
app.use(morgan("combined"));

// ✅ CORS
app.use(
  cors({
    origin: [process.env.CLIENT_ORIGIN, "http://localhost:3000"],
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type", "x-admin-secret"],
    credentials: true,
  })
);

// ✅ Parse JSON
app.use(express.json());

// ✅ Rate limiting (optional)
import rateLimit from "express-rate-limit";
const limiter = rateLimit({
  windowMs: 60 * 1000,
  max: 10,
  message: "Too many requests from this IP, try again later",
});
app.use("/api/contact", limiter);

// ✅ API routes
app.use("/api/contact", contactRoutes);

// ✅ Health route
app.get("/", (req, res) => res.send("Backend is live 🚀"));

// ✅ Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, error: "Internal Server Error" });
});

// ✅ PORT
const PORT = process.env.PORT || 10000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  connectDB();
});
