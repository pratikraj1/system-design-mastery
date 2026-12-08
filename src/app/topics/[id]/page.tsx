"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { topics } from "@/data/topics";
import CategoryBadge from "@/components/CategoryBadge";
import DifficultyBadge from "@/components/DifficultyBadge";
import { markTopicComplete, getProgress } from "@/lib/progress";
import { useState, useEffect } from "react";

export default function TopicDetail() {
  const params = useParams();
  const topic = topics.find((t) => t.id === params.id);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    const progress = getProgress();
    setCompleted(progress.completedTopics.includes(params.id as string));
  }, [params.id]);

  if (!topic) {
    return (
      <div className="mx-auto max-w-4xl px-6 py-12">
        <p className="text-zinc-500">Topic not found.</p>
        <Link href="/topics" className="mt-4 text-blue-600 hover:underline">Back to topics</Link>
      </div>
    );
  }

  function handleMarkComplete() {
    markTopicComplete(topic!.id);
    setCompleted(true);
  }

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <Link href="/topics" className="mb-6 inline-block text-sm text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300">
        ← Back to topics
      </Link>

      <div className="mb-4 flex items-center gap-3">
        <CategoryBadge category={topic.category} />
        <DifficultyBadge difficulty={topic.difficulty} />
      </div>

      <h1 className="mb-4 text-3xl font-bold text-zinc-900 dark:text-white">{topic.title}</h1>
      <p className="mb-8 text-lg text-zinc-600 dark:text-zinc-400">{topic.description}</p>

      <Section title="Key Points">
        <ul className="space-y-2">
          {topic.keyPoints.map((point, i) => (
            <li key={i} className="flex gap-3 text-zinc-700 dark:text-zinc-300">
              <span className="mt-1 shrink-0 text-blue-500">&#9679;</span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Real-World Examples">
        <ul className="space-y-2">
          {topic.realWorldExamples.map((ex, i) => (
            <li key={i} className="flex gap-3 text-zinc-700 dark:text-zinc-300">
              <span className="mt-1 shrink-0 text-green-500">&#9670;</span>
              <span>{ex}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Interview Tips">
        <ul className="space-y-2">
          {topic.interviewTips.map((tip, i) => (
            <li key={i} className="flex gap-3 text-zinc-700 dark:text-zinc-300">
              <span className="mt-1 shrink-0 text-amber-500">&#9733;</span>
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </Section>

      <div className="mt-10 flex items-center gap-4">
        <button
          onClick={handleMarkComplete}
          disabled={completed}
          className={`rounded-lg px-6 py-3 text-sm font-medium transition-colors ${
            completed
              ? "cursor-default bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300"
              : "bg-zinc-900 text-white hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
          }`}
        >
          {completed ? "✓ Completed" : "Mark as Complete"}
        </button>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-8">
      <h2 className="mb-4 text-xl font-semibold text-zinc-900 dark:text-white">{title}</h2>
      {children}
    </section>
  );
}
