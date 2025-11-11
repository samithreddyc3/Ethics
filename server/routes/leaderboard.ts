import { RequestHandler } from "express";
import { LeaderboardResponse, LeaderboardEntry } from "@shared/api";

// In-memory storage - in production, this would come from a database
const leaderboardData: Array<LeaderboardEntry> = [
  {
    id: "1",
    name: "Alex",
    score: 92,
    tier: "Healthy Mindset",
    completedAt: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: "2",
    name: "Jordan",
    score: 78,
    tier: "Developing Awareness",
    completedAt: new Date(Date.now() - 172800000).toISOString(),
  },
  {
    id: "3",
    name: "Morgan",
    score: 85,
    tier: "Healthy Mindset",
    completedAt: new Date(Date.now() - 259200000).toISOString(),
  },
];

export const handleGetLeaderboard: RequestHandler = (req, res) => {
  try {
    const limit = parseInt(req.query.limit as string) || 10;

    // Sort by score descending and take top entries
    const topEntries = [...leaderboardData]
      .sort((a, b) => b.score - a.score)
      .slice(0, limit);

    const response: LeaderboardResponse = {
      entries: topEntries,
      totalCount: leaderboardData.length,
    };

    res.json(response);
  } catch (error) {
    res.status(500).json({
      error: "Failed to fetch leaderboard",
    });
  }
};

export const handleAddToLeaderboard: RequestHandler = (req, res) => {
  try {
    const { name, score, tier } = req.body;

    if (!name || score === undefined || !tier) {
      return res.status(400).json({
        error: "Missing required fields",
      });
    }

    const entry: LeaderboardEntry = {
      id: `entry_${Date.now()}`,
      name,
      score,
      tier,
      completedAt: new Date().toISOString(),
    };

    leaderboardData.push(entry);

    res.json({
      success: true,
      entry,
    });
  } catch (error) {
    res.status(500).json({
      error: "Failed to add leaderboard entry",
    });
  }
};
