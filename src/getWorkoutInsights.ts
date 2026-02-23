import { supabase } from './supabaseClient';

export async function getWorkoutInsights(workout_id: string) {
  // Call the Postgres function via Supabase RPC
  const { data, error } = await supabase.rpc('get_workout_insights', { workout_id });
  if (error) throw error;
  return data;
}
