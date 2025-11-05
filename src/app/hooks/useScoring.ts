// useScoring.ts
import { useState } from "react";

export function useScoring() {
    const [score, setScore] = useState(0);
    const [combo, setCombo] = useState(1.0);
    const [mistakes, setMistakes] = useState(0);

    const reportClick = (wasCorrect: boolean) => {
        if (!wasCorrect) {
            setMistakes((m) => m + 1);
        }
    };

    const finalizeRound = (patternLength: number, wasCorrect: boolean) => {
        if (wasCorrect) {
            const bonus = mistakes === 0 ? 3 : 0;
            const roundScore = Math.floor(patternLength * combo) + bonus;
            setScore((s) => s + roundScore);
            setCombo((c) => Math.min(3.0, parseFloat((c + 0.5).toFixed(1))));
        } else {
            setCombo(1.0);
        }
        setMistakes(0);
        console.log(mistakes, score);
    };

    const resetScoring = () => {
        setScore(0);
        setCombo(1.0);
        setMistakes(0);
    };

    return {
        score,
        combo,
        mistakes,
        reportClick,
        finalizeRound,
        resetScoring,
    };
}
