// Health check endpoint for Kubernetes probes
import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json(
    {
      status: 'ok',
      timestamp: new Date().toISOString(),
      service: 'social-content-creator',
    },
    { status: 200 }
  );
}
