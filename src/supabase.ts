import { createClient } from "@supabase/supabase-js";

const url = "https://knkghqjzaahummteemju.supabase.co";
const key = "sb_publishable_LfxRxR5nuIPzu6iWLX_l6w_XEKBXIeQ";

export const supabase = createClient(url, key);
