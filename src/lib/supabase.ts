/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { createClient } from "@supabase/supabase-js";

// Retrieve configuration from either environment variables or local storage overrides
export function getSupabaseConfig() {
  const envUrl = import.meta.env.VITE_SUPABASE_URL || "";
  const envKey = import.meta.env.VITE_SUPABASE_ANON_KEY || "";

  const localUrl = localStorage.getItem("vp_custom_supabase_url") || "";
  const localKey = localStorage.getItem("vp_custom_supabase_key") || "";

  const defaultUrl = "https://rltxkipjqikycyrkbffh.supabase.co";
  const defaultAnonKey = "sb_publishable_kvEzZxbRMgP-ciG3rX80KA_69j6SlIz";

  // 1. Resolve URL with smart fallback
  let url = localUrl || envUrl || defaultUrl;
  url = url.trim();
  
  // If the URL looks like a key, is a placeholder, or is not a valid URL, fallback to default URL
  if (!url.startsWith("http://") && !url.startsWith("https://") || 
      url.includes("your-project") || 
      url.includes("example") || 
      url.includes("your_supabase_url") ||
      url.includes("placeholder") ||
      url.includes("sb_publishable") ||
      url.includes("sb_secret")) {
    url = defaultUrl;
  }

  // 2. Resolve Anon Key with smart fallback
  let anonKey = localKey || envKey || defaultAnonKey;
  anonKey = anonKey.trim();

  // If the user pasted the secret key with placeholder leftovers like "here" at the end, clean it
  if (anonKey.endsWith("here")) {
    anonKey = anonKey.substring(0, anonKey.length - 4);
  }
  
  // If the resolved key is still obviously wrong, empty, too short, or a placeholder, fallback to the default key
  if (anonKey.includes("_here") || 
      anonKey.includes("your_supabase_anon_key") || 
      anonKey.includes("placeholder") || 
      anonKey.length < 10) {
    anonKey = defaultAnonKey;
  }

  return {
    url: url.replace(/\/$/, ""), // Ensure no trailing slash
    anonKey: anonKey,
    isConfigured: !!anonKey,
    isLocalOverride: !!localKey
  };
}

// Lazy initialization of Supabase client to prevent crash if key is missing
let supabaseInstance: ReturnType<typeof createClient> | null = null;

export function getSupabaseClient() {
  const { url, anonKey, isConfigured } = getSupabaseConfig();
  
  if (!isConfigured) {
    return null;
  }

  // Re-create or return instance
  try {
    supabaseInstance = createClient(url, anonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true
      }
    });
  } catch (error) {
    console.error("Supabase client initialization error:", error);
    supabaseInstance = null;
  }

  return supabaseInstance;
}
