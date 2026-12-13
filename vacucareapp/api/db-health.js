import { createSupabaseContext } from '@supabase/server';

export const config = { runtime: 'edge' };

export default async function handler(request) {
  if (request.method !== 'GET') {
    return Response.json(
      { status: 'error', message: 'Method not allowed' },
      { status: 405, headers: { Allow: 'GET', 'Cache-Control': 'no-store' } },
    );
  }

  const { data: context, error: contextError } = await createSupabaseContext(
    request,
    { auth: 'publishable' },
  );

  if (contextError || !context) {
    return Response.json(
      { status: 'error', service: 'v-acucare-api', database: 'not_configured' },
      { status: 503, headers: { 'Cache-Control': 'no-store' } },
    );
  }

  const { error: databaseError } = await context.supabase
    .from('courses')
    .select('id')
    .limit(1);

  if (databaseError) {
    console.error('V Acucare Supabase health check failed:', databaseError.message);
    return Response.json(
      { status: 'error', service: 'v-acucare-api', database: 'unavailable' },
      { status: 503, headers: { 'Cache-Control': 'no-store' } },
    );
  }

  return Response.json(
    { status: 'ok', service: 'v-acucare-api', database: 'reachable' },
    { headers: { 'Cache-Control': 'no-store' } },
  );
}
