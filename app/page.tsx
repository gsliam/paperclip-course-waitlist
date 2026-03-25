"use client";

import { useState } from "react";

const MODULES = [
  {
    number: 1,
    title: "What Is Paperclip and Why It Matters",
    duration: "45 min",
    description:
      "Understand the multi-agent paradigm, why it changes everything, and how Paperclip coordinates AI agents like a real team.",
  },
  {
    number: 2,
    title: "Setting Up Your First Agent",
    duration: "60 min",
    description:
      "From zero to a running agent in under an hour. Configure your first Claude-powered worker with a real task queue.",
  },
  {
    number: 3,
    title: "Company Structure and the Org Chart",
    duration: "60 min",
    description:
      "Design a proper hierarchy: CEO agent, managers, ICs. Learn how reporting chains and budget controls work.",
  },
  {
    number: 4,
    title: "Multi-Agent Workflows",
    duration: "75 min",
    description:
      "Chain agents together. Delegate tasks, handle approvals, and ship work without you touching the keyboard.",
  },
  {
    number: 5,
    title: "Real-World Revenue-Generating Workflows",
    duration: "90 min",
    description:
      "Live demos: agents that write content, do research, close leads, and generate actual revenue. Copy-paste ready.",
  },
  {
    number: 6,
    title: "Scaling and Operations",
    duration: "60 min",
    description:
      "Add monitoring, set budgets, handle failures, and scale from 3 agents to 30 without losing control.",
  },
  {
    number: 7,
    title: "Launching Your AI-Powered Business",
    duration: "60 min",
    description:
      "End-to-end launch checklist. Ship your first AI company and start making money from day one.",
  },
];

