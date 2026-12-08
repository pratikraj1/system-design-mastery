"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { challenges } from "@/data/topics";
import CategoryBadge from "@/components/CategoryBadge";
import DifficultyBadge from "@/components/DifficultyBadge";
import { markChallengeComplete } from "@/lib/progress";

export default function ChallengeDetail() {
  const params = useParams();
  const challenge = challenges.find((c) => c.id === params.id);
  const [phase, setPhase] = useState<"ready" | "active" | "review">("ready");
  const [timeLeft, setTimeLeft] = useState(0);
  const [hintsRevealed, setHintsRevealed] = useState(0);
  const [showSolution, setShowSolution] = useState(false);
  const [notes, setNotes] = useState("");
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  if (!challenge) {
    return (
      <div className="mx-auto max-w-4xl px-6 py-12">
        <p className="text-zinc-500">Challenge not found.</p>
        <Link href="/challenges" className="mt-4 text-blue-600 hover:underline">Back to challenges</Link>
      </div>
    );
  }

  function startTimer() {
    setTimeLeft(challenge!.timeLimit * 60);
    setPhase("active");
    intervalRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          if (intervalRef.current) clearInterval(intervalRef.current);
          setPhase("review");
          return 0;
        }
        return t - 1;
      });
    }, 1000);
  }

  function finishEarly() {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setPhase("review");
    markChallengeComplete(challenge!.id);
  }

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <Link href="/challenges" className="mb-6 inline-block text-sm text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300">
        ← Back to challenges
      </Link>

      <div className="mb-4 flex items-center gap-3">
        <CategoryBadge category={challenge.category} />
        <DifficultyBadge difficulty={challenge.difficulty} />
        <span className="text-sm text-zinc-500">{challenge.timeLimit} min time limit</span>
      </div>

      <h1 className="mb-4 text-3xl font-bold text-zinc-900 dark:text-white">{challenge.title}</h1>

      {phase === "ready" && (
        <div className="rounded-xl border border-zinc-200 bg-white p-8 dark:border-zinc-800 dark:bg-zinc-900">
          <p className="mb-6 text-lg text-zinc-700 dark:text-zinc-300">{challenge.prompt}</p>
          <h3 className="mb-2 font-semibold text-zinc-900 dark:text-white">Evaluation Criteria:</h3>
          <ul className="mb-6 space-y-1">
            {challenge.evaluationCriteria.map((c, i) => (
              <li key={i} className="text-sm text-zinc-600 dark:text-zinc-400">• {c}</li>
            ))}
          </ul>
          <button
            onClick={startTimer}
            className="rounded-lg bg-zinc-900 px-6 py-3 text-sm font-medium text-white hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            Start Timer ({challenge.timeLimit} min)
          </button>
        </div>
      )}

      {phase === "active" && (
        <div>
          <div className="mb-6 flex items-center justify-between rounded-lg bg-zinc-100 px-6 py-3 dark:bg-zinc-800">
            <span className="text-2xl font-mono font-bold text-zinc-900 dark:text-white">
              {minutes.toString().padStart(2, "0")}:{seconds.toString().padStart(2, "0")}
            </span>
            <button
              onClick={finishEarly}
              className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700"
            >
              Done — Show Solution
            </button>
          </div>

          <div className="mb-6 rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
            <p className="mb-4 text-zinc-700 dark:text-zinc-300">{challenge.prompt}</p>
          </div>

          <div className="mb-6">
            <label className="mb-2 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Your Notes / Design
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={10}
              placeholder="Sketch your design here... Components, APIs, data flow, storage choices..."
              className="w-full rounded-lg border border-zinc-300 bg-white p-4 font-mono text-sm dark:border-zinc-700 dark:bg-zinc-900 dark:text-white"
            />
          </div>

          <div>
            <h3 className="mb-2 font-semibold text-zinc-900 dark:text-white">
              Hints ({hintsRevealed}/{challenge.hints.length})
            </h3>
            <div className="space-y-2">
              {challenge.hints.slice(0, hintsRevealed).map((hint, i) => (
                <p key={i} className="rounded-lg bg-amber-50 px-4 py-2 text-sm text-amber-800 dark:bg-amber-900/20 dark:text-amber-300">
                  {hint}
                </p>
              ))}
            </div>
            {hintsRevealed < challenge.hints.length && (
              <button
                onClick={() => setHintsRevealed((h) => h + 1)}
                className="mt-3 text-sm text-amber-600 hover:text-amber-800 dark:text-amber-400"
              >
                Reveal next hint
              </button>
            )}
          </div>
        </div>
      )}

      {phase === "review" && (
        <div>
          <div className="mb-6 rounded-lg bg-green-50 px-6 py-4 dark:bg-green-900/20">
            <p className="font-medium text-green-800 dark:text-green-300">
              Challenge complete! Review the solution outline below.
            </p>
          </div>

          <div className="mb-6 rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
            <h3 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-white">Solution Outline</h3>
            <ol className="space-y-3">
              {challenge.solutionOutline.map((step, i) => (
                <li key={i} className="flex gap-3 text-zinc-700 dark:text-zinc-300">
                  <span className="shrink-0 font-bold text-zinc-400">{i + 1}.</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="mb-6 rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
            <h3 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-white">Evaluation Criteria</h3>
            <ul className="space-y-2">
              {challenge.evaluationCriteria.map((c, i) => (
                <li key={i} className="flex gap-3 text-zinc-700 dark:text-zinc-300">
                  <span className="text-blue-500">&#9679;</span>
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>

          {notes && (
            <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
              <h3 className="mb-2 text-lg font-semibold text-zinc-900 dark:text-white">Your Notes</h3>
              <pre className="whitespace-pre-wrap font-mono text-sm text-zinc-700 dark:text-zinc-300">{notes}</pre>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
