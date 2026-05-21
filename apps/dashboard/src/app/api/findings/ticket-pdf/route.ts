import { NextRequest, NextResponse } from 'next/server';
import { createFindingTicketPdf } from '@/lib/ticketPdf';
import { loadAllFindings } from '@/lib/store';

function safeFileName(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 80) || 'finding-ticket';
}

export async function GET(req: NextRequest) {
  const id = req.nextUrl.searchParams.get('id');
  if (!id) {
    return NextResponse.json({ error: 'Finding id is required' }, { status: 400 });
  }

  const findings = await loadAllFindings();
  const finding = findings.find((f) => f.id === id);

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
