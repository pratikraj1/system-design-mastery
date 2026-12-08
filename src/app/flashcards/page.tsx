"use client";

import { useState, useCallback } from "react";
import { flashcards, categories } from "@/data/topics";
import { recordFlashcardResult } from "@/lib/progress";
import CategoryBadge from "@/components/CategoryBadge";
import DifficultyBadge from "@/components/DifficultyBadge";

type CategoryFilter = "all" | keyof typeof categories;

export default function FlashcardsPage() {
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("all");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [score, setScore] = useState({ correct: 0, total: 0 });

  const filtered = flashcards.filter(
    (fc) => categoryFilter === "all" || fc.category === categoryFilter
  );

  const current = filtered[currentIndex];

  const handleAnswer = useCallback(
    (correct: boolean) => {
      if (!current) return;
      recordFlashcardResult(current.id, correct);
      setScore((s) => ({ correct: s.correct + (correct ? 1 : 0), total: s.total + 1 }));
      setFlipped(false);
      setCurrentIndex((i) => (i + 1) % filtered.length);
    },
    [current, filtered.length]
  );

  const handleCategoryChange = (cat: CategoryFilter) => {
    setCategoryFilter(cat);
    setCurrentIndex(0);
    setFlipped(false);
  };

  if (!current) {
    return (
      <div className="mx-auto max-w-4xl px-6 py-12 text-center">
        <p className="text-zinc-500">No flashcards for this category.</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-zinc-900 dark:text-white">Flashcards</h1>
          <p className="mt-1 text-zinc-600 dark:text-zinc-400">
            Flip to reveal the answer. Track your progress over time.
          </p>
        </div>
        <div className="rounded-lg bg-zinc-100 px-4 py-2 dark:bg-zinc-800">
          <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
            Score: {score.correct}/{score.total}
          </span>
        </div>
      </div>

      <div className="mb-6 flex gap-2">
        {(["all", ...Object.keys(categories)] as CategoryFilter[]).map((cat) => (
          <button
            key={cat}
            onClick={() => handleCategoryChange(cat)}
            className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
              categoryFilter === cat
                ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900"
                : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-700"
            }`}
          >
            {cat === "all" ? "All" : categories[cat as keyof typeof categories].label}
          </button>
        ))}
      </div>

      <div className="mb-4 text-sm text-zinc-500 dark:text-zinc-400">
        Card {currentIndex + 1} of {filtered.length}
      </div>

      <div
        onClick={() => setFlipped(!flipped)}
        className="mb-6 min-h-[300px] cursor-pointer rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm transition-all hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
      >
        <div className="mb-4 flex gap-2">
          <CategoryBadge category={current.category} />
          <DifficultyBadge difficulty={current.difficulty} />
        </div>

        {!flipped ? (
          <div>
            <p className="mb-4 text-sm font-medium uppercase tracking-wide text-zinc-400">Question</p>
            <p className="text-xl font-medium text-zinc-900 dark:text-white">{current.question}</p>
            <p className="mt-8 text-center text-sm text-zinc-400">Click to reveal answer</p>
          </div>
        ) : (
          <div>
            <p className="mb-4 text-sm font-medium uppercase tracking-wide text-green-600">Answer</p>
            <p className="text-lg text-zinc-700 leading-relaxed dark:text-zinc-300">{current.answer}</p>
          </div>
        )}
      </div>

      {flipped && (
        <div className="flex justify-center gap-4">
          <button
            onClick={() => handleAnswer(false)}
            className="rounded-lg border border-red-200 bg-red-50 px-6 py-3 text-sm font-medium text-red-700 transition-colors hover:bg-red-100 dark:border-red-900 dark:bg-red-900/20 dark:text-red-300"
          >
            Didn't Know
          </button>
          <button
            onClick={() => handleAnswer(true)}
            className="rounded-lg border border-green-200 bg-green-50 px-6 py-3 text-sm font-medium text-green-700 transition-colors hover:bg-green-100 dark:border-green-900 dark:bg-green-900/20 dark:text-green-300"
          >
            Got It!
          </button>
        </div>
      )}
    </div>
  );
}