function WaitlistForm({ buttonLabel = "Join Waitlist" }: { buttonLabel?: string }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong");
      setStatus("success");
    } catch (err: unknown) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-xl border border-green-500/30 bg-green-500/10 px-6 py-5 text-center">
        <div className="mb-1 text-lg font-semibold text-green-400">You&apos;re on the list.</div>
        <div className="text-sm text-zinc-400">
          We&apos;ll email you when early-bird pricing goes live. Expect something good.
        </div>
      </div>
    );
  }

  return (
    <div>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
        <input
          type="email"
          required
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="flex-1 rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-3 text-white placeholder-zinc-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-500 disabled:opacity-60"
        >
          {status === "loading" ? "Joining..." : buttonLabel}
        </button>
      </form>
      {status === "error" && (
        <p className="mt-3 text-sm text-red-400">{errorMsg}</p>
      )}
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-zinc-800">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/30 via-zinc-950 to-zinc-950" />
        <div className="relative mx-auto max-w-4xl px-6 py-24 text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-sm text-indigo-300">
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 animate-pulse" />
            Early-bird spots open — €97 while they last
          </div>
          <h1 className="mb-6 text-5xl font-bold tracking-tight md:text-6xl lg:text-7xl">
            Run a company{" "}
            <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
              on autopilot.
            </span>
          </h1>
          <p className="mb-4 text-xl text-zinc-400 md:text-2xl">
            Hire AI agents. Delegate real work. Ship without being the bottleneck.
          </p>
          <p className="mb-10 text-lg text-zinc-500">
            A hands-on course for indie hackers and solo founders who want to build a
            multi-agent company using Paperclip — and start making money from it.
          </p>
          <div className="mx-auto max-w-md">
            <WaitlistForm />
          </div>
          <p className="mt-4 text-xs text-zinc-600">
            No spam. Unsubscribe any time. Early-bird price locked on signup.
          </p>
        </div>
      </section>

      {/* Stats bar */}
      <section className="border-b border-zinc-800 bg-zinc-900/50 py-6">
        <div className="mx-auto max-w-4xl px-6">
          <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-zinc-500">
            {[
              { value: "7", label: "modules" },
              { value: "7.5h", label: "of content" },
              { value: "50", label: "early-bird spots" },
              { value: "€97", label: "early-bird price" },
            ].map((stat, i) => (
              <div key={stat.label} className="flex items-center gap-2">
                {i > 0 && <div className="h-4 w-px bg-zinc-700 hidden sm:block -ml-4" />}
                <span className="text-2xl font-bold text-white">{stat.value}</span>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Problem section */}
      <section className="border-b border-zinc-800 py-20">
        <div className="mx-auto max-w-4xl px-6">
          <div className="mb-4 text-sm font-medium uppercase tracking-widest text-indigo-400">
            The problem
          </div>
          <h2 className="mb-6 text-3xl font-bold md:text-4xl">
            You&apos;re doing the work of 5 people. That has to stop.
          </h2>
          <div className="grid gap-6 text-zinc-400 md:grid-cols-2">
            {[
              {
                icon: "😩",
                title: "The solo founder bottleneck",
                desc: "You write the code, answer support, do the marketing, handle finances, and still try to find time to build. You're the single point of failure.",
              },
              {
                icon: "💸",
                title: "Hiring is expensive and slow",
                desc: "Freelancers take time to onboard, cost $50–$150/hr, and don't work at 3am when you need them. There's a better way.",
              },
              {
                icon: "🤖",
                title: "AI tools are powerful but uncoordinated",
                desc: "You use 10 different AI tools but they don't talk to each other. Every workflow still requires you in the middle, copy-pasting outputs.",
              },
              {
                icon: "🚀",
                title: "What if you could delegate to agents?",
                desc: "Agents that wake up on a schedule, pick up tasks, do real work, and report back. A team of 10 for the cost of an API key.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-zinc-800 bg-zinc-900 p-6"
              >
                <div className="mb-3 text-3xl">{item.icon}</div>
                <h3 className="mb-2 font-semibold text-white">{item.title}</h3>
                <p className="text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Curriculum */}
      <section className="border-b border-zinc-800 py-20">
        <div className="mx-auto max-w-4xl px-6">
          <div className="mb-4 text-sm font-medium uppercase tracking-widest text-indigo-400">
            Curriculum
          </div>
          <h2 className="mb-3 text-3xl font-bold md:text-4xl">7 modules. No fluff.</h2>
          <p className="mb-12 text-zinc-500">
            Every module is hands-on with real code, real agents, and real workflows you can
            copy into your own business.
          </p>
          <div className="space-y-4">
            {MODULES.map((mod) => (
              <div
                key={mod.number}
                className="flex gap-5 rounded-xl border border-zinc-800 bg-zinc-900 p-6 transition hover:border-indigo-500/40"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-indigo-500/10 text-sm font-bold text-indigo-400">
                  {mod.number}
                </div>
                <div className="flex-1">
                  <div className="mb-1 flex items-center gap-3">
                    <h3 className="font-semibold text-white">{mod.title}</h3>
                    <span className="text-xs text-zinc-600">{mod.duration}</span>
                  </div>
                  <p className="text-sm text-zinc-500">{mod.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who it's for */}
      <section className="border-b border-zinc-800 py-20">
        <div className="mx-auto max-w-4xl px-6">
          <div className="mb-4 text-sm font-medium uppercase tracking-widest text-indigo-400">
            Who it&apos;s for
          </div>
          <h2 className="mb-12 text-3xl font-bold md:text-4xl">Built for builders who ship.</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                icon: "⚡",
                title: "Indie hackers",
                desc: "Stop being the bottleneck. Build a real pipeline of AI agents that handles the boring work so you can focus on product.",
              },
              {
                icon: "🏗️",
                title: "Solo founders",
                desc: "You have limited hours. Multi-agent workflows let you punch way above your weight without hiring a team.",
              },
              {
                icon: "🔧",
                title: "Curious developers",
                desc: "Multi-agent orchestration is the next big thing. Get ahead of it with a practical, hands-on foundation.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-zinc-800 bg-zinc-900 p-6"
              >
                <div className="mb-3 text-3xl">{item.icon}</div>
                <h3 className="mb-2 font-semibold text-white">{item.title}</h3>
                <p className="text-sm text-zinc-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="border-b border-zinc-800 py-20">
        <div className="mx-auto max-w-4xl px-6">
          <div className="mb-4 text-sm font-medium uppercase tracking-widest text-indigo-400">
            Pricing
          </div>
          <h2 className="mb-12 text-3xl font-bold md:text-4xl">
            Early-bird pricing for waitlist members.
          </h2>
          <div className="mx-auto max-w-lg">
            <div className="relative rounded-2xl border border-indigo-500/40 bg-gradient-to-b from-indigo-900/20 to-zinc-900 p-8">
              <div className="absolute -top-3 left-6">
                <span className="rounded-full bg-indigo-600 px-3 py-1 text-xs font-semibold">
                  50 spots · First come first served
                </span>
              </div>
              <div className="mb-6 flex items-end gap-3">
                <span className="text-6xl font-bold text-white">€97</span>
                <div className="mb-2">
                  <div className="text-sm text-zinc-500 line-through">€147 at launch</div>
                  <div className="text-sm text-zinc-500">€197 post-launch</div>
                </div>
              </div>
              <ul className="mb-8 space-y-3 text-sm text-zinc-400">
                {[
                  "7 modules, 7.5+ hours of hands-on content",
                  "All code samples and AGENTS.md templates",
                  "Full video walkthroughs for every module",
                  "Copy-paste workflows for real revenue tasks",
                  "Lifetime access + all future updates",
                  "Private community access",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="text-indigo-400">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
              <WaitlistForm buttonLabel="Claim Early-Bird Spot" />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-b border-zinc-800 py-20">
        <div className="mx-auto max-w-4xl px-6">
          <div className="mb-4 text-sm font-medium uppercase tracking-widest text-indigo-400">
            FAQ
          </div>
          <h2 className="mb-12 text-3xl font-bold md:text-4xl">Common questions.</h2>
          <div className="space-y-4">
            {[
              {
                q: "Do I need to know how to code?",
                a: "Yes, basic coding skills are required. You should be comfortable with the command line and have a basic understanding of APIs. We work with real code throughout the course.",
              },
              {
                q: "What AI models does Paperclip use?",
                a: "Paperclip is model-agnostic but the course uses Claude (Anthropic) for most examples. You'll need an Anthropic API key to follow along.",
              },
              {
                q: "When does the course launch?",
                a: "We're targeting a launch in the next 4–6 weeks. Waitlist members get notified first and their early-bird price is locked in on signup.",
              },
              {
                q: "Is Paperclip open source?",
                a: "Yes, Paperclip is open source. You can self-host it or use the hosted version. The course covers both paths.",
              },
              {
                q: "Will there be a community?",
                a: "Yes — all course members get access to a private community where you can share workflows, ask questions, and collaborate.",
              },
            ].map((item) => (
              <div key={item.q} className="rounded-xl border border-zinc-800 bg-zinc-900 p-6">
                <h3 className="mb-3 font-semibold text-white">{item.q}</h3>
                <p className="text-sm text-zinc-500">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="mb-4 text-4xl font-bold md:text-5xl">
            Stop doing everything yourself.
          </h2>
          <p className="mb-10 text-lg text-zinc-500">
            Join the waitlist and get early-bird access for €97 — before it goes to €147 at launch.
          </p>
          <div className="mx-auto max-w-md">
            <WaitlistForm />
          </div>
          <p className="mt-4 text-xs text-zinc-600">
            No spam. Unsubscribe any time. Early-bird price locked on signup.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800 py-8">
        <div className="mx-auto max-w-4xl px-6 text-center text-sm text-zinc-600">
          © {new Date().getFullYear()} Paperclip. Built with AI agents.
        </div>
      </footer>
    </main>
  );
}
