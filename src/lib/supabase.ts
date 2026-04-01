import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://rqzwsfhcjjuertdsmemp.supabase.co'  // ← META AQUI O TEU URL
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJxendzZmhjamp1ZXJ0ZHNtZW1wIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzMxOTk2OTEsImV4cCI6MjA4ODc3NTY5MX0.ZngidqYRsBaReIso60OM3WN6h-EVgwhFdUW5dKjptqg'       // ← META AQUI A TEU ANON KEY

export const supabase = createClient(supabaseUrl, supabaseKey)
