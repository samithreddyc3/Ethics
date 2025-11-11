import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { UserProfile } from "@shared/scenarios";
import {
  calculateResilienceScore,
  getResilienceTier,
  generatePersonalizedMessage,
  analyzePatterns,
} from "@/lib/scoring";
import { Button } from "@/components/ui/button";
import { Share2, Download, Home } from "lucide-react";

const Report = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [score, setScore] = useState(0);
  const [tier, setTier] = useState<
    "At Risk" | "Developing Awareness" | "Healthy Mindset"
  >("Developing Awareness");

  useEffect(() => {
    const storedProfile = localStorage.getItem("userProfile");
    let userProfile: UserProfile | null = null;

    if (location.state?.profile) {
      userProfile = location.state.profile;
    } else if (storedProfile) {
      userProfile = JSON.parse(storedProfile);
    }

    if (!userProfile) {
      navigate("/");
      return;
    }

    setProfile(userProfile);
    const calculatedScore = calculateResilienceScore(userProfile);
    const calculatedTier = getResilienceTier(calculatedScore);
    setScore(calculatedScore);
    setTier(calculatedTier);
  }, [location, navigate]);

  if (!profile) {
    return null;
  }

  const message = generatePersonalizedMessage(profile, score, tier);
  const patterns = analyzePatterns(profile);

  const handleDownload = () => {
    const reportText = `
Resilience & Reflection Report
${new Date().toLocaleDateString()}

Player: ${profile.name}
Resilience Score: ${score}/100
Resilience Tier: ${tier}

Message:
${message}

Your Patterns:
- Strength: ${patterns.strength}
- Opportunity for Growth: ${patterns.opportunity}

Your Choices:
${profile.choices
  .map(
    (choice, i) => `
${i + 1}. ${choice.scenarioTitle}
   Your Choice: ${choice.selectedOptionText}
`,
  )
  .join("")}
`;

    const element = document.createElement("a");
    element.setAttribute(
      "href",
      "data:text/plain;charset=utf-8," + encodeURIComponent(reportText),
    );
    element.setAttribute("download", `resilience-report-${Date.now()}.txt`);
    element.style.display = "none";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const getTierColor = (tier: string) => {
    switch (tier) {
      case "At Risk":
        return "from-risk to-orange-600";
      case "Developing Awareness":
        return "from-warning to-amber-600";
      case "Healthy Mindset":
        return "from-success to-emerald-600";
      default:
        return "from-primary to-teal-700";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 py-8 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-2">
            Your Resilience Report
          </h1>
          <p className="text-muted-foreground">
            Personalized reflection on your simulation journey
          </p>
        </div>

        {/* Score Card */}
        <div
          className={`bg-gradient-to-br ${getTierColor(tier)} rounded-2xl p-8 text-black mb-6 shadow-lg`}
        >
          <div className="text-center">
            <p className="text-lg opacity-90 mb-2">Your Resilience Score</p>
            <div className="text-7xl font-bold mb-4">{score}</div>
            <div className="inline-block bg-white/20 backdrop-blur px-4 py-2 rounded-full">
              <p className="text-lg font-semibold">{tier}</p>
            </div>
          </div>
        </div>

        {/* Personalized Message */}
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-md border border-border mb-6">
          <h2 className="text-xl font-bold text-foreground mb-4">
            Your Message
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            {message}
          </p>
        </div>

        {/* Pattern Analysis */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-md border-2 border-success/30">
            <h3 className="text-xs font-bold uppercase tracking-widest text-success mb-3">
              Your Strength
            </h3>
            <p className="text-2xl font-bold text-success">
              {patterns.strength}
            </p>
            <p className="text-sm text-foreground/75 mt-2">
              This quality showed up repeatedly in your decisions
            </p>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-md border-2 border-accent/40">
            <h3 className="text-xs font-bold uppercase tracking-widest text-accent mb-3">
              Opportunity for Growth
            </h3>
            <p className="text-2xl font-bold text-accent">
              {patterns.opportunity}
            </p>
            <p className="text-sm text-foreground/75 mt-2">
              Consider developing this skill in real life
            </p>
          </div>
        </div>

        {/* Choice Log */}
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-md border border-border mb-6">
          <h2 className="text-xl font-bold text-foreground mb-6">
            Your Choices
          </h2>
          <div className="space-y-4">
            {profile.choices.map((choice, index) => (
              <div
                key={index}
                className="pb-4 border-b border-border last:border-0 last:pb-0"
              >
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 text-sm font-semibold text-primary">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground mb-2">
                      {choice.scenarioTitle}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-3">
                      You chose:{" "}
                      <span className="font-medium">
                        {choice.selectedOptionText}
                      </span>
                    </p>
                    <div className="flex gap-4 text-xs">
                      <span
                        className={`px-3 py-1 rounded-full ${
                          choice.health >= 0
                            ? "bg-success/10 text-success"
                            : "bg-risk/10 text-risk"
                        }`}
                      >
                        Health: {choice.health > 0 ? "+" : ""}
                        {choice.health}
                      </span>
                      <span
                        className={`px-3 py-1 rounded-full ${
                          choice.legal >= 0
                            ? "bg-success/10 text-success"
                            : "bg-risk/10 text-risk"
                        }`}
                      >
                        Legal: {choice.legal > 0 ? "+" : ""}
                        {choice.legal}
                      </span>
                      <span
                        className={`px-3 py-1 rounded-full ${
                          choice.social >= 0
                            ? "bg-success/10 text-success"
                            : "bg-risk/10 text-risk"
                        }`}
                      >
                        Social: {choice.social > 0 ? "+" : ""}
                        {choice.social}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Reflection Prompt */}
        <div className="bg-blue-100 dark:bg-blue-950 rounded-xl p-6 border-2 border-primary/40 mb-6">
          <h3 className="font-bold text-foreground mb-3">
            Reflection Questions
          </h3>
          <ul className="space-y-2 text-sm text-foreground/80">
            <li>• What surprised you about your choices?</li>
            <li>• How do your decisions here reflect your real life?</li>
            <li>• What would you do differently if you replayed this?</li>
            <li>• Who can you talk to about pressure and tough decisions?</li>
          </ul>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <Button
            onClick={handleDownload}
            className="flex-1 bg-primary hover:bg-primary/90 text-white rounded-lg py-6"
          >
            <Download className="w-4 h-4 mr-2" />
            Download Report
          </Button>
          <Button
            onClick={() => {
              localStorage.removeItem("playerName");
              localStorage.removeItem("userProfile");
              navigate("/");
            }}
            variant="outline"
            className="flex-1 rounded-lg py-6"
          >
            <Home className="w-4 h-4 mr-2" />
            Play Again
          </Button>
        </div>

        {/* Resources Footer */}
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-md border-2 border-success/30">
          <h3 className="font-bold text-foreground mb-4">Need Support?</h3>
          <p className="text-sm text-foreground/75 mb-4">
            If you're struggling with substance use, peer pressure, or stress,
            please reach out to trusted people or professional resources:
          </p>
          <ul className="space-y-2 text-sm text-foreground/80">
            <li>
              • <strong>SAMHSA National Helpline:</strong> 1-800-662-4357 (free,
              confidential, 24/7)
            </li>
            <li>• Talk to a school counselor, therapist, or trusted adult</li>
            <li>• Text HOME to 741741 (Crisis Text Line)</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Report;
