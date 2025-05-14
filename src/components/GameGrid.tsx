import { useState, useEffect } from "react";
import GameHUD from "./HUD";

export default function GameGrid() {
  const [pattern, setPattern] = useState<number[]>([]);
  const [showPattern, setShowPattern] = useState(true);
  const [clickedTiles, setClickedTiles] = useState<number[]>([]);
  const [result, setResult] = useState<"correct" | "incorrect" | null>(null);
  const [wrongTile, setWrongTile] = useState<number | null>(null);

  const generateUniquePattern = (count: number, max: number) => {
    const set = new Set<number>();
    while (set.size < count) {
      set.add(Math.floor(Math.random() * max));
    }
    return Array.from(set);
  };

  // Generate random pattern on mount
  useEffect(() => {
    const randomPattern = generateUniquePattern(7, 49);
    setPattern(randomPattern);

    const timer = setTimeout(() => {
      setShowPattern(false);
    }, 5000); // Show for 3 seconds

    return () => clearTimeout(timer);
  }, []);

  const handleClick = (index: number) => {
    if (showPattern || clickedTiles.includes(index) || result !== null) return;

    if (!pattern.includes(index)) {
      setWrongTile(index);
      setResult("incorrect");
      return;
    }

    const updatedClicks = [...clickedTiles, index];
    setClickedTiles(updatedClicks);

    // Compare when guess is complete
    if (updatedClicks.length === pattern.length) {
      const isCorrect =
        pattern.every((tile) => updatedClicks.includes(tile)) &&
        updatedClicks.every((tile) => pattern.includes(tile));

      setResult(isCorrect ? "correct" : "incorrect");
    }
  };

  const startNewRound = () => {
    const randomPattern = generateUniquePattern(7, 49);
    setPattern(randomPattern);
    setClickedTiles([]);
    setShowPattern(true);
    setResult(null);
    setWrongTile(null);

    setTimeout(() => {
      setShowPattern(false);
    }, 5000);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-4">
      <h1 className="text-4xl font-bold mb-6">🧠 Tile Guessing Game</h1>
      <div className="w-full max-w-[700px]">
        <div className="grid grid-cols-7 gap-4">
          {[...Array(49)].map((_, i) => {
            const isPatternTile = showPattern && pattern.includes(i);
            const isClicked = clickedTiles.includes(i);

            let tileColor = "bg-gray-700";
            if (isPatternTile) tileColor = "bg-green-500";
            else if (isClicked) tileColor = "bg-blue-500";
            else if (result === "incorrect" && wrongTile === i)
              tileColor = "bg-red-500";
            else if (
              result === "incorrect" &&
              pattern.includes(i) &&
              !clickedTiles.includes(i)
            )
              tileColor = "bg-yellow-400";

            const shake =
              result === "incorrect" && wrongTile === i ? "animate-shake" : "";

            return (
              <div
                key={i}
                onClick={() => handleClick(i)}
                className={`w-24 h-24 sm:w-20 sm:h-20 rounded-lg transition cursor-pointer ${tileColor} ${shake}`}
              />
            );
          })}
        </div>
        <GameHUD
          showPattern={showPattern}
          result={result}
          patternLength={pattern.length}
          clickedCount={clickedTiles.length}
          onStartNewRound={startNewRound}
        />
      </div>
    </div>
  );
}
