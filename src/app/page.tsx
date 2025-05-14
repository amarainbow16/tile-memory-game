"use client";

import { useRouter } from "next/navigation";


export default function StartScreen() {
  const router = useRouter();

  return (
    <main>
      <div className="flex flex-col items-center justify-center min-h-screen text-center space-y-6 bg-gray-900 text-white p-4">
        <h1 className="text-4xl font-bold">🧠 Tile Guessing Game</h1>
        <p className="text-gray-400">
          Memorize the pattern, then try to recreate it!
        </p>
        <button
          onClick={() => router.push("/game")}
          className="px-6 py-3 bg-blue-500 hover:bg-blue-600 transition rounded-lg text-white font-medium"
        >
          Start Game
        </button>
      </div>
    </main>
  );
}
