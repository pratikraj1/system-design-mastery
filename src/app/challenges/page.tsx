"use client";

import { useState } from "react";
import Link from "next/link";
import { challenges, categories } from "@/data/topics";
import CategoryBadge from "@/components/CategoryBadge";
import DifficultyBadge from "@/components/DifficultyBadge";

export default function ChallengesPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <h1 className="mb-2 text-3xl font-bold text-zinc-900 dark:text-white">Design Challenges</h1>
      <p className="mb-8 text-zinc-600 dark:text-zinc-400">
        Timed system design problems. Practice with hints and compare against solution outlines.
      </p>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {challenges.map((challenge) => (
          <Link
            key={challenge.id}
            href={`/challenges/${challenge.id}`}
            className="rounded-xl border border-zinc-200 bg-white p-6 transition-all hover:border-zinc-300 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700"
          >
            <div className="mb-3 flex items-center justify-between">
              <div className="flex gap-2">
                <CategoryBadge category={challenge.category} />
                <DifficultyBadge difficulty={challenge.difficulty} />
              </div>
              <span className="text-sm text-zinc-500 dark:text-zinc-400">{challenge.timeLimit} min</span>
            </div>
            <h3 className="mb-2 text-lg font-semibold text-zinc-900 dark:text-white">{challenge.title}</h3>
            <p className="text-sm text-zinc-600 line-clamp-2 dark:text-zinc-400">{challenge.prompt}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
