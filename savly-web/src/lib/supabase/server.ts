import { cookies } from "next/headers";
import { createServerComponentClient } from "@supabase/auth-helpers-nextjs";

import { env, assertSupabaseEnv } from "@/lib/env";

export const getServerSupabaseClient = () => {
  assertSupabaseEnv();

  const cookieStore = cookies();

  return createServerComponentClient(
    { cookies: () => cookieStore },
    {
      supabaseUrl: env.supabaseUrl,
      supabaseKey: env.supabaseAnonKey,
    },
  );
};

