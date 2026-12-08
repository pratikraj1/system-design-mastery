"use client";

import { useState } from "react";
import Link from "next/link";
import { topics, categories } from "@/data/topics";
import CategoryBadge from "@/components/CategoryBadge";
import DifficultyBadge from "@/components/DifficultyBadge";

type CategoryFilter = "all" | keyof typeof categories;
type DifficultyFilter = "all" | "beginner" | "intermediate" | "advanced";

export default function TopicsPage() {
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("all");
  const [difficultyFilter, setDifficultyFilter] = useState<DifficultyFilter>("all");

  const filtered = topics.filter((t) => {
    if (categoryFilter !== "all" && t.category !== categoryFilter) return false;
    if (difficultyFilter !== "all" && t.difficulty !== difficultyFilter) return false;
    return true;
  });

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <h1 className="mb-2 text-3xl font-bold text-zinc-900 dark:text-white">Topics</h1>
      <p className="mb-8 text-zinc-600 dark:text-zinc-400">
        Deep-dive into system design concepts. Each topic includes key points, real-world examples, and interview tips.
      </p>

      <div className="mb-6 flex flex-wrap gap-3">
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value as CategoryFilter)}
          className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900 dark:text-white"
        >
          <option value="all">All Categories</option>
          {Object.entries(categories).map(([key, { label }]) => (
            <option key={key} value={key}>{label}</option>
          ))}
        </select>
        <select
          value={difficultyFilter}
          onChange={(e) => setDifficultyFilter(e.target.value as DifficultyFilter)}
          className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900 dark:text-white"
        >
          <option value="all">All Difficulties</option>
          <option value="beginner">Beginner</option>
          <option value="intermediate">Intermediate</option>
          <option value="advanced">Advanced</option>
        </select>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((topic) => (
          <Link
            key={topic.id}
            href={`/topics/${topic.id}`}
            className="rounded-xl border border-zinc-200 bg-white p-6 transition-all hover:border-zinc-300 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700"
          >
            <div className="mb-3 flex gap-2">
              <CategoryBadge category={topic.category} />
              <DifficultyBadge difficulty={topic.difficulty} />
            </div>
            <h3 className="mb-2 text-lg font-semibold text-zinc-900 dark:text-white">{topic.title}</h3>
            <p className="text-sm text-zinc-600 line-clamp-2 dark:text-zinc-400">{topic.description}</p>
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="mt-8 text-center text-zinc-500">No topics match your filters.</p>
      )}
    </div>
  );
}
