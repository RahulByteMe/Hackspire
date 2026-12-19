import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import otpRoutes from "./routes/verification.routes.js";
import electionRoutes from "./routes/election.routes.js";
import voteRoutes from "./routes/vote.routes.js";
import getResults from "./routes/result.routes.js";

dotenv.config();

const app = express();
const frontendOrigin = process.env.FRONTEND_URL || "http://localhost:5173";

// Middlewares
app.use(cors({
  origin: frontendOrigin,
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health route
app.get("/", (req, res) => {
  res.json({ message: "Backend running 🚀" });
});

// Routes
app.use("/api/otp", otpRoutes);
app.use("/api/election", electionRoutes);
app.use("/api/vote", voteRoutes);
app.use("/api/result",getResults);


export default app;
