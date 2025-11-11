import { RequestHandler } from "express";
import { ScoreResponse, ScoreSubmission } from "@shared/api";

// In-memory storage for demo purposes
// In production, use a database like Supabase, Neon, or MongoDB
const scores: Array<ScoreSubmission & { id: string; completedAt: string }> = [];

export const handlePostScore: RequestHandler = (req, res) => {
  try {
    const submission = req.body as ScoreSubmission;

    if (
      !submission.name ||
      !submission.choices ||
      submission.totalScore === undefined
    ) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields",
      });
    }

    const scoreEntry = {
      id: `score_${Date.now()}`,
      ...submission,
      completedAt: new Date().toISOString(),
    };

    scores.push(scoreEntry);

    // Calculate leaderboard position
    const betterScores = scores.filter(
      (s) => s.totalScore > submission.totalScore,
    );
    const leaderboardPosition = betterScores.length + 1;

    const response: ScoreResponse = {
      success: true,
      message: "Score recorded successfully",
      leaderboardPosition,
    };

    res.json(response);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to record score",
    });
  }
};

export const handleGetScores = (_req: any, res: any) => {
  res.json(scores);
};
