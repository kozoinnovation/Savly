const missingEnv = (name: string) =>
  `Environment variable ${name} is not set. Please copy env.example to .env.local and update the value.`;

export const env = {
  supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL ?? "",
  supabaseAnonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "",
};

export const assertSupabaseEnv = () => {
  if (!env.supabaseUrl) {
    throw new Error(missingEnv("NEXT_PUBLIC_SUPABASE_URL"));
  }

  if (!env.supabaseAnonKey) {
    throw new Error(missingEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY"));
  }
};

