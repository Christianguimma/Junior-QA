import type { DashboardFinding } from './types';

const PAGE_WIDTH = 612;
const PAGE_HEIGHT = 792;
const LEFT = 54;
const RIGHT = 54;
const TOP = 56;
const BOTTOM = 56;
const LINE_HEIGHT = 15;
const BODY_SIZE = 10;
const HEADING_SIZE = 13;
const MAX_CHARS = 96;

function escapePdfText(text: string) {
  return text.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
}

function cleanText(value?: string) {
  return (value || 'Not provided').replace(/\s+/g, ' ').trim();
}

function wrapText(text: string, maxChars = MAX_CHARS) {
  const words = cleanText(text).split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (!current) {
      current = word;
    } else if (`${current} ${word}`.length <= maxChars) {
      current = `${current} ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }

  if (current) lines.push(current);
  return lines.length ? lines : ['Not provided'];
}

function ticketLines(finding: DashboardFinding) {
  const duplicateSummary = finding.isDuplicate
    ? `Duplicate of "${finding.duplicateOfTitle || finding.duplicateOfId}" from session ${finding.duplicateOfSessionId || 'unknown'}.`
    : finding.duplicateCount && finding.duplicateCount > 1
      ? `Original finding. ${finding.duplicateCount - 1} duplicate report${finding.duplicateCount - 1 === 1 ? '' : 's'} reference this issue.`
      : 'No duplicate reports detected.';

  const lines: Array<{ text: string; kind?: 'title' | 'heading' | 'body' }> = [
    { text: 'Jira Ticket Draft', kind: 'title' },
    { text: `Summary: ${finding.title}` },
    { text: `Severity: ${finding.severity}` },
    { text: `Category: ${finding.category}` },
    { text: `Type: ${finding.type || 'unknown'}` },
    { text: `Status: ${finding.status}` },
    { text: `Session: ${finding.sessionId}` },
    { text: `Environment: ${finding.environment || 'unknown'}` },
    { text: `Persona: ${finding.persona || 'unknown'}` },
    { text: `URL: ${finding.url || 'unknown'}` },
    { text: 'Duplicate Handling', kind: 'heading' },
    { text: duplicateSummary },
    { text: 'Description', kind: 'heading' },
    { text: finding.description || 'No description was captured for this finding.' },
    { text: 'Expected Result', kind: 'heading' },
    { text: 'The affected workflow should complete without the reported issue.' },
    { text: 'Actual Result', kind: 'heading' },
    { text: finding.description || finding.title },
    { text: 'Steps To Reproduce', kind: 'heading' },
  ];

  if (finding.reproductionSteps?.length) {
    finding.reproductionSteps.forEach((step, index) => {
      lines.push({ text: `${index + 1}. ${step}` });
    });
  } else {
    lines.push({ text: `1. Open ${finding.url || 'the affected page'}.` });
    lines.push({ text: `2. Reproduce the flow connected to "${finding.title}".` });
    lines.push({ text: '3. Observe the reported behaviour.' });
  }

  lines.push({ text: 'Suggested Jira Fields', kind: 'heading' });
  lines.push({ text: `Issue type: Bug` });
  lines.push({ text: `Priority: ${finding.severity === 'critical' ? 'Highest' : finding.severity === 'high' ? 'High' : finding.severity === 'medium' ? 'Medium' : 'Low'}` });
  lines.push({ text: `Labels: qa-automation, ${finding.category}, ${finding.type || 'finding'}` });

  return lines;
}

function buildPage(lines: Array<{ text: string; kind?: 'title' | 'heading' | 'body' }>) {
  const commands = ['BT', '/F1 10 Tf', '54 736 Td'];
  let y = PAGE_HEIGHT - TOP;

  for (const item of lines) {
    const size = item.kind === 'title' ? 18 : item.kind === 'heading' ? HEADING_SIZE : BODY_SIZE;
    const leading = item.kind === 'title' ? 25 : item.kind === 'heading' ? 20 : LINE_HEIGHT;
    const wrapped = item.kind === 'heading' || item.kind === 'title'
      ? [item.text]
      : wrapText(item.text, Math.floor(MAX_CHARS * ((PAGE_WIDTH - LEFT - RIGHT) / 504)));

    for (const line of wrapped) {
      if (y < BOTTOM) break;
      commands.push(`/F1 ${size} Tf`);
      commands.push(`1 0 0 1 ${LEFT} ${y} Tm`);
      commands.push(`(${escapePdfText(line)}) Tj`);
      y -= leading;
    }

    if (item.kind === 'heading') y -= 2;
  }

  commands.push('ET');
  return commands.join('\n');
}

function buildPdf(content: string) {
  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_WIDTH} ${PAGE_HEIGHT}] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>`,
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
    `<< /Length ${Buffer.byteLength(content, 'utf8')} >>\nstream\n${content}\nendstream`,
  ];

  let pdf = '%PDF-1.4\n';
  const offsets = [0];

  objects.forEach((object, index) => {
    offsets.push(Buffer.byteLength(pdf, 'utf8'));
    pdf += `${index + 1} 0 obj\n${object}\nendobj\n`;
  });

  const xrefOffset = Buffer.byteLength(pdf, 'utf8');
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i < offsets.length; i += 1) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return Buffer.from(pdf, 'utf8');
}

export function createFindingTicketPdf(finding: DashboardFinding) {
  return buildPdf(buildPage(ticketLines(finding)));
}
