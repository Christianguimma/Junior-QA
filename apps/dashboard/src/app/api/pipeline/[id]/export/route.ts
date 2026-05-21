import { NextRequest, NextResponse } from 'next/server';
import { getPipeline, loadAllPipelinesFromDisk } from '@/lib/activePipelines';

function badge(status: string): string {
  const map: Record<string, string> = {
    done: '#22c55e', failed: '#ef4444', running: '#3b82f6', pending: '#6b7280', skipped: '#6b7280',
  };
  return `<span style="display:inline-flex;align-items:center;gap:4px;padding:2px 8px;border-radius:12px;font-size:11px;font-weight:600;background:${(map[status] || '#6b7280')}22;color:${map[status] || '#6b7280'}">${status}</span>`;
}

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  let run = getPipeline(id);
  if (!run) { await loadAllPipelinesFromDisk(); run = getPipeline(id); }
  if (!run) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  const totalDuration = run.endedAt
    ? Math.round((new Date(run.endedAt).getTime() - new Date(run.createdAt).getTime()) / 1000)
    : null;

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width,initial-scale=1"/>
  <title>Pipeline Report: ${run.story.title}</title>
  <style>
    *{box-sizing:border-box;margin:0;padding:0}
    body{font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;background:#0a0a0c;color:#e4e4e7;line-height:1.6;padding:40px 24px}
    .container{max-width:800px;margin:0 auto}
    h1{font-size:22px;font-weight:700;color:#f4f4f5;margin-bottom:4px}
    h2{font-size:14px;font-weight:600;color:#a1a1aa;text-transform:uppercase;letter-spacing:.08em;margin:32px 0 12px}
    .meta{font-size:13px;color:#71717a;margin-bottom:32px}
    .story-card{background:#18181b;border:1px solid #27272a;border-radius:10px;padding:20px;margin-bottom:24px}
    .story-label{font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:.08em;color:#71717a;margin-bottom:2px}
    .story-value{font-size:14px;color:#d4d4d8;margin-bottom:12px}
    .ac-list{list-style:none;space-y:6px}
    .ac-item{display:flex;align-items:flex-start;gap:8px;font-size:13px;color:#a1a1aa;padding:4px 0}
    .check{width:16px;height:16px;flex-shrink:0;margin-top:2px;color:#22c55e}
    .steps{display:flex;flex-direction:column;gap:8px;margin-bottom:24px}
    .step{background:#18181b;border:1px solid #27272a;border-radius:8px;padding:16px}
    .step-header{display:flex;align-items:center;gap:10px;margin-bottom:8px}
    .step-name{font-size:14px;font-weight:600;flex:1}
    .step-dur{font-size:12px;color:#71717a}
    .step-summary{font-size:13px;color:#a1a1aa}
    .step-logs{background:#0d0d0f;border-radius:6px;padding:12px;margin-top:10px;font-family:'SF Mono',monospace;font-size:11px;color:#71717a;max-height:200px;overflow:auto;white-space:pre-wrap}
    .artifacts{background:#18181b;border:1px solid #27272a;border-radius:10px;padding:20px;margin-bottom:24px}
    .spec-code{background:#0d0d0f;border-radius:8px;padding:16px;font-family:'SF Mono',monospace;font-size:11px;color:#86efac;white-space:pre-wrap;overflow:auto;max-height:400px;margin-top:12px;border:1px solid #27272a}
    .footer{margin-top:40px;padding-top:20px;border-top:1px solid #27272a;font-size:12px;color:#52525b;text-align:center}
    .tag{display:inline-flex;padding:2px 8px;border-radius:4px;font-size:11px;background:#27272a;color:#a1a1aa;margin:2px}
  </style>
</head>
<body>
<div class="container">
  <h1>${run.story.title}</h1>
  <p class="meta">
    Pipeline ${run.id} &nbsp;·&nbsp;
    ${badge(run.status)} &nbsp;·&nbsp;
    Started ${new Date(run.createdAt).toLocaleString()} &nbsp;·&nbsp;
    ${totalDuration !== null ? `Duration: ${totalDuration}s` : 'In progress'}
  </p>

  <div class="story-card">
    <div class="story-label">User Story</div>
    <div class="story-value">As <strong>${run.story.asA}</strong>, I want <strong>${run.story.iWant}</strong>, so that <strong>${run.story.soThat}</strong>.</div>
    <div class="story-label">Acceptance Criteria</div>
    <ul class="ac-list">
      ${run.story.acceptanceCriteria.map((ac, i) => `
        <li class="ac-item">
          <svg class="check" fill="none" viewBox="0 0 16 16"><circle cx="8" cy="8" r="7" stroke="currentColor" stroke-width="1.5"/><path d="M5 8l2 2 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
          <span>${i + 1}. ${ac.text}</span>
        </li>`).join('')}
    </ul>
  </div>

  <h2>Pipeline Steps</h2>
  <div class="steps">
    ${run.steps.map((step) => {
      const dur = step.startedAt
        ? Math.round((new Date(step.endedAt || new Date().toISOString()).getTime() - new Date(step.startedAt).getTime()) / 1000)
        : null;
      return `
      <div class="step">
        <div class="step-header">
          ${badge(step.status)}
          <span class="step-name">${step.label}</span>
          ${dur !== null ? `<span class="step-dur">${dur}s</span>` : ''}
        </div>
        ${step.summary ? `<div class="step-summary">${step.summary}</div>` : ''}
        ${step.logs.length ? `<div class="step-logs">${step.logs.slice(-20).join('\n')}</div>` : ''}
      </div>`;
    }).join('')}
  </div>

  ${(run.sessionId || run.specFiles.length || run.specContent) ? `
  <h2>Artifacts</h2>
  <div class="artifacts">
    ${run.sessionId ? `<p style="font-size:13px;color:#a1a1aa;margin-bottom:8px">Exploration session: <code>${run.sessionId}</code></p>` : ''}
    ${run.specFiles.map((f) => `<p style="font-size:12px;font-family:monospace;color:#71717a">${f}</p>`).join('')}
    ${run.healedCount > 0 ? `<p style="font-size:13px;color:#22c55e;margin-top:8px">${run.healedCount} test(s) auto-healed</p>` : ''}
    ${run.specContent ? `
      <div class="story-label" style="margin-top:16px">Generated Spec</div>
      <pre class="spec-code">${run.specContent.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</pre>
    ` : ''}
  </div>` : ''}

  <div class="footer">Generated by EP Junior QA Dashboard &nbsp;·&nbsp; ${new Date().toLocaleString()}</div>
</div>
</body>
</html>`;

  return new NextResponse(html, {
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Content-Disposition': `inline; filename="pipeline-${id}.html"`,
    },
  });
}
