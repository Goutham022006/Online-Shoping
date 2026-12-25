// Supabase client configuration
// The Project URL must be the base URL, not the REST endpoint.
// Never put your Supabase secret/service-role key in this file.

import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const SUPABASE_URL = "https://hoyfcvsdjnwrgfmqqywi.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_HCLXdaSzbTizABJLbrQ3_Q_NrMstVN7";

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);
