import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import userRoute from "./routes/auth-route.js";
import campaignRoute from "./routes/campaign-route.js";

dotenv.config();

const app = express();
app.use(express.json());
const allowedOrigins = ["http://localhost:3000", process.env.CLIENT_URL].filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (allowedOrigins.indexOf(origin) !== -1 || !origin) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    }, 
  })
);

mongoose
  .connect(process.env.MONGO)
  .then(() => console.log("mongodb connected!"))
  .catch((err) => console.log(err));

app.use("/api/user", userRoute);
app.use("/api/campaign", campaignRoute);

app.get("/", (req, res) => {
  res.send("Hello from Fund Bux backend");
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server running on Port: ${PORT}`);
});

app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || "Internal Server Error";
  res.status(statusCode).json({
    success: false,
    statusCode,
    message,
  });
});
