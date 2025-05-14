interface GameHUDProps {
  showPattern: boolean;
  result: "correct" | "incorrect" | null;
  patternLength: number;
  clickedCount: number;
  onStartNewRound: () => void;
}

export default function GameHUD({
  showPattern,
  result,
  patternLength,
  clickedCount,
  onStartNewRound,
}: GameHUDProps) {
  return (
    <div className="text-center mt-6">
      <p className="text-sm text-gray-400 mb-2">
        {showPattern ? "Memorize the pattern!" : "Now it’s your turn!"}
      </p>

      {result && (
        <div className="mt-2 text-lg font-semibold">
          {result === "correct" ? (
            <button
              onClick={onStartNewRound}
              className="text-green-400 underline hover:text-green-300 transition"
            >
              ✅ Correct! (Continue)
            </button>
          ) : (
            <button
              onClick={onStartNewRound}
              className="text-red-400 underline hover:text-red-300 transition"
            >
              ❌ Try Again
            </button>
          )}
        </div>
      )}

      <p className="mt-2 text-sm text-gray-400">
        Remaining: {patternLength - clickedCount}
      </p>
    </div>
  );
}
