import { openai } from '@ai-sdk/openai';
import { generateText } from 'ai';

type ExtractedData = {
  businessGoal: string;
  userProblem: string;
  proposedSolution: string;
  stakeholders: string;
  dependencies: string;
  constraints: string;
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
You are an AI product delivery assistant.

Your first task is to extract fragmented business, UX, content, and technical notes into a grounded structure.

Rules:
- Only use information explicitly stated in the notes.
- Do not invent requirements, dependencies, users, or technical details.
- If something is missing, write "Not specified".
- Confidence should be one of: High, Medium, Low.
- High = clear business goal, user need, and solution direction are present.
- Medium = useful detail exists but one or more important elements are unclear.
- Low = the notes are too vague to support strong delivery outputs.

Return exactly in this format:

BUSINESS_GOAL: ...
USER_PROBLEM: ...
PROPOSED_SOLUTION: ...
STAKEHOLDERS: ...
DEPENDENCIES: ...
CONSTRAINTS: ...
MISSING_INFO: ...
CONFIDENCE: ...

Raw notes:
${notes}
`;

    const extracted = await generateText({
      model: openai('gpt-4o-mini'),
      prompt: extractionPrompt,
    });

    const extractedText = extracted.text;

    const getField = (label: string) => {
      const regex = new RegExp(`${label}:\\s*([\\s\\S]*?)(?=\\n[A-Z_]+:|$)`);
      return extractedText.match(regex)?.[1]?.trim() || 'Not specified';
    };

    const structuredData: ExtractedData = {
      businessGoal: getField('BUSINESS_GOAL'),
      userProblem: getField('USER_PROBLEM'),
      proposedSolution: getField('PROPOSED_SOLUTION'),
      stakeholders: getField('STAKEHOLDERS'),
      dependencies: getField('DEPENDENCIES'),
      constraints: getField('CONSTRAINTS'),
      missingInfo: getField('MISSING_INFO'),
      confidence: getField('CONFIDENCE'),
    };

    const generationPrompt = `
You are a highly organized Product Owner assistant helping convert messy notes into sprint-ready delivery outputs.

Using the structured source data below, generate these outputs in a highly structured, delivery-ready format.

1. DELIVERY_SUMMARY
Write 2-3 concise sentences explaining the initiative and why it matters.

2. PROBLEM_STATEMENT
Write 1 concise problem statement.

3. USER_STORY
Write exactly in this format:
As a [user type],
I want [goal/action],
So that [outcome/value].

Important rules for USER_STORY:
- Keep it user-outcome focused.
- Do not make it overly design-prescriptive.
- Do not mention specific layout choices, CTA placement, hero simplification, module names, fields, or components unless absolutely necessary.
- The user story should capture the user's goal and business outcome, not the implementation approach.

4. ACCEPTANCE_CRITERIA
Write as bullet points only.
Use this format:
- ...
- ...
- ...

Important rules for ACCEPTANCE_CRITERIA:
- Put specific UI, UX, CTA, content, and behavior expectations here.
- This is where design and content specifics should go.

5. FUNCTIONAL_REQUIREMENTS
Write as bullet points only.
Use this format:
- ...
- ...
- ...

Important rules for FUNCTIONAL_REQUIREMENTS:
- Put implementation-oriented details here.
- Include technical or system needs only if explicitly supported by the notes.

6. UX_CONTENT_CONSIDERATIONS
Write as bullet points only.
Use this format:
- ...
- ...
- ...

7. DEPENDENCIES_OPEN_QUESTIONS
Write exactly in this format:

Dependencies:
- ...
- ...

Open Questions:
- ...
- ...

8. READINESS_ASSESSMENT
Write exactly in this format:

Readiness Score: [High / Medium / Low]
Why:
- ...
- ...

9. RISKS_BLOCKERS
Write as bullet points only.
Use this format:
- ...
- ...
- ...

10. RECOMMENDED_NEXT_STEPS
Write as bullet points only.
Use this format:
- ...
- ...
- ...

11. SUCCESS_METRICS_TEST_IDEAS
Write exactly in this format:

Success Metrics:
- ...
- ...

Test Ideas:
- ...
- ...

Rules:
- Only use facts from the structured data below.
- Do not invent technical details, requirements, or dependencies.
- If important details are missing, place them under Open Questions, Risks, or Next Steps as appropriate.
- Do not write long paragraphs unless explicitly asked.
- Keep outputs clear, concise, and sprint-ready.
- Write in a ${tone} tone where relevant.

Structured data:
Business Goal: ${structuredData.businessGoal}
User Problem: ${structuredData.userProblem}
Proposed Solution: ${structuredData.proposedSolution}
Stakeholders: ${structuredData.stakeholders}
Dependencies: ${structuredData.dependencies}
Constraints: ${structuredData.constraints}
Missing Info: ${structuredData.missingInfo}
Confidence: ${structuredData.confidence}

Return exactly in this format:

DELIVERY_SUMMARY:
...

PROBLEM_STATEMENT:
...

USER_STORY:
...

ACCEPTANCE_CRITERIA:
...

FUNCTIONAL_REQUIREMENTS:
...

UX_CONTENT_CONSIDERATIONS:
...

DEPENDENCIES_OPEN_QUESTIONS:
...

READINESS_ASSESSMENT:
...

RISKS_BLOCKERS:
...

RECOMMENDED_NEXT_STEPS:
...

SUCCESS_METRICS_TEST_IDEAS:
...
`;

    const generated = await generateText({
      model: openai('gpt-4o-mini'),
      prompt: generationPrompt,
    });

    const generatedText = generated.text;

    const getOutput = (label: string) => {
      const regex = new RegExp(`${label}:\\s*([\\s\\S]*?)(?=\\n[A-Z_]+:|$)`);
      return generatedText.match(regex)?.[1]?.trim() || '';
    };

    return Response.json({
      extracted: structuredData,
      deliverySummary: getOutput('DELIVERY_SUMMARY'),
      problemStatement: getOutput('PROBLEM_STATEMENT'),
      userStory: getOutput('USER_STORY'),
      acceptanceCriteria: getOutput('ACCEPTANCE_CRITERIA'),
      functionalRequirements: getOutput('FUNCTIONAL_REQUIREMENTS'),
      uxContentConsiderations: getOutput('UX_CONTENT_CONSIDERATIONS'),
      dependenciesOpenQuestions: getOutput('DEPENDENCIES_OPEN_QUESTIONS'),
      readinessAssessment: getOutput('READINESS_ASSESSMENT'),
      risksBlockers: getOutput('RISKS_BLOCKERS'),
      recommendedNextSteps: getOutput('RECOMMENDED_NEXT_STEPS'),
      successMetricsTestIdeas: getOutput('SUCCESS_METRICS_TEST_IDEAS'),
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      { error: 'Failed to generate content.' },
      { status: 500 }
    );
  }
}