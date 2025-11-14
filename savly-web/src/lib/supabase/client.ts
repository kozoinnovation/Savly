"use client";

import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";
import type { Session } from "@supabase/supabase-js";

import { env, assertSupabaseEnv } from "@/lib/env";

let browserClient = createClient();

function createClient() {
  assertSupabaseEnv();

  return createClientComponentClient({
    supabaseUrl: env.supabaseUrl,
    supabaseKey: env.supabaseAnonKey,
  });
}

export const getBrowserSupabaseClient = () => browserClient;

export const resetBrowserSupabaseClient = () => {
  browserClient = createClient();
  return browserClient;
};

export type { Session };

