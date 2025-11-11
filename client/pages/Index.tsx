import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Heart, Lightbulb, Lock, Users, X } from "lucide-react";

const Index = () => {
  const [name, setName] = useState("");
  const [showHowItWorks, setShowHowItWorks] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleStartSimulation = () => {
    if (!name.trim()) {
      setError("Please enter your name to begin");
      return;
    }
    // Store name in localStorage for use in game
    localStorage.setItem("playerName", name);
    navigate("/game");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex flex-col items-center justify-center px-4 py-8">
      {/* Hero Content */}
      <div className="max-w-2xl mx-auto text-center space-y-8">
        {/* Logo/Title */}
        <div className="space-y-3">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full mb-4">
            <Heart className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground">
            Choices Under Pressure
          </h1>
          <p className="text-xl text-muted-foreground">
            Every Decision Shapes Your Wellness
          </p>
        </div>

        {/* Mission Statement */}
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 md:p-8 shadow-sm border border-border">
          <p className="text-lg text-foreground leading-relaxed">
            Navigate real-world scenarios involving peer pressure, substance
            use, and difficult decisions. Your choices matter, and they'll shape
            your journey toward resilience and wellbeing.
          </p>
        </div>

        {/* Name Input */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              What's your name?
            </label>
            <Input
              type="text"
              placeholder="Enter your first name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setError("");
              }}
              onKeyPress={(e) => {
                if (e.key === "Enter") {
                  handleStartSimulation();
                }
              }}
              className="text-center text-lg py-6"
            />
            {error && <p className="text-sm text-risk mt-2">{error}</p>}
          </div>
        </div>

        {/* Call to Action */}
        <div className="space-y-3">
          <Button
            onClick={handleStartSimulation}
            size="lg"
            className="w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white rounded-lg py-6 text-lg font-semibold"
          >
            Start Simulation
          </Button>
          <Button
            onClick={() => setShowHowItWorks(true)}
            variant="outline"
            size="lg"
            className="w-full rounded-lg py-6 text-lg"
          >
            How It Works
          </Button>
        </div>

        {/* Features Overview */}
        <div className="grid md:grid-cols-3 gap-4 mt-12">
          <div className="bg-white dark:bg-slate-800 rounded-lg p-4 border border-border">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mb-3">
              <Users className="w-5 h-5 text-primary" />
            </div>
            <h3 className="font-semibold text-foreground mb-2">
              Real Scenarios
            </h3>
            <p className="text-sm text-muted-foreground">
              Navigate authentic situations and peer pressure moments
            </p>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-lg p-4 border border-border">
            <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center mb-3">
              <Lightbulb className="w-5 h-5 text-secondary" />
            </div>
            <h3 className="font-semibold text-foreground mb-2">
              Your Choices Matter
            </h3>
            <p className="text-sm text-muted-foreground">
              Decisions shape your path and future scenarios
            </p>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-lg p-4 border border-border">
            <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center mb-3">
              <Lock className="w-5 h-5 text-accent" />
            </div>
            <h3 className="font-semibold text-foreground mb-2">
              Hidden Feedback
            </h3>
            <p className="text-sm text-muted-foreground">
              Scores remain hidden until you complete your journey
            </p>
          </div>
        </div>
      </div>

      {/* How It Works Modal */}
      {showHowItWorks && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowHowItWorks(false)}
          />
          <div className="relative w-full max-w-2xl bg-background rounded-lg shadow-lg border border-border max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-border flex items-start justify-between">
              <div>
                <h2 className="text-2xl font-bold text-foreground">
                  How It Works
                </h2>
                <p className="text-sm text-muted-foreground mt-1">
                  Understanding the simulation experience
                </p>
              </div>
              <button
                onClick={() => setShowHowItWorks(false)}
                className="p-2 hover:bg-muted rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-muted-foreground" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div>
                <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-primary text-white text-xs flex items-center justify-center">
                    1
                  </span>
                  Dynamic Scenarios
                </h3>
                <p className="text-sm text-muted-foreground ml-8">
                  You'll encounter 5-7 real-world scenarios involving drugs,
                  peer pressure, and difficult decisions. Each scenario is
                  unique based on your previous choices.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-secondary text-white text-xs flex items-center justify-center">
                    2
                  </span>
                  Your Choices Shape Your Path
                </h3>
                <p className="text-sm text-muted-foreground ml-8">
                  Every decision affects future scenarios. Your choices reveal
                  patterns about how you handle pressure, seek help, and respond
                  to risk. The simulation adapts to you.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-accent text-black text-xs flex items-center justify-center">
                    3
                  </span>
                  Hidden Scoring
                </h3>
                <p className="text-sm text-muted-foreground ml-8">
                  No mid-game feedback or score bars. This encourages honest
                  choices based on your values, not points. After each decision,
                  you'll see a brief confirmation, nothing more.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-success text-white text-xs flex items-center justify-center">
                    4
                  </span>
                  Personalized Report
                </h3>
                <p className="text-sm text-muted-foreground ml-8">
                  At the end, you'll receive a "Resilience & Reflection Report"
                  that includes your resilience score, a custom message based on
                  your patterns, and a summary of all your choices and outcomes.
                </p>
              </div>

              <div className="bg-blue-50 dark:bg-slate-700 rounded-lg p-4 border border-blue-200 dark:border-slate-600">
                <p className="text-sm text-foreground">
                  <strong>Remember:</strong> This is a learning tool, not a game
                  to win. Be honest with yourself. There are no "perfect"
                  choices, only real ones.
                </p>
              </div>
            </div>

            <div className="p-6 border-t border-border flex gap-3">
              <Button
                onClick={() => setShowHowItWorks(false)}
                className="flex-1"
                variant="outline"
              >
                Close
              </Button>
              <Button
                onClick={() => {
                  setShowHowItWorks(false);
                  if (name.trim()) {
                    handleStartSimulation();
                  }
                }}
                className="flex-1 bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white"
              >
                Start Now
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Index;
