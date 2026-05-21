import { NextRequest, NextResponse } from 'next/server';
import { createFindingTicketPdf } from '@/lib/ticketPdf';
import { loadAllFindings } from '@/lib/store';

function safeFileName(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 80) || 'finding-ticket';
}

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const decodedId = decodeURIComponent(id);
  const findings = await loadAllFindings();
  const finding = findings.find((f) => f.id === decodedId || f.id === id);

  if (!finding) {
    return NextResponse.json({ error: 'Finding not found' }, { status: 404 });
  }

  const pdf = createFindingTicketPdf(finding);
  return new NextResponse(pdf, {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `inline; filename="${safeFileName(finding.title)}.pdf"`,
      'Cache-Control': 'no-store',
    },
  });
}
