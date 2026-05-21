import { NextResponse } from 'next/server';
import { getRecentActivity } from '@/lib/activityFeed';

export async function GET() {
  return NextResponse.json(getRecentActivity(60));
}
