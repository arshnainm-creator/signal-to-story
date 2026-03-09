'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

type Extracted = {
  businessProblem: string;
  solution: string;
  outcome: string;
  metrics: string;
  audience: string;
  proofPoints: string;
  missingInfo: string;
  confidence: string;
};

type Output = {
  extracted: Extracted;
  structuredInsight: string;
  businessImpactSummary: string;
  caseStudyShort: string;
  caseStudyFull: string;
  linkedinExecutive: string;
  linkedinThoughtLeadership: string;
  linkedinConcise: string;
  newsletterBlurb: string;
  blogAngle: string;
  campaignAngle: string;
};

type TabKey =
  | 'summary'
  | 'caseStudy'
  | 'linkedin'
  | 'marketing'
  | 'signal';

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
              <p className="text-xs text-white/45">AI-assisted marketing workflow</p>
            </div>
          </div>

          <div className="hidden gap-2 md:flex">
            <Chip>Grounded outputs</Chip>
            <Chip>Technical storytelling</Chip>
            <Chip>Multi-format content</Chip>
          </div>
        </motion.div>

        <div className="mt-12 grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
          >
            <Chip active>AI-first content orchestration</Chip>

            <h1 className="mt-6 max-w-5xl text-5xl font-semibold leading-[0.93] tracking-tight text-white md:text-7xl">
              Turn raw project notes
              <br />
              into market-ready
              <br />
              strategic content.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/60">
              Signal to Story is an AI-assisted marketing workflow that extracts
              business signal from fragmented delivery inputs and transforms it into
              grounded case studies, thought-leadership content, campaign hooks, and
              executive-ready narratives.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Chip>Extract signal</Chip>
              <Chip>Generate content variants</Chip>
              <Chip>Surface missing info</Chip>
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
              <Chip>Marketing engine</Chip>
            </div>

            <div className="space-y-3">
              {[
                [
                  '01',
                  'Extract business signal',
                  'Identify the business problem, solution, outcomes, and proof points from messy source notes.',
                ],
                [
                  '02',
                  'Generate market-ready assets',
                  'Create summaries, case studies, POV posts, newsletter copy, and campaign angles from one input.',
                ],
                [
                  '03',
                  'Maintain quality',
                  'Surface missing information and preserve factual boundaries to reduce generic or invented output.',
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
                  High-value project wins often stay buried in technical notes,
                  internal updates, and fragmented delivery detail. This workflow
                  reduces the gap between raw project knowledge and reusable
                  marketing assets.
                </p>

                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Example: Client had fragmented onboarding workflows across regions, causing delays and inconsistent data capture. A new AI-assisted intake and routing flow was introduced, with human review for low-confidence cases. The process reduced onboarding time by 38% and improved visibility into exception handling."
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
                      <option value="thought leadership">Thought leadership</option>
                      <option value="concise">Concise</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-white/80">
                      Workflow mode
                    </label>
                    <div className="rounded-[18px] border border-white/10 bg-black/20 px-4 py-3 text-sm text-white/70">
                      Strategic marketing content
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleGenerate}
                  disabled={loading || !notes.trim()}
                  className="mt-6 inline-flex w-full items-center justify-center rounded-[20px] bg-white px-5 py-3.5 text-sm font-medium text-[#0B1020] shadow-[0_10px_30px_rgba(255,255,255,0.08)] transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {loading ? 'Generating assets...' : 'Generate assets'}
                </button>

                {error ? (
                  <p className="mt-4 text-sm text-rose-400">{error}</p>
                ) : null}
              </div>

              <div>
                <p className="text-base font-medium text-white">What this demonstrates</p>
                <p className="mt-2 text-sm leading-7 text-white/55">
                  One grounded input can become multiple strategic marketing outputs.
                </p>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {[
                    [
                      'Case study drafting',
                      'Turns fragmented notes into reusable challenge, approach, and outcome narratives.',
                    ],
                    [
                      'Thought-leadership creation',
                      'Generates multiple POV-led content angles from one source input.',
                    ],
                    [
                      'Newsletter and blog planning',
                      'Produces channel-ready newsletter blurbs and blog angles from the same story.',
                    ],
                    [
                      'Campaign positioning',
                      'Develops a market-facing campaign angle with audience, hook, and CTA.',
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
                  <p className="text-sm font-semibold text-white">Built for AI-first marketing</p>
                  <p className="mt-2 text-sm leading-7 text-white/55">
                    Designed as an exploration of how AI can support content
                    orchestration, case-study storytelling, campaign thinking, and
                    strategic narrative generation without falling into generic or
                    ungrounded output.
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
              Generated outputs are organized by strategy, story, channel, and source signal.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              ['summary', 'Strategic Summary'],
              ['caseStudy', 'Case Study'],
              ['linkedin', 'POV Variants'],
              ['marketing', 'Marketing Outputs'],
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
                  <ResultCard title="Strategic summary">
                    <p className="whitespace-pre-wrap">
                      {result?.structuredInsight ||
                        'A concise marketing-ready strategic summary will appear here.'}
                    </p>
                  </ResultCard>

                  <ResultCard title="Business impact summary">
                    <p className="whitespace-pre-wrap">
                      {result?.businessImpactSummary ||
                        'A richer business impact summary will appear here.'}
                    </p>
                  </ResultCard>
                </motion.div>
              )}

              {activeTab === 'caseStudy' && (
                <motion.div
                  key="caseStudy"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                  className="grid gap-5 lg:grid-cols-2"
                >
                  <ResultCard title="Case study short">
                    <p className="whitespace-pre-wrap">
                      {result?.caseStudyShort ||
                        'A concise case study version will appear here.'}
                    </p>
                  </ResultCard>

                  <ResultCard title="Case study full">
                    <p className="whitespace-pre-wrap">
                      {result?.caseStudyFull ||
                        'A fuller case study draft will appear here.'}
                    </p>
                  </ResultCard>
                </motion.div>
              )}

              {activeTab === 'linkedin' && (
                <motion.div
                  key="linkedin"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                  className="grid gap-4"
                >
                  <ResultCard title="Executive">
                    <p className="whitespace-pre-wrap">
                      {result?.linkedinExecutive ||
                        'Executive-facing thought leadership will appear here.'}
                    </p>
                  </ResultCard>

                  <ResultCard title="Thought leadership">
                    <p className="whitespace-pre-wrap">
                      {result?.linkedinThoughtLeadership ||
                        'A broader POV-led content variant will appear here.'}
                    </p>
                  </ResultCard>

                  <ResultCard title="Concise">
                    <p className="whitespace-pre-wrap">
                      {result?.linkedinConcise ||
                        'A shorter narrative variant will appear here.'}
                    </p>
                  </ResultCard>
                </motion.div>
              )}

              {activeTab === 'marketing' && (
                <motion.div
                  key="marketing"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                  className="grid gap-5"
                >
                  <ResultCard title="Newsletter blurb">
                    <p className="whitespace-pre-wrap">
                      {result?.newsletterBlurb ||
                        'A newsletter-ready blurb will appear here.'}
                    </p>
                  </ResultCard>

                  <ResultCard title="Blog angle">
                    <p className="whitespace-pre-wrap">
                      {result?.blogAngle ||
                        'A blog angle with headline and outline will appear here.'}
                    </p>
                  </ResultCard>

                  <ResultCard title="Campaign angle">
                    <p className="whitespace-pre-wrap">
                      {result?.campaignAngle ||
                        'A campaign angle with target audience, hook, and CTA will appear here.'}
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
                    ['Business problem', result?.extracted.businessProblem],
                    ['Solution', result?.extracted.solution],
                    ['Outcome', result?.extracted.outcome],
                    ['Metrics', result?.extracted.metrics],
                    ['Audience', result?.extracted.audience],
                    ['Proof points', result?.extracted.proofPoints],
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