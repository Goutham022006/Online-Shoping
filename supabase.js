// Supabase client configuration
// Replace these placeholders with your project's API URL and publishable key.
// Never put your Supabase secret/service-role key in this file.

import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const SUPABASE_URL = "https://hoyfcvsdjnwrgfmqqywi.supabase.co/rest/v1/";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_HCLXdaSzbTizABJLbrQ3_Q_NrMstVN7";

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);
