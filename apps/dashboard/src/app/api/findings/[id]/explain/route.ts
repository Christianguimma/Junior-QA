import { NextRequest, NextResponse } from 'next/server';
import { callLlm } from '@/lib/llm';
import { loadAllFindings } from '@/lib/store';

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const { question } = await req.json().catch(() => ({ question: '' })) as { question?: string };

  const findings = await loadAllFindings();
  const finding  = findings.find((f) => f.id === id);
  if (!finding) {
    return NextResponse.json({ error: 'Finding not found' }, { status: 404 });
  }

  const q = question?.trim() ||
    'Explain this finding, its impact, likely root cause, and recommended fix in plain language for a developer.';

  const prompt = [
    `You are a QA expert. A bug was found during automated exploratory testing.`,
    '',
    `## Finding`,
    `Title: ${finding.title}`,
    `Severity: ${finding.severity}`,
    `Category: ${finding.category}`,
    `URL: ${finding.url ?? 'unknown'}`,
    `Description: ${finding.description ?? 'No description'}`,
    '',
    `## Question`,
    q,
    '',
    `Respond in three concise sections: **Impact**, **Root Cause**, **Recommended Fix**.`,
  ].join('\n');

  try {
    const explanation = await callLlm(
      'You are a QA expert. Provide clear, actionable bug explanations.',
      prompt,
    );
    return NextResponse.json({ explanation, findingId: id });
  } catch (e) {
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }
}
