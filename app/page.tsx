'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

type Extracted = {
  businessGoal: string;
  userProblem: string;
  proposedSolution: string;
  stakeholders: string;
  dependencies: string;
  constraints: string;
  missingInfo: string;
  confidence: string;
};

type Output = {
  extracted: Extracted;
  deliverySummary: string;
  problemStatement: string;
  userStory: string;
  acceptanceCriteria: string;
  functionalRequirements: string;
  uxContentConsiderations: string;
  dependenciesOpenQuestions: string;
  readinessAssessment: string;
  risksBlockers: string;
  recommendedNextSteps: string;
  successMetricsTestIdeas: string;
};

type TabKey = 'summary' | 'story' | 'requirements' | 'decision' | 'signal';

function Chip({
  children,
  active = false,
}: {
  children: React.ReactNode;
  active?: boolean;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium transition ${
        active
          ? 'bg-white text-[#0B1020]'
          : 'border border-white/10 bg-white/5 text-white/70 backdrop-blur'
      }`}
    >
      {children}
    </span>
  );
}

function ResultCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-[24px] border border-white/10 bg-white/[0.04] p-5 backdrop-blur-sm">
      <p className="text-sm font-semibold text-white">{title}</p>
      <div className="mt-3 text-sm leading-7 text-white/70">{children}</div>
    </div>
  );
}

export default function Home() {
  const [notes, setNotes] = useState('');
  const [tone, setTone] = useState('professional');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Output | null>(null);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState<TabKey>('summary');

  const handleGenerate = async () => {
    setLoading(true);
    setError('');
    setResult(null);

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ notes, tone }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to generate content.');
      }

      setResult(data);
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#060816] text-white">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(95,130,255,0.22),transparent_28%),radial-gradient(circle_at_top_right,rgba(166,92,255,0.18),transparent_25%),radial-gradient(circle_at_bottom_left,rgba(0,212,255,0.12),transparent_22%)]" />
        <div className="absolute left-[-10%] top-[-10%] h-[420px] w-[420px] rounded-full bg-[#355CFF]/20 blur-3xl" />
        <div className="absolute right-[-8%] top-[8%] h-[360px] w-[360px] rounded-full bg-[#8B5CF6]/20 blur-3xl" />
        <div className="absolute bottom-[-10%] left-[25%] h-[320px] w-[320px] rounded-full bg-[#22D3EE]/10 blur-3xl" />
      </div>

      <section className="relative mx-auto max-w-7xl px-6 pb-20 pt-8 md:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-sm font-semibold text-[#0B1020]">
              S
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Signal to Story</p>
              <p className="text-xs text-white/45">AI Product Owner workflow</p>
            </div>
          </div>

          <div className="hidden gap-2 md:flex">
            <Chip>Story-ready inputs</Chip>
            <Chip>Delivery clarity</Chip>
            <Chip>Decision support</Chip>
          </div>
        </motion.div>

        <div className="mt-12 grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
          >
            <Chip active>Discovery-to-delivery workflow</Chip>

            <h1 className="mt-6 max-w-5xl text-5xl font-semibold leading-[0.93] tracking-tight text-white md:text-7xl">
              Turn fragmented notes
              <br />
              into sprint-ready
              <br />
              delivery decisions.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/60">
              Signal to Story is an AI-assisted Product Owner workflow that turns
              messy stakeholder, UX, content, and technical inputs into clear user
              stories, requirements, readiness assessments, and next-step guidance.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Chip>Extract signal</Chip>
              <Chip>Structure requirements</Chip>
              <Chip>Assess readiness</Chip>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="rounded-[32px] border border-white/10 bg-white/[0.04] p-5 shadow-[0_0_0_1px_rgba(255,255,255,0.04),0_30px_80px_rgba(0,0,0,0.45)] backdrop-blur-xl"
          >
            <div className="mb-5 flex items-center justify-between">
              <p className="text-sm font-medium text-white">Workflow preview</p>
              <Chip>PO copilot</Chip>
            </div>

            <div className="space-y-3">
              {[
                [
                  '01',
                  'Extract signal',
                  'Identify the business goal, user problem, dependencies, constraints, and missing information.',
                ],
                [
                  '02',
                  'Generate delivery outputs',
                  'Create user stories, acceptance criteria, functional requirements, and UX/content considerations.',
                ],
                [
                  '03',
                  'Support decisions',
                  'Assess readiness, flag blockers, recommend next steps, and suggest success metrics or test ideas.',
                ],
              ].map(([num, title, desc]) => (
                <div
                  key={title}
                  className="rounded-[22px] border border-white/10 bg-black/20 p-5"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-9 w-9 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-xs font-semibold text-white/70">
                      {num}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">{title}</p>
                      <p className="mt-1 text-sm leading-7 text-white/55">{desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.16 }}
          className="mt-20"
        >
          <div className="rounded-[36px] border border-white/10 bg-white/[0.04] p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.04),0_30px_80px_rgba(0,0,0,0.45)] backdrop-blur-xl md:p-8">
            <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
              <div>
                <p className="text-base font-medium text-white">Why this exists</p>
                <p className="mt-2 text-sm leading-7 text-white/55">
                  Product teams often receive business, UX, content, and technical
                  inputs in fragmented form. This workflow reduces the time and ambiguity
                  involved in translating those inputs into sprint-ready delivery artifacts
                  and clearer execution decisions.
                </p>

                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Example: Marketing needs a new device launch page with clearer messaging, updated CTA placement, and SEO alignment. UX wants above-the-fold clarity and a simpler comparison flow. Dev can reuse the existing page template but needs a new content field and analytics tagging. Content Design needs confirmation on hierarchy and CTA copy."
                  className="mt-5 min-h-[260px] w-full rounded-[26px] border border-white/10 bg-black/20 px-4 py-4 text-sm leading-7 text-white outline-none transition placeholder:text-white/25 focus:border-white/20 focus:bg-black/25"
                />

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-white/80">
                      Tone
                    </label>
                    <select
                      value={tone}
                      onChange={(e) => setTone(e.target.value)}
                      className="w-full rounded-[18px] border border-white/10 bg-black/20 px-4 py-3 text-sm text-white/80 outline-none transition focus:border-white/20"
                    >
                      <option value="professional">Professional</option>
                      <option value="concise">Concise</option>
                      <option value="structured">Structured</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-white/80">
                      Workflow mode
                    </label>
                    <div className="rounded-[18px] border border-white/10 bg-black/20 px-4 py-3 text-sm text-white/70">
                      Product delivery intake
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleGenerate}
                  disabled={loading || !notes.trim()}
                  className="mt-6 inline-flex w-full items-center justify-center rounded-[20px] bg-white px-5 py-3.5 text-sm font-medium text-[#0B1020] shadow-[0_10px_30px_rgba(255,255,255,0.08)] transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {loading ? 'Generating delivery outputs...' : 'Generate delivery outputs'}
                </button>

                {error ? (
                  <p className="mt-4 text-sm text-rose-400">{error}</p>
                ) : null}
              </div>

              <div>
                <p className="text-base font-medium text-white">What this demonstrates</p>
                <p className="mt-2 text-sm leading-7 text-white/55">
                  One fragmented request can become multiple structured Product Owner outputs.
                </p>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {[
                    [
                      'User story creation',
                      'Converts rough stakeholder asks into clear, sprint-ready user stories.',
                    ],
                    [
                      'Requirement clarity',
                      'Structures functional requirements and reduces ambiguity before work starts.',
                    ],
                    [
                      'Readiness assessment',
                      'Flags whether a request is truly ready for sprint planning or still needs clarification.',
                    ],
                    [
                      'Decision support',
                      'Surfaces blockers, next steps, and measurable success ideas for better execution.',
                    ],
                  ].map(([title, desc]) => (
                    <div
                      key={title}
                      className="rounded-[24px] border border-white/10 bg-black/20 p-5"
                    >
                      <p className="text-sm font-semibold text-white">{title}</p>
                      <p className="mt-2 text-sm leading-7 text-white/55">{desc}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-5 rounded-[26px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.03))] p-5">
                  <p className="text-sm font-semibold text-white">Built for Product Owners</p>
                  <p className="mt-2 text-sm leading-7 text-white/55">
                    Designed as an exploration of how AI can support backlog readiness,
                    story quality, cross-functional alignment, and stronger discovery-to-delivery execution.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.22 }}
          className="mt-20"
        >
          <div className="mb-5">
            <p className="text-base font-medium text-white">Results workspace</p>
            <p className="mt-2 text-sm leading-7 text-white/55">
              Generated outputs are organized by summary, story, requirements, decision support, and source signal.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              ['summary', 'Delivery Summary'],
              ['story', 'User Story'],
              ['requirements', 'Requirements'],
              ['decision', 'Decision Support'],
              ['signal', 'Signal Layer'],
            ].map(([key, label]) => (
              <button
                key={key}
                onClick={() => setActiveTab(key as TabKey)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  activeTab === key
                    ? 'bg-white text-[#0B1020]'
                    : 'border border-white/10 bg-white/5 text-white/65 hover:text-white'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="mt-6 rounded-[36px] border border-white/10 bg-white/[0.04] p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.04),0_30px_80px_rgba(0,0,0,0.45)] backdrop-blur-xl md:p-8">
            <AnimatePresence mode="wait">
              {activeTab === 'summary' && (
                <motion.div
                  key="summary"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                  className="grid gap-5"
                >
                  <ResultCard title="Delivery summary">
                    <p className="whitespace-pre-wrap">
                      {result?.deliverySummary || 'A concise delivery summary will appear here.'}
                    </p>
                  </ResultCard>

                  <ResultCard title="Problem statement">
                    <p className="whitespace-pre-wrap">
                      {result?.problemStatement || 'A clear problem statement will appear here.'}
                    </p>
                  </ResultCard>
                </motion.div>
              )}

              {activeTab === 'story' && (
                <motion.div
                  key="story"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                  className="grid gap-5"
                >
                  <ResultCard title="User story">
                    <p className="whitespace-pre-wrap">
                      {result?.userStory || 'A primary user story will appear here.'}
                    </p>
                  </ResultCard>

                  <ResultCard title="Acceptance criteria">
                    <p className="whitespace-pre-wrap">
                      {result?.acceptanceCriteria || 'Acceptance criteria will appear here.'}
                    </p>
                  </ResultCard>
                </motion.div>
              )}

              {activeTab === 'requirements' && (
                <motion.div
                  key="requirements"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                  className="grid gap-5"
                >
                  <ResultCard title="Functional requirements">
                    <p className="whitespace-pre-wrap">
                      {result?.functionalRequirements || 'Functional requirements will appear here.'}
                    </p>
                  </ResultCard>

                  <ResultCard title="UX / content considerations">
                    <p className="whitespace-pre-wrap">
                      {result?.uxContentConsiderations || 'UX and content considerations will appear here.'}
                    </p>
                  </ResultCard>

                  <ResultCard title="Dependencies / open questions">
                    <p className="whitespace-pre-wrap">
                      {result?.dependenciesOpenQuestions || 'Dependencies and open questions will appear here.'}
                    </p>
                  </ResultCard>
                </motion.div>
              )}

              {activeTab === 'decision' && (
                <motion.div
                  key="decision"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                  className="grid gap-5"
                >
                  <ResultCard title="Readiness assessment">
                    <p className="whitespace-pre-wrap">
                      {result?.readinessAssessment || 'A readiness assessment will appear here.'}
                    </p>
                  </ResultCard>

                  <ResultCard title="Risks / blockers">
                    <p className="whitespace-pre-wrap">
                      {result?.risksBlockers || 'Risks and blockers will appear here.'}
                    </p>
                  </ResultCard>

                  <ResultCard title="Recommended next steps">
                    <p className="whitespace-pre-wrap">
                      {result?.recommendedNextSteps || 'Recommended next steps will appear here.'}
                    </p>
                  </ResultCard>

                  <ResultCard title="Success metrics / test ideas">
                    <p className="whitespace-pre-wrap">
                      {result?.successMetricsTestIdeas || 'Success metrics and test ideas will appear here.'}
                    </p>
                  </ResultCard>
                </motion.div>
              )}

              {activeTab === 'signal' && (
                <motion.div
                  key="signal"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                  className="grid gap-4 md:grid-cols-2"
                >
                  {[
                    ['Business goal', result?.extracted.businessGoal],
                    ['User problem', result?.extracted.userProblem],
                    ['Proposed solution', result?.extracted.proposedSolution],
                    ['Stakeholders', result?.extracted.stakeholders],
                    ['Dependencies', result?.extracted.dependencies],
                    ['Constraints', result?.extracted.constraints],
                    ['Missing info', result?.extracted.missingInfo],
                    ['Confidence', result?.extracted.confidence],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="rounded-[24px] border border-white/10 bg-white/[0.04] p-5"
                    >
                      <p className="text-xs font-medium uppercase tracking-wide text-white/35">
                        {label}
                      </p>
                      <p className="mt-3 text-sm leading-7 text-white/70">
                        {value || 'Waiting for input'}
                      </p>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </section>
    </main>
  );
}