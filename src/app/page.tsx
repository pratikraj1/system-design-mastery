"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { topics, challenges, flashcards } from "@/data/topics";
import { getProgress, type Progress } from "@/lib/progress";

export default function Dashboard() {
  const [progress, setProgress] = useState<Progress | null>(null);

  useEffect(() => {
    setProgress(getProgress());
  }, []);

  const topicsCompleted = progress?.completedTopics.length ?? 0;
  const challengesDone = Object.values(progress?.challengeAttempts ?? {}).filter(
    (a) => a.completed
  ).length;
  const flashcardsAttempted = Object.keys(progress?.flashcardScores ?? {}).length;

  const stats = [
    { label: "Topics Mastered", value: `${topicsCompleted}/${topics.length}`, href: "/topics" },
    { label: "Challenges Done", value: `${challengesDone}/${challenges.length}`, href: "/challenges" },
    { label: "Flashcards Practiced", value: `${flashcardsAttempted}/${flashcards.length}`, href: "/flashcards" },
    { label: "Streak", value: `${progress?.streakDays ?? 0} days`, href: "#" },
  ];

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-zinc-900 dark:text-white">
          System Design Mastery
        </h1>
        <p className="mt-2 text-lg text-zinc-600 dark:text-zinc-400">
          Your path to becoming a software architect. Practice HLD, LLD, distributed systems, and architecture patterns.
        </p>
      </div>

      <div className="mb-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
          >
            <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">{stat.label}</p>
            <p className="mt-1 text-3xl font-bold text-zinc-900 dark:text-white">{stat.value}</p>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <section>
          <h2 className="mb-4 text-xl font-semibold text-zinc-900 dark:text-white">Quick Start</h2>
          <div className="space-y-3">
            <QuickLink
              href="/topics"
              title="Study Topics"
              description="Deep-dive into system design concepts with examples and interview tips"
            />
            <QuickLink
              href="/flashcards"
              title="Flashcard Drill"
              description="Spaced repetition cards covering all core concepts"
            />
            <QuickLink
              href="/challenges"
              title="Design Challenges"
              description="Timed mock problems with hints and solution outlines"
            />
            <QuickLink
              href="/practice"
              title="Mock Interview"
              description="Simulate a system design interview with structured prompts"
            />
          </div>
        </section>

        <section>
          <h2 className="mb-4 text-xl font-semibold text-zinc-900 dark:text-white">Learning Path</h2>
          <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
            <ol className="space-y-4">
              <PathStep step={1} title="Fundamentals" description="CAP theorem, scaling, caching, load balancing" done={topicsCompleted >= 3} />
              <PathStep step={2} title="Building Blocks" description="Queues, databases, consistent hashing, replication" done={topicsCompleted >= 7} />
              <PathStep step={3} title="Design Patterns" description="Microservices, event-driven, CQRS, sagas, DDD" done={topicsCompleted >= 12} />
              <PathStep step={4} title="Practice Problems" description="URL shortener, chat system, distributed cache" done={challengesDone >= 3} />
              <PathStep step={5} title="Mock Interviews" description="End-to-end timed practice with evaluation criteria" done={challengesDone >= 5} />
            </ol>
          </div>
        </section>
      </div>
    </div>
  );
}

function QuickLink({ href, title, description }: { href: string; title: string; description: string }) {
  return (
    <Link
      href={href}
      className="block rounded-lg border border-zinc-200 bg-white p-4 transition-colors hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700 dark:hover:bg-zinc-800"
    >
      <h3 className="font-medium text-zinc-900 dark:text-white">{title}</h3>
      <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">{description}</p>
    </Link>
  );
}

function PathStep({ step, title, description, done }: { step: number; title: string; description: string; done: boolean }) {
  return (
    <li className="flex gap-4">
      <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
        done ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300" : "bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400"
      }`}>
        {done ? "✓" : step}
      </div>
      <div>
        <p className="font-medium text-zinc-900 dark:text-white">{title}</p>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">{description}</p>
      </div>
    </li>
  );
}
