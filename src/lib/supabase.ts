import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';
import 'react-native-url-polyfill/auto';

const supabaseUrl = 'https://fsragjjtfaialurfhwxo.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZzcmFnamp0ZmFpYWx1cmZod3hvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc0ODgyODMsImV4cCI6MjA5MzA2NDI4M30.ShblbniWaYVICmEvgxOv7yiCSuqxcaj2epuRhqy4C-k';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});