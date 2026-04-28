import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { errorHandler } from "./middleware/errorMiddleware.js";

dotenv.config();

import userRoutes from "./routes/user.routes.js";

const app = express();

//  Fix CORS
app.use(cors());

//   Increase payload size limit
app.use(express.json({ limit: "20mb" }));
app.use(express.urlencoded({ limit: "20mb", extended: true }));

// Routes
app.use("/api/users", userRoutes);

// Global error handler
app.use(errorHandler);

export default app;