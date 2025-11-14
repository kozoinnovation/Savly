import { cookies } from "next/headers";
import { createServerComponentClient } from "@supabase/auth-helpers-nextjs";

import { env, assertSupabaseEnv } from "@/lib/env";

export const getServerSupabaseClient = async () => {
  assertSupabaseEnv();

  const cookieStore = await cookies();

  return createServerComponentClient(
    { cookies: () => cookieStore },
    {
      supabaseUrl: env.supabaseUrl,
      supabaseKey: env.supabaseAnonKey,
    },
  );
};

