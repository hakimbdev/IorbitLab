import { createClient, FunctionsHttpError } from '@supabase/supabase-js';
import type { IntakePayload, IntakeResult } from '@/types/lab';
export const supabase = createClient(import.meta.env.VITE_SUPABASE_URL, import.meta.env.VITE_SUPABASE_ANON_KEY, { auth: { persistSession: true, autoRefreshToken: true, flowType: 'pkce' } });
export async function getPublished<T>(table: string, order: string): Promise<T[]> {
 const { data, error } = await supabase.from(table).select('*').eq('published', true).order(order);
 if (error) throw new Error('Content could not be loaded. Please try again.');
 return (data ?? []) as T[];
}
export async function submitIntake(payload: IntakePayload): Promise<IntakeResult> {
 const { data, error } = await supabase.functions.invoke<IntakeResult>('lab-intake', { body: payload });
 if (error) {
  if (error instanceof FunctionsHttpError) {
   const text = await error.context.text();
   let parsed: unknown = null;
   try { parsed = JSON.parse(text); } catch { console.error('IOTSL intake returned a non-JSON error', { status: error.context.status }); }
   if (parsed && typeof parsed === 'object' && 'error' in parsed && typeof parsed.error === 'string') throw new Error(parsed.error);
  }
  throw new Error('Your request could not be sent. Please check your connection and try again.');
 }
 if (!data?.id) throw new Error('A confirmation was not received. Please try again.');
 console.log('IOTSL intake saved', { kind: payload.kind, reference: data.id });
 return data;
}
