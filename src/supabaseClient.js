import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    'Supabase env variables belum diset. Pastikan VITE_SUPABASE_URL dan VITE_SUPABASE_ANON_KEY ada di file .env (lihat .env.example).'
  )
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
