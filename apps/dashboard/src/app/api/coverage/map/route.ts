import { NextResponse } from 'next/server';
import { loadRouteMap } from '@/lib/routeMap';

export async function GET() {
  const map = await loadRouteMap();
  const routes = Object.values(map.routes).sort((a, b) => b.riskScore - a.riskScore);
  return NextResponse.json({ updatedAt: map.updatedAt, routes });
}
