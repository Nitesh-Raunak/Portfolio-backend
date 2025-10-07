import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import contactRoutes from "./routes/contactRoutes.js";

dotenv.config();
connectDB();

const app = express();

// ✅ CORS — safer for production
app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || "*", // <-- set your Vercel URL later CLIENT_URL
  })
);

// ✅ Parse JSON
app.use(express.json());

// ✅ API routes
app.use("/api/contact", contactRoutes);

// ✅ PORT handling for Render
const PORT = process.env.PORT || 5000;

app.get("/", (req, res) => {
  res.send("Backend is live 🚀");
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
