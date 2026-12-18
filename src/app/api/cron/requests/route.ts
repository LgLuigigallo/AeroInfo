import { NextRequest, NextResponse } from 'next/server';
import { supabase, isSupabaseAdminConfigured } from '@/lib/supabase';
import { processUserRequestQueue } from '@/lib/compiler/request-queue';

export const maxDuration = 60;

/**
 * User-request queue, separate from the 3-day auto-expansion cron
 * (/api/cron/sync). New requests are normally published right after they are
 * submitted; this route is the safety net that retries anything still queued,
 * so a requested airport goes live within an hour.
 */
export async function GET(request: NextRequest) {
  const authHeader = request.headers.get('authorization');
  const cronSecret = process.env.CRON_SECRET;
  const isLocalDev = process.env.NODE_ENV === 'development' && !cronSecret;
  if (!isLocalDev) {
    if (!cronSecret || authHeader !== `Bearer ${cronSecret}`) {
      return NextResponse.json({ error: 'Unauthorized: invalid or missing cron secret' }, { status: 401 });
    }
  }

  if (!supabase || !isSupabaseAdminConfigured()) {
    return NextResponse.json({ error: 'Request processing requires Supabase configuration and SUPABASE_SERVICE_ROLE_KEY.' }, { status: 503 });
  }

  try {
    const report = await processUserRequestQueue();
    return NextResponse.json({
      success: report.compileReport.errors.length === 0,
      executionDate: new Date().toISOString(),
      ...report,
    }, { status: report.compileReport.errors.length ? 500 : 200 });
  } catch (error: unknown) {
    console.error('Error in user request queue:', error);
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : 'Internal request queue error' },
      { status: 500 }
    );
  }
}
