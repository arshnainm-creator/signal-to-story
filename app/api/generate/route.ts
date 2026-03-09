import { openai } from '@ai-sdk/openai';
import { generateText } from 'ai';

type ExtractedData = {
  businessProblem: string;
  solution: string;
  outcome: string;
  metrics: string;
  audience: string;
  proofPoints: string;
  missingInfo: string;
  confidence: string;
};

export async function POST(req: Request) {
  try {
    const { notes, tone } = await req.json();

    if (!notes || typeof notes !== 'string') {
      return Response.json({ error: 'Notes are required.' }, { status: 400 });
    }

    const extractionPrompt = `
You are an AI assistant helping turn raw delivery notes into grounded strategic marketing inputs.

Your first task is to extract the source notes into a structured format.

Rules:
- Only use information explicitly stated in the notes.
- Do not invent client names, industries, timelines, technologies, metrics, or outcomes.
- If something is missing, write "Not specified".
- Confidence should be one of: High, Medium, Low.
- High = clear business problem, solution, and outcome are present.
- Medium = useful detail exists but one or more important elements are unclear.
- Low = the notes are too vague to support strong strategic content.

Return exactly in this format:

BUSINESS_PROBLEM: ...
SOLUTION: ...
OUTCOME: ...
METRICS: ...
AUDIENCE: ...
PROOF_POINTS: ...
MISSING_INFO: ...
CONFIDENCE: ...

Raw notes:
${notes}
`;

    const extracted = await generateText({
      model: openai('gpt-4.1-mini'),
      prompt: extractionPrompt,
    });

    const extractedText = extracted.text;

    const getField = (label: string) => {
      const regex = new RegExp(`${label}:\\s*([\\s\\S]*?)(?=\\n[A-Z_]+:|$)`);
      return extractedText.match(regex)?.[1]?.trim() || 'Not specified';
    };

    const structuredData: ExtractedData = {
      businessProblem: getField('BUSINESS_PROBLEM'),
      solution: getField('SOLUTION'),
      outcome: getField('OUTCOME'),
      metrics: getField('METRICS'),
      audience: getField('AUDIENCE'),
      proofPoints: getField('PROOF_POINTS'),
      missingInfo: getField('MISSING_INFO'),
      confidence: getField('CONFIDENCE'),
    };

    const generationPrompt = `
You are a strategic content lead at an AI-first consulting and digital transformation firm.

Using the structured source data below, generate these outputs:

1. STRUCTURED_INSIGHT
Write a concise strategic summary of the situation.

2. BUSINESS_IMPACT_SUMMARY
Write a strong 2-paragraph summary focused on business value, operational impact, and transformation significance.

3. CASE_STUDY_SHORT
Write a concise case-study summary in 1 short paragraph.

4. CASE_STUDY_FULL
Write a fuller case-study draft with these labeled sections:
Challenge:
Approach:
Outcome:
Why it mattered:

5. LINKEDIN_EXECUTIVE
Write a LinkedIn post for senior business or transformation leaders.

6. LINKEDIN_THOUGHT_LEADERSHIP
Write a more opinionated thought-leadership LinkedIn post.

7. LINKEDIN_CONCISE
Write a shorter, punchier LinkedIn post version.

8. NEWSLETTER_BLURB
Write a short newsletter-ready blurb that introduces the story clearly and credibly.

9. BLOG_ANGLE
Write a blog angle consisting of:
Headline:
Why this angle works:
Suggested outline:

10. CAMPAIGN_ANGLE
Write a campaign angle consisting of:
Core angle:
Target audience:
Message hook:
Suggested CTA:

Rules:
- Only use facts from the structured data below.
- Do not invent names, industries, metrics, or outcomes.
- If important details are missing, stay general and do not fabricate.
- Avoid hype, fluff, and generic AI language.
- Write with a strategic, credible, marketing-oriented voice.
- Write in a ${tone} tone where relevant.

Structured data:
Business Problem: ${structuredData.businessProblem}
Solution: ${structuredData.solution}
Outcome: ${structuredData.outcome}
Metrics: ${structuredData.metrics}
Audience: ${structuredData.audience}
Proof Points: ${structuredData.proofPoints}
Missing Info: ${structuredData.missingInfo}
Confidence: ${structuredData.confidence}

Return exactly in this format:

STRUCTURED_INSIGHT:
...

BUSINESS_IMPACT_SUMMARY:
...

CASE_STUDY_SHORT:
...

CASE_STUDY_FULL:
...

LINKEDIN_EXECUTIVE:
...

LINKEDIN_THOUGHT_LEADERSHIP:
...

LINKEDIN_CONCISE:
...

NEWSLETTER_BLURB:
...

BLOG_ANGLE:
...

CAMPAIGN_ANGLE:
...
`;

    const generated = await generateText({
      model: openai('gpt-4.1-mini'),
      prompt: generationPrompt,
    });

    const generatedText = generated.text;

    const getOutput = (label: string) => {
      const regex = new RegExp(`${label}:\\s*([\\s\\S]*?)(?=\\n[A-Z_]+:|$)`);
      return generatedText.match(regex)?.[1]?.trim() || '';
    };

    return Response.json({
      extracted: structuredData,
      structuredInsight: getOutput('STRUCTURED_INSIGHT'),
      businessImpactSummary: getOutput('BUSINESS_IMPACT_SUMMARY'),
      caseStudyShort: getOutput('CASE_STUDY_SHORT'),
      caseStudyFull: getOutput('CASE_STUDY_FULL'),
      linkedinExecutive: getOutput('LINKEDIN_EXECUTIVE'),
      linkedinThoughtLeadership: getOutput('LINKEDIN_THOUGHT_LEADERSHIP'),
      linkedinConcise: getOutput('LINKEDIN_CONCISE'),
      newsletterBlurb: getOutput('NEWSLETTER_BLURB'),
      blogAngle: getOutput('BLOG_ANGLE'),
      campaignAngle: getOutput('CAMPAIGN_ANGLE'),
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      { error: 'Failed to generate content.' },
      { status: 500 }
    );
  }
}