import "dotenv/config";
import express from "express";
import cors from "cors";
import { handleDemo } from "./routes/demo";
import { handleGetScenarios } from "./routes/scenarios";
import { handlePostScore, handleGetScores } from "./routes/score";
import {
  handleGetLeaderboard,
  handleAddToLeaderboard,
} from "./routes/leaderboard";

export function createServer() {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Example API routes
  app.get("/api/ping", (_req, res) => {
    const ping = process.env.PING_MESSAGE ?? "ping";
    res.json({ message: ping });
  });

  app.get("/api/demo", handleDemo);

  // Game API routes
  app.get("/api/scenarios", handleGetScenarios);
  app.post("/api/score", handlePostScore);
  app.get("/api/scores", handleGetScores);
  app.get("/api/leaderboard", handleGetLeaderboard);
  app.post("/api/leaderboard", handleAddToLeaderboard);

  return app;
}
