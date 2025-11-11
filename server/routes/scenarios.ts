import { RequestHandler } from "express";
import { ScenariosResponse } from "@shared/api";

export const handleGetScenarios: RequestHandler = async (req, res) => {
  try {
    const count = parseInt(req.query.count as string) || 6;

    // In a real app, this would fetch from a database
    // For now, we rely on the client loading scenarios.json
    const response: ScenariosResponse = {
      scenarios: [],
      count: count,
    };

    res.json(response);
  } catch (error) {
    res.status(500).json({ error: "Failed to load scenarios" });
  }
};
