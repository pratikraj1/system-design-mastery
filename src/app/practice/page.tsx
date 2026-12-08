"use client";

import { useState } from "react";

const mockQuestions = [
  {
    id: "mock-1",
    title: "Design a Video Streaming Platform",
    requirements: [
      "Upload and process videos (transcoding to multiple resolutions)",
      "Stream video content to millions of concurrent users",
      "Recommendation engine for personalized content",
      "Search by title, genre, actor",
      "Handle regional content licensing restrictions",
    ],
    phases: [
      { name: "Requirements (5 min)", questions: ["What is the expected scale (DAU, concurrent streams)?", "What video quality levels are needed?", "Is live streaming in scope or only on-demand?", "What latency is acceptable for uploads becoming available?"] },
      { name: "High-Level Design (15 min)", questions: ["What are the main components?", "How does the upload pipeline work?", "How do you handle CDN distribution?", "What's the data model for video metadata?"] },
      { name: "Deep Dive (15 min)", questions: ["How does adaptive bitrate streaming work?", "How do you handle hot content vs cold content?", "How does the recommendation engine integrate?", "How do you handle regional licensing?"] },
      { name: "Scale & Reliability (10 min)", questions: ["How do you handle a viral video with 100M views in an hour?", "What's your failure mode if a CDN region goes down?", "How do you monitor stream quality?", "What are the cost optimization strategies?"] },
    ],
  },
  {
    id: "mock-2",
    title: "Design a Ride-Sharing Service",
    requirements: [
      "Match riders with nearby drivers in real-time",
      "Calculate routes, ETAs, and pricing",
      "Handle surge pricing during peak demand",
      "Support multiple vehicle types",
      "Track ride in real-time with live location updates",
    ],
    phases: [
      { name: "Requirements (5 min)", questions: ["What geography (single city, nationwide, global)?", "How many concurrent rides?", "What matching criteria beyond proximity?", "Is carpooling in scope?"] },
      { name: "High-Level Design (15 min)", questions: ["How do you represent driver locations efficiently?", "What's the matching algorithm?", "How do real-time location updates flow?", "What's the payment flow?"] },
      { name: "Deep Dive (15 min)", questions: ["How does geospatial indexing work (quadtree, geohash)?", "How do you handle the supply/demand problem?", "How does surge pricing get calculated and applied?", "How do you ensure exactly-once ride dispatch?"] },
      { name: "Scale & Reliability (10 min)", questions: ["How do you handle New Year's Eve (10x surge)?", "What if the matching service goes down mid-ride?", "How do you prevent fare manipulation?", "What's the disaster recovery strategy?"] },
    ],
  },
  {
    id: "mock-3",
    title: "Design a Distributed Task Scheduler",
    requirements: [
      "Schedule tasks to run at specific times or on cron expressions",
      "Guarantee at-least-once execution (no missed tasks)",
      "Support millions of scheduled tasks",
      "Horizontal scalability",
      "Task prioritization and rate limiting per tenant",
    ],
    phases: [
      { name: "Requirements (5 min)", questions: ["What's the precision requirement (second, minute)?", "Are tasks idempotent?", "What's the expected task execution duration?", "Is multi-tenant isolation required?"] },
      { name: "High-Level Design (15 min)", questions: ["How do you store scheduled tasks?", "How do you efficiently find tasks ready to fire?", "How do workers pick up tasks?", "What's the retry strategy?"] },
      { name: "Deep Dive (15 min)", questions: ["How do you partition tasks across scheduler nodes?", "How do you prevent double-execution?", "How does cron expression evaluation work at scale?", "How do you handle clock skew across nodes?"] },
      { name: "Scale & Reliability (10 min)", questions: ["What if a scheduler node dies with tasks assigned?", "How do you handle a thundering herd at :00 of every hour?", "What's the monitoring strategy?", "How do you handle cascading delays?"] },
    ],
  },
];

