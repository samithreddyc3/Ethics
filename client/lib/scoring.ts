import { UserProfile } from "@shared/scenarios";

export function calculateResilienceScore(profile: UserProfile): number {
  const health = profile.totalHealth || 0;
  const legal = profile.totalLegal || 0;
  const social = profile.totalSocial || 0;

  // Weighted calculation
  const contribution = 0.5 * health + 0.3 * legal + 0.2 * social;

  // Normalize to 0-100 scale (assuming health/legal/social are roughly -10 to 10 per scenario)
  // With 5-7 scenarios, the range is approximately -350 to 350
  const normalized = Math.max(
    0,
    Math.min(100, ((contribution + 175) / 350) * 100),
  );

  return Math.round(normalized);
}

export function getResilienceTier(
  score: number,
): "At Risk" | "Developing Awareness" | "Healthy Mindset" {
  if (score <= 40) return "At Risk";
  if (score <= 70) return "Developing Awareness";
  return "Healthy Mindset";
}

export function generatePersonalizedMessage(
  profile: UserProfile,
  score: number,
  tier: string,
): string {
  const tags = new Set(profile.tags);
  const choiceCount = profile.choices.length;

  let message = "";

  if (tier === "At Risk") {
    message =
      "Your current path suggests you're vulnerable to peer pressure and risky choices. ";
    if (tags.has("help-seeking")) {
      message +=
        "The good news: you've shown some insight by considering seeking help. Keep building on that strength.";
    } else if (tags.has("avoidance")) {
      message +=
        "Consider reaching out to trusted people or professionals when facing stress—avoidance often leads to riskier decisions.";
    } else {
      message +=
        "Focus on building a stronger support network and developing healthier coping strategies.";
    }
  } else if (tier === "Developing Awareness") {
    message =
      "You're developing good judgment in many situations, but there's room to grow. ";
    if (tags.has("resilient")) {
      message +=
        "You've shown resilience—trust that strength and keep building on it.";
    } else if (tags.has("boundary-setting")) {
      message +=
        "Your ability to set boundaries is strong—use it consistently to protect your wellbeing.";
    } else {
      message +=
        "Work on deepening your connections and finding healthier outlets for stress.";
    }
  } else {
    message =
      "You've demonstrated strong resilience and healthy decision-making. ";
    if (tags.has("help-seeking")) {
      message +=
        "Your willingness to seek help when needed is a sign of true strength and wisdom.";
    } else if (tags.has("leadership")) {
      message +=
        "You're showing leadership qualities—use them to help others navigate difficult choices too.";
    } else {
      message +=
        "Your consistent healthy choices suggest a strong foundation for wellbeing.";
    }
  }

  return message;
}

export function analyzePatterns(profile: UserProfile): {
  strength: string;
  opportunity: string;
} {
  const tags = new Set(profile.tags);
  const choiceCount = profile.choices.length;

  let strength = "Consistency";
  let opportunity = "Growth";

  if (tags.has("help-seeking")) {
    strength = "Help-Seeking";
  } else if (tags.has("resilient")) {
    strength = "Resilience";
  } else if (tags.has("boundary-setting")) {
    strength = "Boundary-Setting";
  } else if (tags.has("leadership")) {
    strength = "Leadership";
  }

  if (tags.has("risk-taking") && !tags.has("resilient")) {
    opportunity = "Risk Assessment";
  } else if (tags.has("avoidance")) {
    opportunity = "Active Problem-Solving";
  } else if (tags.has("peer-pressure") && tags.size < 3) {
    opportunity = "Independence";
  } else if (!tags.has("help-seeking")) {
    opportunity = "Help-Seeking Skills";
  }

  return { strength, opportunity };
}
