import { NextResponse } from 'next/server';
import { webVersionHealth } from '../../../../scripts/web-version.mjs';

export async function GET() {
  return NextResponse.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    service: 'image-metadata',
    ...webVersionHealth(process.env.NEXT_PUBLIC_WEB_VERSION ?? ''),
  });
}
