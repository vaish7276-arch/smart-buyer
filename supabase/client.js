// This file handles the connection to Supabase.

const SUPABASE_URL = 'https://huigovgkcrfyipuqtyja.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_0VsV-zl8gnB7AStH4wuEQQ_Po3jRfTr';

// The global 'supabase' object is loaded from the CDN in contact.html
const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Attach the client to the global window object so other scripts can access it
window.supabaseClient = supabaseClient;
