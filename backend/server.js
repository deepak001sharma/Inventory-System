import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import connectDB from "./config/db.js";

import authRoutes from "./routes/auth.routes.js";
import categoryRoutes from "./routes/category.routes.js";
import productRoutes from "./routes/product.routes.js";
import dashboardRoutes from "./routes/dashboard.routes.js";
import PaymentstatusRoutes from "./routes/Paymentstatus.routes.js";
import profileRoutes from "./routes/Profile.routes.js";
import chatbotRoutes from "./routes/chatbot.routes.js";

// Load environment variables
dotenv.config();

// Connect to database
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/products", productRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/paymentstatus", PaymentstatusRoutes);
app.use("/api/profile", profileRoutes);
app.use("/uploads", express.static("uploads")); // Serve uploaded files
app.use("/api/chatbot", chatbotRoutes);

// ✅ Home route (fix for "Cannot GET /")
app.get("/", (req, res) => {
  res.send("Server is running...");
});
app.get("/abc", (req, res) => {
  res.send("ABC Working");
});

// Error handler (always last)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    message: "Server Error",
    error: err.message,
  });
});

// Port
const PORT = process.env.PORT || 5000;

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});