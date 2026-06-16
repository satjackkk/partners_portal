import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://oiyiokatfoiriqiatwkn.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9peWlva2F0Zm9pcmlxaWF0d2tuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MDk1MzU2MTcsImV4cCI6MjAyNTExMTYxN30.K0Tf8Z1ku8ZdZG7agvNjvGxZ8671UyWKgcYBjXPZxhw'

export const supabasecredential = createClient(supabaseUrl, supabaseAnonKey)