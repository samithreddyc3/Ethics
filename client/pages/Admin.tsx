import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Scenario } from "@shared/scenarios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Edit2, Plus, Trash2, Eye, Home } from "lucide-react";

const Admin = () => {
  const navigate = useNavigate();
  const [scenarios, setScenarios] = useState<Scenario[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [adminKey, setAdminKey] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [keyError, setKeyError] = useState("");

  // Simple authentication - in production, use proper auth
  const expectedKey = process.env.VITE_ADMIN_KEY || "admin123";

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminKey === expectedKey) {
      setIsAuthenticated(true);
      loadScenarios();
    } else {
      setKeyError("Invalid admin key");
    }
  };

  const loadScenarios = async () => {
    try {
      const response = await fetch("/scenarios.json");
      const data = await response.json();
      setScenarios(data);
      setIsLoading(false);
    } catch (error) {
      console.error("Failed to load scenarios:", error);
      setIsLoading(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white dark:bg-slate-800 rounded-xl p-8 shadow-lg border border-border">
          <h1 className="text-2xl font-bold text-foreground mb-6 text-center">
            Admin Access
          </h1>

          <form onSubmit={handleAuthSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Admin Key
              </label>
              <Input
                type="password"
                placeholder="Enter admin key"
                value={adminKey}
                onChange={(e) => {
                  setAdminKey(e.target.value);
                  setKeyError("");
                }}
              />
              {keyError && <p className="text-sm text-risk mt-2">{keyError}</p>}
            </div>

            <Button
              type="submit"
              className="w-full bg-primary hover:bg-primary/90"
            >
              Access Admin Panel
            </Button>
          </form>

          <Button
            onClick={() => navigate("/")}
            variant="outline"
            className="w-full mt-4"
          >
            <Home className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 rounded-full border-4 border-primary border-t-transparent animate-spin mx-auto mb-4"></div>
          <p className="text-foreground">Loading scenarios...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-foreground">Admin Panel</h1>
            <p className="text-muted-foreground mt-1">
              Manage simulation scenarios
            </p>
          </div>
          <Button
            onClick={() => navigate("/")}
            variant="outline"
            className="rounded-lg"
          >
            <Home className="w-4 h-4 mr-2" />
            Exit Admin
          </Button>
        </div>

        {/* Actions */}
        <div className="mb-6">
          <Button className="bg-primary hover:bg-primary/90 text-white rounded-lg">
            <Plus className="w-4 h-4 mr-2" />
            Add New Scenario
          </Button>
        </div>

        {/* Scenarios List */}
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md border border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-muted border-b border-border">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">
                    ID
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">
                    Title
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">
                    Options
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">
                    Questions
                  </th>
                  <th className="px-6 py-3 text-right text-sm font-semibold text-foreground">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {scenarios.map((scenario) => (
                  <tr
                    key={scenario.id}
                    className="hover:bg-muted/50 transition-colors"
                  >
                    <td className="px-6 py-4 text-sm text-muted-foreground font-mono">
                      {scenario.id}
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-foreground">
                      {scenario.title}
                    </td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">
                      {scenario.options.length} options
                    </td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">
                      {scenario.dynamicQuestions?.length || 0} questions
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex gap-2 justify-end">
                        <button className="p-2 hover:bg-muted rounded-lg transition-colors text-muted-foreground hover:text-foreground">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="p-2 hover:bg-muted rounded-lg transition-colors text-muted-foreground hover:text-foreground">
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button className="p-2 hover:bg-risk/10 rounded-lg transition-colors text-muted-foreground hover:text-risk">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Info Section */}
        <div className="mt-8 bg-blue-50 dark:bg-slate-700 rounded-xl p-6 border border-blue-200 dark:border-slate-600">
          <h3 className="font-semibold text-foreground mb-3">Admin Features</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>
              • <strong>Preview Scenarios:</strong> Click the eye icon to see
              how a scenario appears to players
            </li>
            <li>
              • <strong>Edit Scenarios:</strong> Modify titles, descriptions,
              options, and dynamic questions
            </li>
            <li>
              • <strong>Test Branching:</strong> Simulate user paths and see how
              conditional scenarios trigger
            </li>
            <li>
              • <strong>Add New Scenarios:</strong> Create custom scenarios for
              your specific audience
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Admin;
