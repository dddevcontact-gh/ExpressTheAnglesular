import { createClient, SupabaseClient } from "@supabase/supabase-js";

const SUPABASE_URL = process.env.SUPABASE_URL as string;
const SUPABASE_KEY = process.env.SUPABASE_SECRET_KEY as string;

if (!SUPABASE_KEY || !SUPABASE_URL) {
    console.log("Missing environment variables - SUPABASE_URL, SUPABASE_KEY")
}

const supabase : SupabaseClient = createClient(SUPABASE_URL, SUPABASE_KEY);

export default supabase;
