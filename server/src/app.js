import cors from "cors";
import express from "express";
import { healthRouter } from "./routes/health.js";

export const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL ?? "http://localhost:5173",
  }),
);
app.use(express.json({ limit: "1mb" }));

app.use("/api/health", healthRouter);

app.use((request, response) => {
  response.status(404).json({
    error: "Rota não encontrada",
    path: request.path,
  });
});
