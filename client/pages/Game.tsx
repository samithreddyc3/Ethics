import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import GameEngine from "@/components/GameEngine";

const Game = () => {
  const navigate = useNavigate();
  const [playerName, setPlayerName] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const name = localStorage.getItem("playerName");
    if (!name) {
      navigate("/");
    } else {
      setPlayerName(name);
      setIsLoading(false);
    }
  }, [navigate]);

  if (isLoading || !playerName) {
    return null;
  }

  return <GameEngine playerName={playerName} />;
};

export default Game;