export default function PracticePage() {
  const [selectedMock, setSelectedMock] = useState<number | null>(null);
  const [currentPhase, setCurrentPhase] = useState(0);
  const [revealedQuestions, setRevealedQuestions] = useState<Set<string>>(new Set());

  const mock = selectedMock !== null ? mockQuestions[selectedMock] : null;

  function toggleQuestion(key: string) {
    setRevealedQuestions((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  }

  if (!mock) {
    return (
      <div className="mx-auto max-w-7xl px-6 py-12">
        <h1 className="mb-2 text-3xl font-bold text-zinc-900 dark:text-white">Mock Interview</h1>
        <p className="mb-8 text-zinc-600 dark:text-zinc-400">
          Simulate a 45-minute system design interview. Follow the structured phases and reveal interviewer questions one at a time.
        </p>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {mockQuestions.map((q, i) => (
            <button
              key={q.id}
              onClick={() => { setSelectedMock(i); setCurrentPhase(0); setRevealedQuestions(new Set()); }}
              className="rounded-xl border border-zinc-200 bg-white p-6 text-left transition-all hover:border-zinc-300 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700"
            >
              <h3 className="mb-3 text-lg font-semibold text-zinc-900 dark:text-white">{q.title}</h3>
              <ul className="space-y-1">
                {q.requirements.slice(0, 3).map((r, j) => (
                  <li key={j} className="text-sm text-zinc-500 dark:text-zinc-400">• {r}</li>
                ))}
              </ul>
              <p className="mt-3 text-sm font-medium text-blue-600 dark:text-blue-400">Start Practice →</p>
            </button>
          ))}
        </div>
      </div>
    );
  }

  const phase = mock.phases[currentPhase];

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <button
        onClick={() => setSelectedMock(null)}
        className="mb-6 text-sm text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300"
      >
        ← Back to mock interviews
      </button>

      <h1 className="mb-2 text-3xl font-bold text-zinc-900 dark:text-white">{mock.title}</h1>

      <div className="mb-6 rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
        <h3 className="mb-3 font-semibold text-zinc-900 dark:text-white">Requirements</h3>
        <ul className="space-y-1">
          {mock.requirements.map((r, i) => (
            <li key={i} className="text-sm text-zinc-700 dark:text-zinc-300">• {r}</li>
          ))}
        </ul>
      </div>

      <div className="mb-6 flex gap-2">
        {mock.phases.map((p, i) => (
          <button
            key={i}
            onClick={() => setCurrentPhase(i)}
            className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
              i === currentPhase
                ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900"
                : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-400"
            }`}
          >
            {p.name}
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
        <h3 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-white">{phase.name}</h3>
        <p className="mb-4 text-sm text-zinc-500 dark:text-zinc-400">
          Click each question to reveal it — simulate an interviewer asking you one at a time.
        </p>
        <div className="space-y-3">
          {phase.questions.map((q, i) => {
            const key = `${currentPhase}-${i}`;
            const revealed = revealedQuestions.has(key);
            return (
              <button
                key={key}
                onClick={() => toggleQuestion(key)}
                className={`w-full rounded-lg border px-4 py-3 text-left transition-all ${
                  revealed
                    ? "border-blue-200 bg-blue-50 dark:border-blue-900 dark:bg-blue-900/20"
                    : "border-zinc-200 bg-zinc-50 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:hover:bg-zinc-750"
                }`}
              >
                {revealed ? (
                  <p className="text-sm font-medium text-blue-800 dark:text-blue-300">{q}</p>
                ) : (
                  <p className="text-sm text-zinc-400">Question {i + 1} — Click to reveal</p>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6 flex justify-between">
        <button
          onClick={() => setCurrentPhase((p) => Math.max(0, p - 1))}
          disabled={currentPhase === 0}
          className="rounded-lg px-4 py-2 text-sm font-medium text-zinc-600 hover:bg-zinc-100 disabled:opacity-30 dark:text-zinc-400 dark:hover:bg-zinc-800"
        >
          ← Previous Phase
        </button>
        <button
          onClick={() => setCurrentPhase((p) => Math.min(mock.phases.length - 1, p + 1))}
          disabled={currentPhase === mock.phases.length - 1}
          className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700 disabled:opacity-30 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
        >
          Next Phase →
        </button>
      </div>
    </div>
  );
}
