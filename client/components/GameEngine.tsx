import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Scenario,
  UserChoice,
  UserProfile,
  DynamicQuestion,
} from "@shared/scenarios";
import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronLeft } from "lucide-react";

interface GameEngineProps {
  playerName: string;
}

const GameEngine = ({ playerName }: GameEngineProps) => {
  const navigate = useNavigate();
  const [scenarios, setScenarios] = useState<Scenario[]>([]);
  const [currentScenarioIndex, setCurrentScenarioIndex] = useState(0);
  const [userProfile, setUserProfile] = useState<UserProfile>({
    name: playerName,
    tags: [],
    totalHealth: 0,
    totalLegal: 0,
    totalSocial: 0,
    choices: [],
  });
  const [selectedAnswers, setSelectedAnswers] = useState<
    Record<string, string>
  >({});
  const [showingFeedback, setShowingFeedback] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Load scenarios on mount
  useEffect(() => {
    const loadScenarios = async () => {
      try {
        const response = await fetch("/scenarios.json");
        const allScenarios: Scenario[] = await response.json();
        // Shuffle and select 5-7 scenarios
        const shuffled = [...allScenarios].sort(() => Math.random() - 0.5);
        const selected = shuffled.slice(0, 6);
        setScenarios(filterScenariosBasedOnProfile(selected, userProfile));
        setIsLoading(false);
      } catch (error) {
        console.error("Failed to load scenarios:", error);
        setIsLoading(false);
      }
    };
    loadScenarios();
  }, []);

  // Filter scenarios based on user's previous choices
  const filterScenariosBasedOnProfile = (
    availableScenarios: Scenario[],
    profile: UserProfile,
  ): Scenario[] => {
    return availableScenarios.filter((scenario) => {
      if (!scenario.conditionalTags) return true;
      return scenario.conditionalTags.some((tag) => profile.tags.includes(tag));
    });
  };

  const currentScenario = scenarios[currentScenarioIndex];
  const isLastScenario = currentScenarioIndex === scenarios.length - 1;

  const handleChoiceSelect = (optionId: string) => {
    const option = currentScenario.options.find((o) => o.id === optionId);
    if (!option) return;

    const choice: UserChoice = {
      scenarioId: currentScenario.id,
      scenarioTitle: currentScenario.title,
      selectedOptionId: optionId,
      selectedOptionText: option.text,
      selectedAnswers:
        Object.keys(selectedAnswers).length > 0 ? selectedAnswers : undefined,
      health: option.health,
      legal: option.legal,
      social: option.social,
    };

    // Update user profile
    const updatedProfile: UserProfile = {
      ...userProfile,
      totalHealth: userProfile.totalHealth + option.health,
      totalLegal: userProfile.totalLegal + option.legal,
      totalSocial: userProfile.totalSocial + option.social,
      tags: [...new Set([...userProfile.tags, ...option.branchTags])],
      choices: [...userProfile.choices, choice],
    };

    setUserProfile(updatedProfile);
    setShowingFeedback(true);

    // Auto-progress after delay
    setTimeout(() => {
      if (isLastScenario) {
        // Navigate to final report
        localStorage.setItem("userProfile", JSON.stringify(updatedProfile));
        navigate("/report", { state: { profile: updatedProfile } });
      } else {
        // Move to next scenario
        setCurrentScenarioIndex(currentScenarioIndex + 1);
        setSelectedAnswers({});
        setShowingFeedback(false);
      }
    }, 2000);
  };

  const handleDynamicAnswerChange = (questionId: string, answer: string) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionId]: answer,
    }));
  };

  const handleGoBack = () => {
    if (currentScenarioIndex > 0) {
      setCurrentScenarioIndex(currentScenarioIndex - 1);
      setSelectedAnswers({});
      setShowingFeedback(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 rounded-full border-4 border-primary border-t-transparent animate-spin mx-auto mb-4"></div>
          <p className="text-foreground">Loading your simulation...</p>
        </div>
      </div>
    );
  }

  if (!currentScenario) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <p className="text-foreground">Error loading scenarios</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-sm font-medium text-muted-foreground">
              Scenario {currentScenarioIndex + 1} of {scenarios.length}
            </h2>
            <p className="text-xs text-muted-foreground">
              {Math.round(
                ((currentScenarioIndex + 1) / scenarios.length) * 100,
              )}
              %
            </p>
          </div>
          <div className="w-full bg-border rounded-full h-2 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-500"
              style={{
                width: `${((currentScenarioIndex + 1) / scenarios.length) * 100}%`,
              }}
            />
          </div>
        </div>

        {/* Scenario Card */}
        <div className="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-md border border-border mb-6">
          {/* Scenario Title */}
          <h1 className="text-3xl font-bold text-foreground mb-4">
            {currentScenario.title}
          </h1>

          {/* Scenario Description */}
          <p className="text-lg text-muted-foreground leading-relaxed mb-6">
            {currentScenario.text}
          </p>

          {/* Dynamic Questions */}
          {currentScenario.dynamicQuestions &&
            currentScenario.dynamicQuestions.length > 0 && (
              <div className="bg-blue-50 dark:bg-slate-700 rounded-lg p-4 mb-6 border border-blue-200 dark:border-slate-600 space-y-4">
                {currentScenario.dynamicQuestions.map(
                  (question: DynamicQuestion) => (
                    <div key={question.id}>
                      <p className="text-sm font-medium text-foreground mb-2">
                        {question.prompt}
                      </p>
                      <div className="flex gap-2 flex-wrap">
                        {question.options.map((option: string) => (
                          <button
                            key={`${question.id}-${option}`}
                            onClick={() =>
                              handleDynamicAnswerChange(question.id, option)
                            }
                            className={`px-3 py-1 rounded-full text-sm transition-colors ${
                              selectedAnswers[question.id] === option
                                ? "bg-primary text-white"
                                : "bg-white dark:bg-slate-800 border border-border text-foreground hover:bg-muted"
                            }`}
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                    </div>
                  ),
                )}
              </div>
            )}

          {/* Choices */}
          <div className="space-y-3">
            <p className="text-sm font-semibold text-foreground uppercase tracking-wide opacity-70">
              What do you do?
            </p>
            {currentScenario.options.map((option) => (
              <button
                key={option.id}
                onClick={() => handleChoiceSelect(option.id)}
                disabled={showingFeedback}
                className={`w-full p-4 rounded-lg border-2 transition-all text-left ${
                  showingFeedback
                    ? "opacity-50 cursor-not-allowed"
                    : "border-border hover:border-primary hover:bg-primary/5 cursor-pointer"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="text-foreground font-medium">{option.text}</p>
                  {!showingFeedback && (
                    <ArrowRight className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Feedback Animation */}
        {showingFeedback && (
          <div className="fixed inset-0 flex items-center justify-center pointer-events-none">
            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg border border-border animate-in fade-in zoom-in duration-300">
              <p className="text-center text-foreground font-semibold">
                ✓ Your decision has been recorded.
              </p>
            </div>
          </div>
        )}

        {/* Navigation */}
        {currentScenarioIndex > 0 && !showingFeedback && (
          <button
            onClick={handleGoBack}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mt-6"
          >
            <ChevronLeft className="w-4 h-4" />
            Back to Previous Scenario
          </button>
        )}
      </div>
    </div>
  );
};

export default GameEngine;
