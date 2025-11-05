import { useState, useEffect } from "react";
import GameHUD from "./GameHUD";

export default function GameGrid() {
    const [level, setLevel] = useState(1);
    const [gridSize, setGridSize] = useState(3);
    const [sequenceLength, setSequenceLength] = useState(3);
    const [pattern, setPattern] = useState<number[]>([]);
    const [clickedTiles, setClickedTiles] = useState<number[]>([]);
    const [showPattern, setShowPattern] = useState(true);
    const [result, setResult] = useState<"correct" | "incorrect" | null>(null);
    const [wrongTile, setWrongTile] = useState<number | null>(null);
    const [transitioning, setTransitioning] = useState(false);

    const totalTiles = gridSize * gridSize;

    // Util: Generate unique random tiles
    const generateUniquePattern = (count: number, max: number) => {
        const set = new Set<number>(); // Creates a set container for an array of numbers we need that automatically removes duplicates. This set is empty for now, only store numbers.
        while (set.size < count) {
            const randomNumber = Math.floor(Math.random() * max);
            set.add(randomNumber);
        } //
        const result = Array.from(set);
        return result;
    };

    // Initialize or reset a round
    const initializeRound = () => {
        const newPattern = generateUniquePattern(sequenceLength, totalTiles);
        setPattern(newPattern);
        setClickedTiles([]);
        setShowPattern(true);
        setResult(null);
        setWrongTile(null);
        setTimeout(() => setShowPattern(false), 3000);
    };

    const startNextRound = ({ reset = false }: { reset?: boolean }) => {
        if (reset) {
            // full game reset
            setLevel(1);
            setGridSize(3);
            setSequenceLength(3);
        } else {
            // next level progression
            setLevel((prev) => Math.min(prev + 1, 5));
            setGridSize((prev) => Math.min(prev + 1, 7));
            setSequenceLength((prev) => Math.min(prev + 1, 7));
        }

        // Give React a tick to apply the state updates
        setTimeout(() => {
            initializeRound();
            setTransitioning(false);
        }, 0);
    };

    const handleRoundResult = () => {
        setTransitioning(true);

        setTimeout(() => {
            if (result === "correct") {
                startNextRound({ reset: false });
            } else if (result === "incorrect") {
                startNextRound({ reset: true });
            } else {
                initializeRound();
                setTransitioning(false);
            }
        }, 400);
    };

    useEffect(() => {
        initializeRound();
    }, []);

    // When tile is clicked
    const handleTileClick = (index: number) => {
        if (showPattern || result || clickedTiles.includes(index)) return;

        const updatedClicks = [...clickedTiles, index];
        setClickedTiles(updatedClicks);

        const wasCorrect = pattern.includes(index);

        if (!wasCorrect) {
            setWrongTile(index);
            setResult("incorrect");
            return;
        }

        const allCorrect = pattern.every((tile) =>
            updatedClicks.includes(tile)
        );
        if (allCorrect) {
            setResult("correct");
        }
    };

    return (
        <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-4">
            <h1 className="text-4xl font-bold mb-6">🧠 Tile Guessing Game</h1>
            <p className="mb-4 text-lg">Level {level}</p>

            <div
                className={`grid gap-2 transition-opacity duration-500 ${
                    transitioning ? "opacity-0" : "opacity-100"
                }`}
                style={{
                    gridTemplateColumns: `repeat(${gridSize}, 50px)`,
                    gridTemplateRows: `repeat(${gridSize}, 50px)`,
                }}
            >
                {Array.from({ length: totalTiles }).map((_, i) => {
                    const isPattern = showPattern && pattern.includes(i);
                    const isClicked = clickedTiles.includes(i);
                    const isWrong = wrongTile === i;

                    let tileColor = "bg-gray-700";
                    if (isPattern) tileColor = "bg-green-500";
                    else if (isWrong) tileColor = "bg-red-500";
                    else if (
                        result === "incorrect" &&
                        pattern.includes(i) &&
                        !isClicked
                    )
                        tileColor = "bg-yellow-400";
                    else if (isClicked) tileColor = "bg-blue-500";

                    const shake =
                        result === "incorrect" && isWrong
                            ? "animate-shake"
                            : "";

                    return (
                        <div
                            key={i}
                            className={`w-12 h-12 sm:w-10 sm:h-10 rounded ${tileColor} ${shake} transition cursor-pointer`}
                            onClick={() => handleTileClick(i)}
                        />
                    );
                })}
            </div>

            <GameHUD
                showPattern={showPattern}
                result={result}
                patternLength={pattern.length}
                clickedCount={clickedTiles.length}
                onStartRound={handleRoundResult}
            />
        </div>
    );
}
