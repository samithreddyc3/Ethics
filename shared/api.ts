/**
 * Shared code between client and server
 * Useful to share types between client and server
 * and/or small pure JS functions that can be used on both client and server
 */

import { Scenario, UserChoice } from "./scenarios";

/**
 * Example response type for /api/demo
 */
export interface DemoResponse {
  message: string;
}

/**
 * API response for fetching scenarios
 */
export interface ScenariosResponse {
  scenarios: Scenario[];
  count: number;
}

/**
 * API request/response for score submission
 */
export interface ScoreSubmission {
  name: string;
  choices: UserChoice[];
  totalScore: number;
  tags: string[];
}

export interface ScoreResponse {
  success: boolean;
  message: string;
  leaderboardPosition?: number;
}

/**
 * API response for leaderboard
 */
export interface LeaderboardEntry {
  id: string;
  name: string;
  score: number;
  tier: "At Risk" | "Developing Awareness" | "Healthy Mindset";
  completedAt: string;
}

export interface LeaderboardResponse {
  entries: LeaderboardEntry[];
  totalCount: number;
}
