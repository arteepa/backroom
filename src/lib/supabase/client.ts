import { createClient } from "@supabase/supabase-js";
import { getPublicSupabaseEnv, getServerSupabaseEnv } from "@/lib/env";
import type { Database } from "@/lib/supabase/database.types";

export function createBrowserSupabaseClient() {
  const { supabaseAnonKey, supabaseUrl } = getPublicSupabaseEnv();

  return createClient<Database>(supabaseUrl, supabaseAnonKey);
}

export function createServiceRoleSupabaseClient() {
  const { serviceRoleKey, supabaseUrl } = getServerSupabaseEnv();

  return createClient<Database>(supabaseUrl, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}
