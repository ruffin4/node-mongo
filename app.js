import express from "express";
import routes from "./src/routes/index.js";
import errorMiddleware from "./src/middlewares/error.middleware.js";

const app = express();
app.use(express.json());

// Routes
app.use("/api", routes);

// Error Handler
app.use(errorMiddleware);

export default app;
