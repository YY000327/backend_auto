function read(key: string) {
  return process.env[key]?.trim() || "";
}

export const env = {
  supabaseUrl: read("NEXT_PUBLIC_SUPABASE_URL"),
  supabaseAnonKey: read("NEXT_PUBLIC_SUPABASE_ANON_KEY"),
  supabaseServiceRoleKey: read("SUPABASE_SERVICE_ROLE_KEY"),
};

export const hasPublicSupabaseEnv = Boolean(env.supabaseUrl && env.supabaseAnonKey);
