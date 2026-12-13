import { createClient } from "@supabase/supabase-js";

const url = "https://knkghqjzaahummteemju.supabase.co/rest/v1/";
const key = "sb_publishable_LfxRxR5nuIPzu6iWLX_l6w_XEKBXIeQ";

export const supabase = createClient(url, key);
