import { createClient } from "@supabase/supabase-js";

import { env, hasPublicSupabaseEnv } from "@/lib/env";

export function getBrowserSupabaseClient() {
  if (!hasPublicSupabaseEnv) {
    return null;
  }

  return createClient(env.supabaseUrl, env.supabaseAnonKey, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
    },
  });
}
