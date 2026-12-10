import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://rpadbieleciccwkzruyb.supabase.co'
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || 'sb_publishable_FJ9g37baPAy2oMW0l92n4Q_CTc7CwKl'

export const supabase = createClient(supabaseUrl, supabaseKey)