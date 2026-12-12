import { createClient } from 'npm:@supabase/supabase-js@2';
import { z } from 'npm:zod@3';
import { corsHeaders, jsonResponse } from '../_shared/cors.ts';
const schema = z.object({ kind: z.enum(['project','training','general','careers']), name: z.string().trim().min(2).max(100), email: z.string().trim().email().max(254), service: z.string().max(80), courseSlug: z.string().max(120), message: z.string().trim().min(20).max(4000), consent: z.literal(true), website: z.string().max(0), startedAt: z.number() });
Deno.serve(async req => {
 if (req.method === 'OPTIONS') return new Response(null, { headers: corsHeaders });
 if (req.method !== 'POST') return jsonResponse({ error: 'Only POST requests are accepted.' }, 405);
 if (Number(req.headers.get('content-length')) > 16000) return jsonResponse({ error: 'Your request is too large.' }, 413);
 try {
  const raw = await req.text();
  if (raw.length > 16000) return jsonResponse({ error: 'Your request is too large.' }, 413);
  const parsed = schema.safeParse(JSON.parse(raw));
  if (!parsed.success) return jsonResponse({ error: 'Please check your name, email, message and privacy consent.' }, 400);
  const payload = parsed.data;
  const age = Date.now() - payload.startedAt;
  if (age < 1500 || age > 86400000) return jsonResponse({ error: 'Please refresh the form and try again.' }, 400);
  const admin = createClient(Deno.env.get('SUPABASE_URL') ?? '', Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '');
  if (payload.courseSlug) {
   const { data: course, error } = await admin.from('lab_courses').select('slug,status').eq('slug', payload.courseSlug).eq('published', true).maybeSingle();
   if (error) return jsonResponse({ error: 'Course details could not be checked. Please try again.' }, 503);
   if (!course || course.status === 'closed') return jsonResponse({ error: 'This programme is not currently accepting registrations.' }, 400);
  }
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? req.headers.get('cf-connecting-ip') ?? 'unknown';
  const salt = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '';
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`${salt}:${ip}`));
  const fingerprint = Array.from(new Uint8Array(bytes)).map(value => value.toString(16).padStart(2,'0')).join('');
  const { data: id, error } = await admin.rpc('submit_lab_intake', { p_payload: payload, p_fingerprint: fingerprint });
  if (error) {
   console.error('IOTSL intake storage error', { code: error.code });
   return jsonResponse({ error: error.message.includes('rate_limit') ? 'Too many requests. Please try again in an hour.' : 'Your request could not be saved. Please try again.' }, error.message.includes('rate_limit') ? 429 : 500);
  }
  console.log('IOTSL intake received', { id, kind: payload.kind });
  return jsonResponse({ id, message: 'Your request has been saved securely. The lab will use your email to follow up.' }, 201);
 } catch {
  return jsonResponse({ error: 'The request could not be processed. Please check your connection and try again.' }, 400);
 }
});
